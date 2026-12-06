(() => {
  const demoLink = document.querySelector("[data-qr-target]");
  const canonical = document.querySelector('link[rel="canonical"]');
  const inviteButton = document.querySelector("[data-copy-invite]");
  const inviteMessage = document.querySelector("[data-invite-message]");
  const copyButton = document.querySelector("[data-copy-hub]");
  const shareButton = document.querySelector("[data-share-qr]");
  const inviteStatus = document.querySelector("[data-invite-status]");
  const kitStatus = document.querySelector("[data-share-status]");
  const en = () => document.documentElement.lang === "en";
  const msg = (ko, english) => en() ? english : ko;

  async function copyText(text, status, confirmation) {
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = confirmation;
    } catch {
      // Local files and embedded browsers may deny clipboard access.
      const field = document.createElement("textarea");
      field.readOnly = true;
      field.rows = text.includes("\n") ? 4 : 2;
      field.value = text;
      field.setAttribute("aria-label", msg("복사할 내용", "Text to copy"));
      status.replaceChildren(msg("아래 내용을 선택해 복사해 주세요.", "Select and copy the text below."), field);
      field.focus();
      field.select();
    }
  }

  if (inviteButton && inviteMessage && inviteStatus && demoLink) {
    inviteButton.hidden = false;
    inviteButton.addEventListener("click", () => {
      const invite = inviteMessage.textContent.trim();
      copyText(invite + "\n" + demoLink.dataset.qrTarget, inviteStatus, msg("문구와 체험 링크를 복사했어요. 대화창에 붙여 넣으세요.", "Message and demo link copied. Paste them into your chat."));
    });
  }

  if (copyButton && kitStatus && canonical) {
    copyButton.hidden = false;
    copyButton.addEventListener("click", () => copyText(canonical.href, kitStatus, msg("QR 파일을 받을 수 있는 이 페이지의 주소를 복사했어요.", "QR download page link copied.")));
  }

  // Prepare the file before a tap so the share sheet receives a user gesture.
  async function enableFileShare() {
    if (!shareButton || !kitStatus || !navigator.share || !navigator.canShare || typeof File !== "function") return;
    const name = "looptake-demo-qr.png";
    const response = await fetch("./assets/" + name);
    if (!response.ok) return;
    const qr = new File([await response.blob()], name, { type: "image/png" });
    const payload = { files: [qr] };
    if (!qr.size || !navigator.canShare(payload)) return;
    shareButton.hidden = false;
    shareButton.addEventListener("click", async () => {
      try {
        await navigator.share(payload);
      } catch (error) {
        if (error.name !== "AbortError") {
          kitStatus.textContent = msg("공유 창을 열 수 없어요. PNG를 저장해 보내 주세요.", "Sharing is unavailable. Download the PNG and send it instead.");
        }
      }
    });
  }
  enableFileShare().catch(() => { /* QR downloads remain available. */ });
})();
