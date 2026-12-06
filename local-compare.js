(() => {
  const region = document.querySelector("[data-local-compare]");
  if (!region || typeof URL.createObjectURL !== "function" || typeof URL.revokeObjectURL !== "function") return;

  const panel = region.querySelector("#my-videos");
  const summary = panel.querySelector("summary");
  const video = panel.querySelector("[data-lc-video]");
  if (typeof video.canPlayType !== "function") return;
  const empty = panel.querySelector("[data-lc-empty]");
  const status = panel.querySelector("[data-lc-status]");
  const inputs = Array.from(panel.querySelectorAll("[data-lc-file]"));
  const names = Array.from(panel.querySelectorAll("[data-lc-name]"));
  const buttons = Array.from(panel.querySelectorAll("[data-lc-pick]"));
  const labels = ["첫 기록", "다음 기록"];
  const records = [null, null];
  const emptyMessage = status.textContent;
  let active = null;
  let seekTo = 0;

  function refresh() {
    empty.hidden = active !== null;
    video.hidden = active === null;
    buttons.forEach((button, i) => {
      button.disabled = !records[i];
      button.setAttribute("aria-pressed", String(i === active));
      names[i].textContent = records[i] ? records[i].name : "선택한 영상 없음";
    });
  }

  function detachVideo() {
    active = null;
    seekTo = 0;
    video.pause();
    if (video.hasAttribute("src")) {
      video.removeAttribute("src");
      video.load();
    }
  }

  function forget(i) {
    if (active === i) detachVideo();
    if (records[i]) URL.revokeObjectURL(records[i].url);
    records[i] = null;
  }

  function clearAll() {
    detachVideo();
    inputs.forEach((input, i) => {
      forget(i);
      input.value = "";
    });
    status.textContent = emptyMessage;
    refresh();
  }

  function show(i, startAt = 0) {
    if (!records[i]) return;
    detachVideo();
    active = i;
    seekTo = Number.isFinite(startAt) ? startAt : 0;
    video.setAttribute("aria-label", labels[i] + " 연습 영상");
    video.src = records[i].url;
    refresh();
    status.textContent = labels[i] + "을 열었어요. 재생 버튼을 눌러 확인하세요.";
  }

  function rejectFile(i, reason) {
    forget(i);
    inputs[i].value = "";
    const other = 1 - i;
    if (active === null && records[other]) show(other);
    refresh();
    status.textContent = labels[i] + "을 열 수 없어요. " + reason;
  }

  inputs.forEach((input, i) => {
    input.addEventListener("change", () => {
      const file = input.files && input.files[0];
      if (!file) return; // A dismissed system picker leaves the current take intact.
      if (!file.size || (file.type && !file.type.startsWith("video/") && file.type !== "application/octet-stream")) {
        rejectFile(i, "재생할 수 있는 영상 파일을 다시 골라 주세요.");
        return;
      }
      const startAt = active === null || active === i ? 0 : video.currentTime;
      forget(i);
      try {
        records[i] = { name: file.name, url: URL.createObjectURL(file) };
        show(i, startAt);
      } catch {
        rejectFile(i, "파일을 다시 선택해 주세요.");
      }
    });
    buttons[i].addEventListener("click", () => {
      if (active !== i) show(i, video.currentTime);
    });
  });

  video.addEventListener("loadedmetadata", () => {
    if (active === null || !records[active] || video.currentSrc !== records[active].url) return;
    if (!video.videoWidth) {
      rejectFile(active, "화면이 있는 영상 파일을 골라 주세요.");
      return;
    }
    // Stay paused at roughly the same point when alternating local recordings.
    if (seekTo > 0 && Number.isFinite(video.duration) && video.duration > 0) {
      video.currentTime = Math.min(seekTo, Math.max(0, video.duration - 0.05));
    }
    seekTo = 0;
  });

  video.addEventListener("error", () => {
    if (active !== null && records[active] && video.error && video.currentSrc === records[active].url) {
      rejectFile(active, "이 브라우저에서 재생할 수 있는 다른 영상을 골라 주세요.");
    }
  });

  panel.addEventListener("toggle", () => { if (!panel.open) clearAll(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) video.pause(); });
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

  region.hidden = false;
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
