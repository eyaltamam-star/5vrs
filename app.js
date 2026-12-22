(() => {
  "use strict";

  const API_URL =
    "https://script.google.com/macros/s/AKfycbzgJ5tqkQ1qPTBJQRpkl6WhotU1QP9d3R1LLU98O2ICY4uLTYBpdKMZNubof-MYhu_wHg/exec";
  const ADMIN_PIN = "1919";
  const STORAGE_STATE_KEY = "israel_aquarium_state_v2";
  const LOCAL_TEAMS_KEY = "israel_aquarium_teams_v2";

  const HEBREW_NUMBERS = new Set([
    "אפס", "אחד", "אחת", "שניים", "שתיים", "שני", "שתי", "שלוש", "שלושה",
    "ארבע", "ארבעה", "חמש", "חמישה", "שש", "שישה", "שבע", "שבעה",
    "שמונה", "תשע", "תשעה", "עשר", "עשרה", "אחד עשר", "אחת עשרה",
    "שנים עשר", "שתים עשרה", "שלושה עשר", "שלוש עשרה", "ארבעה עשר",
    "ארבע עשרה", "חמישה עשר", "חמש עשרה", "עשרים", "שלושים", "ארבעים", "חמישים"
  ]);

  let state = {
    team: "",
    step: 1,
    startedAt: "",
    finishedAt: "",
    unlockedSteps: {}
  };

  let ytPlayer = null;
  let ytReady = false;
  let pendingVideoId = null;
  let videoWatchTimer = null;
  let maxWatchedSec = 0;
  let activeCountdown = null;
  let taskCompletion = [];
  let logoClicks = [];
  let fireworksRaf = null;
  let uvRaf = null;

  const $ = (id) => document.getElementById(id);

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_STATE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          state = Object.assign(state, parsed);
        }
      }
    } catch (_) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function readLocalTeams() {
    try {
      const raw = localStorage.getItem(LOCAL_TEAMS_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function writeLocalTeams(list) {
    try {
      localStorage.setItem(LOCAL_TEAMS_KEY, JSON.stringify(Array.isArray(list) ? list : []));
    } catch (_) {}
  }

  function upsertLocalTeam(teamName, step, finishedAt) {
    const cleanName = String(teamName || "").trim();
    if (!cleanName) return;
    const now = new Date().toISOString();
    const list = readLocalTeams();
    const idx = list.findIndex((item) => String(item.team).trim() === cleanName);
    if (idx >= 0) {
      const prevStep = Number(list[idx].step) || 0;
      const prevFin = list[idx].finishedAt || "";
      list[idx] = {
        team: cleanName,
        step: Math.max(prevStep, Number(step) || 0),
        finishedAt: finishedAt || prevFin,
        lastUpdate: now
      };
    } else {
      list.push({
        team: cleanName,
        step: Number(step) || 0,
        finishedAt: finishedAt || "",
        lastUpdate: now
      });
    }
    writeLocalTeams(list);
  }

  function initBubblesAndFish() {
    const bubblesHost = $("bubbles-layer");
    if (bubblesHost && bubblesHost.childElementCount === 0) {
      for (let i = 0; i < 18; i++) {
        const b = document.createElement("span");
        b.className = "bubble";
        const size = 8 + Math.round(Math.random() * 18);
        b.style.width = `${size}px`;
        b.style.height = `${size}px`;
        b.style.left = `${Math.random() * 98}%`;
        b.style.animationDuration = `${8 + Math.random() * 10}s`;
        b.style.animationDelay = `${-Math.random() * 12}s`;
        bubblesHost.appendChild(b);
      }
    }

    const fishHost = $("ambient-fish-layer");
    if (fishHost && fishHost.childElementCount === 0) {
      const colors = ["#7dd3fc", "#5eead4", "#fde68a", "#93c5fd", "#f9a8d4"];
      for (let i = 0; i < 7; i++) {
        const wrap = document.createElement("div");
        wrap.className = `ambient-fish${i % 2 === 1 ? " reverse" : ""}`;
        wrap.style.top = `${14 + i * 11}%`;
        wrap.style.animationDuration = `${16 + (i % 4) * 5}s`;
        wrap.style.animationDelay = `${-i * 3.1}s`;
        const c = colors[i % colors.length];
        wrap.innerHTML = `<svg viewBox="0 0 36 18" xmlns="http://www.w3.org/2000/svg"><ellipse cx="20" cy="9" rx="11" ry="5.5" fill="${c}"/><polygon points="10,9 2,3 2,15" fill="${c}"/><circle cx="26" cy="7.5" r="1.3" fill="#021324"/></svg>`;
        fishHost.appendChild(wrap);
      }
    }
  }

  function loadYouTubeScript() {
    if (window.YT && window.YT.Player) {
      ytReady = true;
      return;
    }
    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    }
  }

  window.onYouTubeIframeAPIReady = () => {
    ytReady = true;
    if (pendingVideoId) {
      const vid = pendingVideoId;
      pendingVideoId = null;
      mountVideoPlayer(vid);
    }
  };

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function clearVideoWatcher() {
    if (videoWatchTimer) {
      clearInterval(videoWatchTimer);
      videoWatchTimer = null;
    }
  }

  function unlockCurrentStationTasks() {
    const station = getStationById(state.step);
    if (!station) return;
    state.unlockedSteps[station.id] = true;
    saveState();

    if (station.id === 9) {
      completeRace();
      return;
    }

    const openBtn = $("open-tasks-btn");
    const openBtnText = $("open-tasks-btn-text");
    if (station.openButtonText) {
      openBtnText.textContent = station.openButtonText;
      openBtn.style.display = "inline-flex";
      openBtn.onclick = () => {
        openBtn.style.display = "none";
        showInteractiveStation(station);
      };
    } else {
      openBtn.style.display = "none";
      showInteractiveStation(station);
    }
  }

  function mountVideoPlayer(videoId) {
    clearVideoWatcher();
    maxWatchedSec = 0;
    $("video-time-text").textContent = "00:00";
    $("video-status-text").textContent = "לחצו על הסרטון להפעלה — המשימה תיפתח בסיום הצפייה";

    if (!ytReady || !window.YT || !window.YT.Player) {
      pendingVideoId = videoId;
      loadYouTubeScript();
      return;
    }

    if (ytPlayer && typeof ytPlayer.loadVideoById === "function") {
      try {
        ytPlayer.cueVideoById(videoId);
        startVideoPolling();
        return;
      } catch (_) {}
    }

    const host = $("yt-player-host");
    host.innerHTML = "";
    ytPlayer = new window.YT.Player("yt-player-host", {
      videoId,
      playerVars: {
        controls: 0,
        disablekb: 1,
        fs: 0,
        rel: 0,
        modestbranding: 1,
        playsinline: 1
      },
      events: {
        onReady: () => {
          startVideoPolling();
        },
        onStateChange: (ev) => {
          if (ev.data === window.YT.PlayerState.ENDED) {
            clearVideoWatcher();
            $("video-status-text").textContent = "הצפייה הושלמה!";
            unlockCurrentStationTasks();
          }
        }
      }
    });
  }

  function startVideoPolling() {
    clearVideoWatcher();
    videoWatchTimer = setInterval(() => {
      if (!ytPlayer || typeof ytPlayer.getCurrentTime !== "function") return;
      const cur = Number(ytPlayer.getCurrentTime()) || 0;
      const dur = Number(ytPlayer.getDuration()) || 0;
      if (cur > maxWatchedSec + 2.5 && maxWatchedSec > 0) {
        try {
          ytPlayer.seekTo(maxWatchedSec, true);
        } catch (_) {}
        return;
      }
      if (cur > maxWatchedSec) maxWatchedSec = cur;
      $("video-time-text").textContent = formatMMSS(cur);
      if (dur > 0 && cur >= dur - 0.8) {
        clearVideoWatcher();
        $("video-status-text").textContent = "הצפייה הושלמה!";
        unlockCurrentStationTasks();
      }
    }, 500);
  }

  function verifyAquariumImage(file) {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          const w = 96;
          const h = 96;
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          const data = ctx.getImageData(0, 0, w, h).data;
          let sumLum = 0;
          let sumLumSq = 0;
          let marinePixels = 0;
          let brightNeutral = 0;
          const total = w * h;

          for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
            sumLum += lum;
            sumLumSq += lum * lum;
            const maxC = Math.max(r, g, b);
            const minC = Math.min(r, g, b);
            const sat = maxC > 0 ? (maxC - minC) / maxC : 0;

            if ((b >= r + 14 && b >= 45) || (g >= r + 16 && b >= 45) || (sat >= 0.42 && lum < 175)) {
              marinePixels++;
            }
            if (lum > 175 && sat < 0.22) {
              brightNeutral++;
            }
          }

          const meanLum = sumLum / total;
          const variance = Math.max(0, sumLumSq / total - meanLum * meanLum);
          const stdLum = Math.sqrt(variance);
          const marineRatio = marinePixels / total;
          const neutralRatio = brightNeutral / total;

          const isValid =
            meanLum <= 145 &&
            neutralRatio <= 0.35 &&
            marineRatio >= 0.18 &&
            stdLum >= 20;

          resolve({ ok: isValid, previewUrl: url });
        } catch (_) {
          resolve({ ok: false, previewUrl: url });
        }
      };
      img.onerror = () => resolve({ ok: false, previewUrl: url });
      img.src = url;
    });
  }

  function getVideoDuration(file) {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(file);
      const video = document.createElement("video");
      video.preload = "metadata";
      video.onloadedmetadata = () => {
        resolve({ duration: Number(video.duration) || 0, previewUrl: url });
      };
      video.onerror = () => resolve({ duration: 0, previewUrl: url });
      video.src = url;
    });
  }

  function normalizeText(str) {
    return String(str || "")
      .trim()
      .replace(/["'׳״.,!?()-]/g, " ")
      .replace(/\s+/g, " ");
  }

  function isValidNumberAnswer(raw) {
    const clean = normalizeText(raw);
    if (!clean) return false;
    if (/\d+/.test(clean)) return true;
    return HEBREW_NUMBERS.has(clean);
  }

  function checkOpenAnswer(raw, task) {
    const clean = normalizeText(raw);
    if (!clean) return false;
    if (task.mode === "includes") {
      return clean.includes(task.keyword);
    }
    if (task.mode === "number") {
      return isValidNumberAnswer(clean);
    }
    if (Array.isArray(task.accepted)) {
      return task.accepted.some((ans) => normalizeText(ans) === clean);
    }
    return false;
  }

  function getStationById(id) {
    const list = window.AQUARIUM_STATIONS || [];
    return list.find((s) => s.id === Number(id)) || null;
  }

  function updateHeaderPill() {
    const pill = $("progress-pill");
    if (!state.team) {
      pill.style.display = "none";
      return;
    }
    pill.style.display = "inline-flex";
    $("progress-team").textContent = state.team;
    $("progress-step").textContent =
      state.step >= 10 ? "סיום!" : `תחנה ${Math.min(state.step, 9)}/9`;
  }

  function showScreen(id) {
    document.querySelectorAll(".screen").forEach((el) => {
      el.classList.toggle("active", el.id === id);
    });
    updateHeaderPill();
  }

  function clearCountdown() {
    if (activeCountdown) {
      clearInterval(activeCountdown);
      activeCountdown = null;
    }
  }

  function refreshNextButton() {
    const allDone = taskCompletion.length > 0 && taskCompletion.every(Boolean);
    $("next-station-btn").style.display = allDone ? "inline-flex" : "none";
  }

  function createPinhasSubmitButton(label) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn";
    btn.style.marginTop = "8px";
    btn.innerHTML = `<img class="pinhas-btn-icon" src="pinhas.png" alt="" /><span>${label}</span>`;
    return btn;
  }

  function renderTask(task, idx, container) {
    const box = document.createElement("div");
    box.className = "task-box";

    if (task.type === "choice") {
      const q = document.createElement("p");
      q.className = "task-label";
      q.textContent = task.question;
      box.appendChild(q);

      const fb = document.createElement("div");
      fb.className = "feedback";

      task.options.forEach((opt, optIdx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.textContent = opt;
        btn.onclick = () => {
          box.querySelectorAll(".choice-btn").forEach((b) => {
            b.classList.remove("correct", "wrong");
          });
          if (optIdx === task.correctIndex) {
            btn.classList.add("correct");
            fb.className = "feedback ok";
            fb.textContent = "כל הכבוד!";
            taskCompletion[idx] = true;
            refreshNextButton();
          } else {
            btn.classList.add("wrong");
            fb.className = "feedback err";
            fb.textContent = "נסו שוב!";
          }
        };
        box.appendChild(btn);
      });
      box.appendChild(fb);
    } else if (task.type === "photo") {
      const q = document.createElement("p");
      q.className = "task-label";
      q.textContent = task.prompt;
      box.appendChild(q);

      const fileInput = document.createElement("input");
      fileInput.type = "file";
      fileInput.accept = "image/*";
      fileInput.setAttribute("capture", "environment");
      fileInput.style.display = "none";

      const trigger = createPinhasSubmitButton("צלמו ושלחו לפנחס");
      const preview = document.createElement("img");
      preview.className = "media-preview";
      const fb = document.createElement("div");
      fb.className = "feedback";

      trigger.onclick = () => fileInput.click();
      fileInput.onchange = async () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        const result = await verifyAquariumImage(file);
        preview.src = result.previewUrl;
        preview.style.display = "block";
        if (result.ok) {
          fb.className = "feedback ok";
          fb.textContent = "התמונה אומתה בהצלחה!";
          taskCompletion[idx] = true;
          refreshNextButton();
        } else {
          fb.className = "feedback err";
          fb.textContent = "צלמו מקרוב את סביבת האקווריום הכחולה/החשוכה (לא קיר או שולחן מואר).";
        }
      };

      box.appendChild(fileInput);
      box.appendChild(trigger);
      box.appendChild(preview);
      box.appendChild(fb);
    } else if (task.type === "video") {
      const q = document.createElement("p");
      q.className = "task-label";
      q.textContent = task.prompt;
      box.appendChild(q);

      const fileInput = document.createElement("input");
      fileInput.type = "file";
      fileInput.accept = "video/*";
      fileInput.setAttribute("capture", "environment");
      fileInput.style.display = "none";

      const trigger = createPinhasSubmitButton("צלמו / העלו סרטון (20 שניות לפחות)");
      const fb = document.createElement("div");
      fb.className = "feedback";

      trigger.onclick = () => fileInput.click();
      fileInput.onchange = async () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        const info = await getVideoDuration(file);
        if (info.duration >= (task.minDuration || 20)) {
          fb.className = "feedback ok";
          fb.textContent = `הסרטון התקבל (${Math.floor(info.duration)} שניות)!`;
          taskCompletion[idx] = true;
          refreshNextButton();
        } else {
          taskCompletion[idx] = false;
          refreshNextButton();
          fb.className = "feedback err";
          fb.textContent = `הסרטון קצר מדי (${Math.floor(info.duration)} שניות). נדרשות לפחות 20 שניות.`;
        }
      };

      box.appendChild(fileInput);
      box.appendChild(trigger);
      box.appendChild(fb);
    } else if (task.type === "open" || task.type === "timer_open") {
      const answerWrap = document.createElement("div");

      if (task.type === "timer_open") {
        let remaining = Number(task.seconds) || 30;
        const timerEl = document.createElement("div");
        timerEl.className = "timer-display";
        timerEl.textContent = formatMMSS(remaining);
        box.appendChild(timerEl);

        const startTimerBtn = createPinhasSubmitButton("התחילו טיימר");
        box.appendChild(startTimerBtn);
        answerWrap.style.display = "none";

        startTimerBtn.onclick = () => {
          startTimerBtn.disabled = true;
          clearCountdown();
          activeCountdown = setInterval(() => {
            remaining--;
            timerEl.textContent = formatMMSS(remaining);
            if (remaining <= 0) {
              clearCountdown();
              startTimerBtn.style.display = "none";
              answerWrap.style.display = "block";
            }
          }, 1000);
        };
      }

      const q = document.createElement("p");
      q.className = "task-label";
      q.textContent = task.question;
      answerWrap.appendChild(q);

      const input = document.createElement("input");
      input.type = "text";
      input.className = "input-field";
      input.placeholder = "הקלידו את התשובה...";
      answerWrap.appendChild(input);

      const submitBtn = createPinhasSubmitButton("שליחה לפנחס");
      const fb = document.createElement("div");
      fb.className = "feedback";

      submitBtn.onclick = () => {
        if (checkOpenAnswer(input.value, task)) {
          fb.className = "feedback ok";
          fb.textContent = task.successMessage || "כל הכבוד!";
          taskCompletion[idx] = true;
          refreshNextButton();
        } else {
          fb.className = "feedback err";
          fb.textContent = task.wrongMessage || "נסו שוב!";
        }
      };

      answerWrap.appendChild(submitBtn);
      answerWrap.appendChild(fb);
      box.appendChild(answerWrap);
    }

    container.appendChild(box);
  }

  function showInteractiveStation(station) {
    const area = $("station-interactive-area");
    area.style.display = "block";
    $("station-svg-stage").innerHTML = station.svg || "";
    const container = $("station-tasks-container");
    container.innerHTML = "";
    taskCompletion = (station.tasks || []).map(() => false);
    (station.tasks || []).forEach((task, idx) => renderTask(task, idx, container));
    refreshNextButton();
  }

  function openStation(stepNum) {
    clearCountdown();
    const id = Math.min(Math.max(1, Number(stepNum) || 1), 9);
    state.step = id;
    saveState();

    const station = getStationById(id);
    if (!station) return;

    showScreen("station-screen");
    $("station-title").textContent = station.title;
    $("station-subtitle").textContent = station.subtitle;
    $("open-tasks-btn").style.display = "none";
    $("station-interactive-area").style.display = "none";
    $("next-station-btn").style.display = "none";

    mountVideoPlayer(station.videoId);

    if (state.unlockedSteps[id]) {
      unlockCurrentStationTasks();
    }

    syncTeamProgress(state.team, state.step, "");
  }

  function sendNoCorsPing(url, bodyObj) {
    try {
      fetch(url, { method: "GET", mode: "no-cors", cache: "no-store" }).catch(() => {});
    } catch (_) {}
    if (bodyObj) {
      try {
        fetch(API_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(bodyObj)
        }).catch(() => {});
      } catch (_) {}
    }
  }

  function syncTeamProgress(team, step, finishedAt) {
    if (!team) return;
    upsertLocalTeam(team, step, finishedAt);
    const qs = new URLSearchParams({
      action: "update",
      team: String(team),
      step: String(step),
      finishedAt: finishedAt || "",
      startedAt: state.startedAt || "",
      t: String(Date.now())
    });
    sendNoCorsPing(`${API_URL}?${qs.toString()}`, {
      action: "update",
      team: String(team),
      step: Number(step),
      finishedAt: finishedAt || "",
      startedAt: state.startedAt || ""
    });
  }

  async function fetchLiveTeams() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    try {
      const res = await fetch(`${API_URL}?action=get&t=${Date.now()}`, {
        signal: controller.signal,
        cache: "no-store"
      });
      clearTimeout(timer);
      const data = await res.json();
      if (data && Array.isArray(data.teams)) {
        writeLocalTeams(data.teams);
        return data.teams;
      }
    } catch (_) {
      clearTimeout(timer);
    }
    return readLocalTeams();
  }

  async function clearAllTeamsTable() {
    writeLocalTeams([]);
    renderAdminTeamsTable([]);
    const t = Date.now();
    sendNoCorsPing(`${API_URL}?action=clear&t=${t}`, { action: "clear" });
    sendNoCorsPing(`${API_URL}?action=resetAll&t=${t + 1}`, { action: "resetAll" });
    await new Promise((r) => setTimeout(r, 1100));
    const refreshed = await fetchLiveTeams();
    renderAdminTeamsTable(refreshed);
  }

  function renderAdminTeamsTable(teams) {
    const tbody = $("admin-teams-tbody");
    tbody.innerHTML = "";
    if (!teams || teams.length === 0) {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td colspan="3" style="text-align:center;color:#bae6fd;">אין קבוצות ברשימה</td>`;
      tbody.appendChild(tr);
      return;
    }
    teams.forEach((row) => {
      const tr = document.createElement("tr");
      const stepNum = Number(row.step) || 0;
      const done = stepNum >= 10 || Boolean(row.finishedAt);
      const tdName = document.createElement("td");
      tdName.textContent = String(row.team ?? "");
      const tdStep = document.createElement("td");
      tdStep.textContent = done ? "10/9" : `${stepNum}/9`;
      const tdStatus = document.createElement("td");
      tdStatus.textContent = done ? "סיים" : "במסלול";
      tr.appendChild(tdName);
      tr.appendChild(tdStep);
      tr.appendChild(tdStatus);
      tbody.appendChild(tr);
    });
  }

  function startFireworks() {
    const canvas = $("celebration-canvas");
    canvas.style.display = "block";
    const ctx = canvas.getContext("2d");
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const particles = [];
    const confetti = [];
    const palette = ["#22e4ff", "#ffd166", "#ff5ca8", "#4ade80", "#c084fc", "#ffffff"];

    for (let i = 0; i < 42; i++) {
      confetti.push({
        x: Math.random() * canvas.width,
        y: -Math.random() * canvas.height,
        vy: 1.4 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 1.1,
        icon: i % 3 === 0 ? "👑" : "🍬",
        size: 16 + Math.random() * 8
      });
    }

    function spawnBurst() {
      const cx = canvas.width * (0.18 + Math.random() * 0.64);
      const cy = canvas.height * (0.14 + Math.random() * 0.42);
      const col = palette[Math.floor(Math.random() * palette.length)];
      for (let i = 0; i < 28; i++) {
        const ang = (Math.PI * 2 * i) / 28;
        const spd = 1.6 + Math.random() * 3.4;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          alpha: 1,
          color: col
        });
      }
    }

    spawnBurst();
    let frame = 0;
    const loop = () => {
      frame++;
      if (frame % 48 === 0) spawnBurst();
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.alpha -= 0.015;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 0.92;
      confetti.forEach((c) => {
        c.x += c.vx;
        c.y += c.vy;
        if (c.y > canvas.height + 24) {
          c.y = -20;
          c.x = Math.random() * canvas.width;
        }
        ctx.font = `${c.size}px sans-serif`;
        ctx.fillText(c.icon, c.x, c.y);
      });

      ctx.globalAlpha = 1;
      fireworksRaf = requestAnimationFrame(loop);
    };
    if (fireworksRaf) cancelAnimationFrame(fireworksRaf);
    fireworksRaf = requestAnimationFrame(loop);
  }

  function startUvCoralBeam() {
    const stage = $("uv-coral-stage");
    stage.innerHTML = window.UV_CORAL_SVG || "";
    const clip = $("uv-clip-circle");
    const glow = $("uv-beam-glow");
    if (!clip || !glow) return;

    let pointerActive = false;
    const setBeam = (x, y) => {
      clip.setAttribute("cx", String(x));
      clip.setAttribute("cy", String(y));
      glow.setAttribute("cx", String(x));
      glow.setAttribute("cy", String(y));
    };

    stage.onpointermove = (ev) => {
      pointerActive = true;
      const rect = stage.getBoundingClientRect();
      const x = ((ev.clientX - rect.left) / rect.width) * 360;
      const y = ((ev.clientY - rect.top) / rect.height) * 165;
      setBeam(x, y);
    };
    stage.onpointerleave = () => {
      pointerActive = false;
    };

    let t = 0;
    const animate = () => {
      if (!pointerActive) {
        t += 0.025;
        const x = 180 + Math.sin(t) * 118;
        const y = 112 + Math.cos(t * 2) * 10;
        setBeam(x, y);
      }
      uvRaf = requestAnimationFrame(animate);
    };
    if (uvRaf) cancelAnimationFrame(uvRaf);
    uvRaf = requestAnimationFrame(animate);
  }

  async function completeRace() {
    clearVideoWatcher();
    clearCountdown();
    state.step = 10;
    if (!state.finishedAt) state.finishedAt = new Date().toISOString();
    saveState();
    syncTeamProgress(state.team, 10, state.finishedAt);

    showScreen("finish-screen");
    startFireworks();
    startUvCoralBeam();

    const teams = await fetchLiveTeams();
    const finishers = teams
      .filter((t) => Number(t.step) >= 10 || Boolean(t.finishedAt))
      .sort((a, b) => String(a.finishedAt || a.lastUpdate).localeCompare(String(b.finishedAt || b.lastUpdate)));
    const idx = finishers.findIndex((t) => String(t.team).trim() === String(state.team).trim());
    const place = idx >= 0 ? idx + 1 : Math.max(1, finishers.length);
    $("finish-rank-text").textContent = `סיימתם במקום ה-${place}!`;
  }

  function setupAdminControls() {
    const grid = $("admin-stations-grid");
    grid.innerHTML = "";
    for (let i = 1; i <= 9; i++) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn btn-sm btn-secondary";
      b.textContent = `תחנה ${i}`;
      b.onclick = () => {
        $("admin-panel-modal").classList.remove("open");
        openStation(i);
      };
      grid.appendChild(b);
    }

    $("brand-logo").addEventListener("click", () => {
      const now = Date.now();
      logoClicks = logoClicks.filter((ts) => now - ts < 2200);
      logoClicks.push(now);
      if (logoClicks.length >= 5) {
        logoClicks = [];
        $("admin-pin-input").value = "";
        $("admin-pin-error").style.display = "none";
        $("admin-pin-modal").classList.add("open");
        $("admin-pin-input").focus();
      }
    });

    $("admin-pin-close").onclick = () => {
      $("admin-pin-input").value = "";
      $("admin-pin-modal").classList.remove("open");
    };

    $("admin-pin-form").onsubmit = async (ev) => {
      ev.preventDefault();
      const entered = $("admin-pin-input").value.trim();
      $("admin-pin-input").value = "";
      if (entered !== ADMIN_PIN) {
        $("admin-pin-error").style.display = "block";
        return;
      }
      $("admin-pin-error").style.display = "none";
      $("admin-pin-modal").classList.remove("open");
      $("admin-panel-modal").classList.add("open");
      renderAdminTeamsTable(readLocalTeams());
      const live = await fetchLiveTeams();
      renderAdminTeamsTable(live);
    };

    $("admin-unlock-current-btn").onclick = () => {
      $("admin-panel-modal").classList.remove("open");
      unlockCurrentStationTasks();
    };

    $("admin-jump-finish-btn").onclick = () => {
      $("admin-panel-modal").classList.remove("open");
      completeRace();
    };

    $("admin-refresh-teams-btn").onclick = async () => {
      const live = await fetchLiveTeams();
      renderAdminTeamsTable(live);
    };

    $("admin-clear-table-btn").onclick = () => {
      $("admin-clear-confirm-modal").classList.add("open");
    };

    $("admin-clear-no").onclick = () => {
      $("admin-clear-confirm-modal").classList.remove("open");
    };

    $("admin-clear-yes").onclick = async () => {
      $("admin-clear-confirm-modal").classList.remove("open");
      await clearAllTeamsTable();
    };

    $("admin-panel-close").onclick = () => {
      $("admin-panel-modal").classList.remove("open");
    };
  }

  function setupResetControls() {
    $("reset-trigger-btn").onclick = () => {
      $("reset-modal").classList.add("open");
    };
    $("reset-confirm-no").onclick = () => {
      $("reset-modal").classList.remove("open");
    };
    $("reset-confirm-yes").onclick = () => {
      localStorage.clear();
      location.reload();
    };
  }

  function boot() {
    initBubblesAndFish();
    loadYouTubeScript();
    loadState();
    setupAdminControls();
    setupResetControls();

    $("start-form").onsubmit = (ev) => {
      ev.preventDefault();
      const name = $("team-name-input").value.trim();
      if (!name) return;
      state.team = name;
      state.step = 1;
      state.startedAt = new Date().toISOString();
      state.finishedAt = "";
      state.unlockedSteps = {};
      saveState();
      openStation(1);
    };

    $("next-station-btn").onclick = () => {
      if (state.step < 9) {
        openStation(state.step + 1);
      } else {
        completeRace();
      }
    };

    if (state.team) {
      if (state.step >= 10) {
        completeRace();
      } else {
        openStation(state.step);
      }
    } else {
      showScreen("welcome-screen");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
