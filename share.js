(() => {
  const status = document.querySelector("[data-share-status]");
  const copy = document.querySelector("[data-copy-hub]");
  const share = document.querySelector("[data-share-qr]");
  const hub = document.querySelector('link[rel="canonical"]')?.href;
  if (!status) return;

  if (copy && hub) {
    copy.hidden = false;
    copy.addEventListener("click", async () => {
      if (navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(hub);
          status.textContent = "공유 페이지 링크를 복사했어요.";
          return;
        } catch { /* Browsers may deny clipboard access in embedded tabs. */ }
      }
      const field = document.createElement("input");
      field.type = "url";
      field.readOnly = true;
      field.value = hub;
      field.setAttribute("aria-label", "복사할 공유 페이지 주소");
      status.replaceChildren("아래 주소를 선택해 복사해 주세요. ", field);
      field.focus();
      field.select();
      field.setSelectionRange(0, hub.length);
    });
  }

  // Prepare the file before the tap so the native share sheet opens within
  // the user gesture, including on browsers with short activation windows.
  async function prepareFileShare() {
    if (!share || !navigator.share || !navigator.canShare || typeof File !== "function") return;
    const name = "looptake-demo-qr.png";
    const options = { type: "image/png" };
    const response = await fetch("./assets/" + name);
    if (!response.ok) return;
    const file = new File([await response.blob()], name, options);
    const payload = { files: [file] };
    if (!file.size || !navigator.canShare(payload)) return;
    share.hidden = false;
    share.addEventListener("click", async () => {
      try {
        await navigator.share(payload);
      } catch (error) {
        if (error.name !== "AbortError") status.textContent = "공유 창을 열 수 없어요. PNG를 저장한 뒤 공유해 주세요.";
      }
    });
  }
  prepareFileShare().catch(() => { /* The download links remain available. */ });
})();
