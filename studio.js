// The scene picker changes editorial photos. The comparison exercise works independently.
(() => {
  const picker = document.querySelector(".scene-switch");
  if (!picker) return;
  const picture = document.querySelector("#scene-photo");
  const scene = document.querySelector(".photo-screen");
  const index = document.querySelector("#scene-index");
  const title = document.querySelector("#scene-title");
  const scenes = {
    dance: { label: "SESSION 01  /  DANCE", title: "안무 8박자", alt: "삼각대에 휴대폰을 세워 두고 연습실에서 안무를 맞춰 보는 댄서" },
    guitar: { label: "SESSION 02  /  GUITAR", title: "기타 두 마디", alt: "노을빛이 비치는 거리에서 통기타 코드를 짚는 연주자" }
  };
  const buttons = [...picker.querySelectorAll("button[data-photo]")];
  for (const button of buttons) {
    button.addEventListener("click", () => {
      const key = button.dataset.photo;
      if (scene.dataset.scene === key) return;
      const item = scenes[key];
      picture.srcset = "./assets/" + key + "-small.webp 530w, ./assets/" + key + ".webp 1060w";
      picture.src = "./assets/" + key + ".webp";
      picture.alt = item.alt;
      index.textContent = item.label;
      title.textContent = item.title;
      scene.dataset.scene = key;
      for (const control of buttons) control.setAttribute("aria-pressed", String(control === button));
    });
  }
  picker.hidden = false;
})();
