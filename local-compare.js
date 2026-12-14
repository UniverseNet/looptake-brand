(() => {
  const region = document.querySelector("[data-local-compare]");
  if (!region || typeof URL.createObjectURL !== "function" || typeof URL.revokeObjectURL !== "function") return;

  const panel = region.querySelector("#my-videos");
  const summary = panel.querySelector("summary");
  const screen = panel.querySelector(".lc-screen");
  const frames = [...panel.querySelectorAll("[data-lc-frame]")];
  const videos = frames.map(frame => frame.querySelector("video"));
  if (videos.length !== 2 || typeof videos[0].canPlayType !== "function") return;
  const empty = panel.querySelector("[data-lc-empty]");
  const status = panel.querySelector("[data-lc-status]");
  const inputs = [...panel.querySelectorAll("[data-lc-file]")];
  const names = [...panel.querySelectorAll("[data-lc-name]")];
  const buttons = [...panel.querySelectorAll("[data-lc-pick]")];
  const transport = panel.querySelector("[data-lc-transport]");
  const play = panel.querySelector("[data-lc-play]");
  const seek = panel.querySelector("[data-lc-seek]");
  const time = panel.querySelector("[data-lc-time]");
  const labels = ["첫 기록", "다음 기록"];
  const records = [null, null];
  const candidates = [null, null];
  const emptyMessage = status.textContent;
  const pairMessage = "두 영상을 나란히 열었어요. 짧은 영상이 끝날 때까지 함께 재생하며, 소리는 첫 기록에서 나와요.";
  let mode = null; // null, 0, 1, or "both"
  let playing = false;
  let playAttempt = 0;
  let secondMuted = false;

  function ready(i) { return Boolean(records[i]?.ready); }
  function position() { return mode === null ? 0 : videos[mode === "both" ? 0 : mode].currentTime; }
  function duration(video) {
    return Number.isFinite(video.duration) ? video.duration : Infinity;
  }
  function commonEnd() { return Math.min(...videos.map(duration)); }
  function seekEnd(video) {
    if (Number.isFinite(video.duration)) return video.duration;
    // Some local recordings have no duration header. Use the known playable range.
    for (const range of [video.seekable, video.buffered]) {
      if (range.length) {
        const end = range.end(range.length - 1);
        if (Number.isFinite(end) && end > 0) return end;
      }
    }
    return 0;
  }
  function clock(value) {
    if (!Number.isFinite(value)) return "–:––";
    const sec = Math.floor(value);
    return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
  }
  function updateClock() {
    if (mode !== "both") return;
    const max = Math.min(...videos.map(seekEnd));
    const at = position();
    seek.disabled = max <= 0;
    seek.max = String(max);
    seek.value = String(Math.min(at, max));
    const total = videos.every(video => Number.isFinite(video.duration)) ? commonEnd() : Infinity;
    const stamp = clock(at) + " / " + clock(total);
    if (time.textContent !== stamp) time.textContent = stamp;
    seek.setAttribute("aria-valuetext", stamp);
  }
  function readyMessage() {
    if (mode === "both") return pairMessage;
    return mode === null ? emptyMessage : labels[mode] + "을 열었어요. 재생 버튼을 눌러 확인하세요.";
  }
  function pauseAll() {
    ++playAttempt;
    if (playing) play.textContent = "함께 재생";
    playing = false;
    videos.forEach(video => video.pause());
    // Freeze both takes at the same instant, even between native timeupdate events.
    if (mode === "both") seekPair(position());
  }
  function moveTo(video, at) {
    const target = Math.max(0, Math.min(at, duration(video)));
    if (Number.isFinite(target) && Math.abs(video.currentTime - target) > 0.001) video.currentTime = target;
  }
  function seekPair(at) {
    const clamped = Math.min(at, commonEnd());
    videos.forEach(video => moveTo(video, clamped));
    updateClock();
  }
  function refresh() {
    const both = mode === "both";
    empty.hidden = mode !== null;
    screen.classList.toggle("lc-pair", both);
    const portraits = both ? videos.filter(video => video.videoHeight > video.videoWidth).length : 0;
    screen.classList.toggle("lc-portrait-pair", portraits === 2);
    screen.classList.toggle("lc-mixed-pair", portraits === 1);
    frames.forEach((frame, i) => {
      frame.hidden = !both && mode !== i;
      videos[i].controls = !both;
      names[i].textContent = records[i]?.name || "선택한 영상 없음";
    });
    buttons.forEach(button => {
      const target = button.dataset.lcPick === "both" ? "both" : Number(button.dataset.lcPick);
      button.disabled = target === "both" ? !(ready(0) && ready(1)) : !ready(target);
      button.setAttribute("aria-pressed", String(target === mode));
    });
    transport.hidden = !both;
    play.disabled = !both;
    updateClock();
  }
  function show(next, at = position()) {
    pauseAll();
    if (mode !== "both" && next === "both") secondMuted = videos[1].muted;
    if (mode === "both" && next !== "both") videos[1].muted = secondMuted;
    mode = next;
    if (next === "both") {
      videos[1].muted = true;
      videos[1].playbackRate = videos[0].playbackRate;
      seekPair(at);
    } else if (next !== null) {
      moveTo(videos[next], at);
    }
    refresh();
    status.textContent = readyMessage();
  }
  function forget(i) {
    const record = records[i];
    records[i] = null;
    if (record) {
      const video = videos[i];
      video.pause();
      video.removeAttribute("src");
      video.load();
      URL.revokeObjectURL(record.url);
    }
  }
  function cancelCandidate(i, keepVideo = false) {
    const draft = candidates[i];
    if (!draft) return;
    candidates[i] = null;
    draft.stop();
    if (!keepVideo) {
      draft.video.removeAttribute("src");
      draft.video.load();
      URL.revokeObjectURL(draft.url);
    }
  }
  function clearAll() {
    show(null);
    inputs.forEach((input, i) => {
      cancelCandidate(i);
      forget(i);
      input.value = "";
    });
    refresh();
  }
  function removeTake(i) {
    // If a displayed clip is replaced or rejected, keep its partner available.
    if (mode === "both" || mode === i) show(ready(1 - i) ? 1 - i : null);
    forget(i);
    refresh();
  }
  function rejectFile(i, reason) {
    inputs[i].value = "";
    status.textContent = labels[i] + "을 열 수 없어요. " + reason;
  }

  inputs.forEach((input, i) => {
    input.addEventListener("change", () => {
      const file = input.files?.[0];
      if (!file) return;
      cancelCandidate(i);
      if (!file.size || (file.type && !file.type.startsWith("video/") && file.type !== "application/octet-stream")) {
        rejectFile(i, "재생할 수 있는 영상 파일을 다시 골라 주세요.");
        return;
      }
      let url;
      try {
        url = URL.createObjectURL(file);
      } catch {
        rejectFile(i, "파일을 다시 선택해 주세요.");
        return;
      }
      // Wait for a decoded frame offscreen so a bad selection cannot replace a working take.
      const video = videos[i].cloneNode(false);
      video.removeAttribute("src");
      video.preload = "auto";
      const cannotPlay = "이 브라우저에서 재생할 수 있는 다른 영상을 골라 주세요.";
      const draft = { url, video, stop };
      let timer;
      function stop() {
        clearTimeout(timer);
        video.removeEventListener("loadedmetadata", metadata);
        video.removeEventListener("loadeddata", commit);
        video.removeEventListener("error", fail);
      }
      function fail(reason = cannotPlay) {
        if (candidates[i] !== draft) return;
        cancelCandidate(i);
        rejectFile(i, typeof reason === "string" ? reason : cannotPlay);
      }
      function metadata() {
        if (!video.videoWidth) fail("화면이 있는 영상 파일을 골라 주세요.");
      }
      function commit() {
        if (candidates[i] !== draft) return;
        if (!panel.open) { cancelCandidate(i); return; }
        if (!video.videoWidth) { metadata(); return; }
        const at = position();
        const previousVideo = videos[i];
        cancelCandidate(i, true);
        removeTake(i);
        previousVideo.replaceWith(video);
        videos[i] = video;
        video.preload = "metadata";
        records[i] = { name: file.name, url, ready: true };
        bindVideo(video, i);
        show(ready(1 - i) ? "both" : i, at);
      }
      candidates[i] = draft;
      video.addEventListener("loadedmetadata", metadata);
      video.addEventListener("loadeddata", commit);
      video.addEventListener("error", fail);
      timer = setTimeout(fail, 15000);
      video.src = url;
    });
  });

  function bindVideo(video, i) {
    video.addEventListener("error", () => {
      if (videos[i] === video && video.error && records[i] && video.currentSrc === records[i].url) {
        removeTake(i);
        rejectFile(i, "이 브라우저에서 재생할 수 있는 다른 영상을 골라 주세요.");
      }
    });
    video.addEventListener("ended", () => {
      if (mode === "both" && video.ended) {
        pauseAll();
        seekPair(video.currentTime);
      }
    });
    video.addEventListener("pause", () => {
      if (mode === "both" && playing && video.paused && !video.ended) pauseAll();
    });
    video.addEventListener("durationchange", updateClock);
    video.addEventListener("progress", updateClock);
    if (i === 0) video.addEventListener("timeupdate", syncPair);
  }
  videos.forEach(bindVideo);

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const next = button.dataset.lcPick === "both" ? "both" : Number(button.dataset.lcPick);
      if (!button.disabled && mode !== next) show(next);
    });
  });
  play.addEventListener("click", async () => {
    if (mode !== "both") return;
    if (playing) { pauseAll(); return; }
    const attempt = ++playAttempt;
    const at = position();
    seekPair(videos.some(video => video.ended) || at >= commonEnd() ? 0 : at);
    playing = true;
    play.textContent = "함께 일시정지";
    try {
      await Promise.all(videos.map(video => video.play()));
      if (attempt === playAttempt) status.textContent = pairMessage;
    } catch {
      if (attempt === playAttempt) {
        pauseAll();
        status.textContent = "함께 재생할 수 없어요. 각 기록 보기에서 재생해 보세요.";
      }
    }
  });
  seek.addEventListener("input", () => { if (mode === "both") seekPair(Number(seek.value)); });
  function syncPair() {
    if (mode !== "both") return;
    const [first, second] = videos;
    if (playing && !first.seeking && !second.seeking && !second.ended && Math.abs(first.currentTime - second.currentTime) > 0.12) {
      moveTo(second, first.currentTime);
    }
    updateClock();
  }

  panel.addEventListener("toggle", () => { if (!panel.open) clearAll(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) pauseAll(); });
  window.addEventListener("pagehide", () => {
    clearAll();
    panel.open = false;
  });

  function openFromLink() {
    panel.open = true;
    requestAnimationFrame(() => {
      if (!panel.open) return;
      summary.focus({ preventScroll: true });
      panel.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }

  panel.querySelector(".lc-body").hidden = false;
  region.querySelector("[data-lc-unavailable]").hidden = true;
  for (const link of document.querySelectorAll("[data-local-entry]")) {
    link.hidden = false;
    link.addEventListener("click", event => {
      if (event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && !event.defaultPrevented) openFromLink();
    });
  }
  window.addEventListener("hashchange", event => {
    if (location.hash === "#my-videos") openFromLink();
    else if (new URL(event.oldURL).hash === "#my-videos") panel.open = false;
  });
  window.addEventListener("pageshow", () => { if (location.hash === "#my-videos") openFromLink(); });
  if (location.hash === "#my-videos") openFromLink();
})();
