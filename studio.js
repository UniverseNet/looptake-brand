/* The editorial slides are manual so the reader can spend time with each scene. */
(() => {
  const root = document.querySelector(".campaign");
  if (!root) return;
  const get = id => document.getElementById(id);
  const slides = [
    {img:"cover",w:1983,head:["MOVE ON","REPEAT."],tag:"K-POP CHOREO",alt:"흑백 연습실에서 팔을 들어 안무의 한 박을 잡은 댄서와 뒤에서 합을 맞추는 크루",title:"좋아하는 후렴을 내 춤으로.",lines:["같은 여덟 박을 두 번 찍어 번갈아 보세요.","손끝이 멈춘 높이도, 발이 닿는 순간도 보여요."]},
    {img:"challenge",w:1672,head:["CATCH THE","HOOK."],tag:"DANCE CHALLENGE",alt:"노을이 지는 옥상에서 휴대폰 카메라를 향해 후렴을 추는 두 친구",title:"둘이 추는 후렴은 엔딩까지 함께.",lines:["카메라 한 대에 두 사람을 담아 보세요.","마지막 포즈를 같은 박에 잡았는지 확인해요."]},
    {img:"crew",w:1672,head:["MOVE AS","ONE."],tag:"STREET CREW",alt:"다리 아래 콘크리트 바닥에서 한 방향으로 몸을 트는 스트릿 댄스 크루",title:"자리는 바뀌어도 박자는 함께.",lines:["센터가 바뀌는 네 박만 다시 보세요.","누가 먼저 발을 딛는지, 멤버 사이가 얼마나 벌어지는지 보여요."]}
  ];
  let i = 0;
  function change(step) {
    i = (i + slides.length + step) % slides.length;
    const s = slides[i], image = get("hero-photo");
    image.srcset = "./assets/" + s.img + "-small.webp?v=rehearsal3 860w, ./assets/" + s.img + ".webp?v=rehearsal3 " + s.w + "w";
    image.src = "./assets/" + s.img + ".webp?v=rehearsal3";
    image.alt = s.alt;
    get("headline-top").textContent = s.head[0];
    get("headline-bottom").textContent = s.head[1];
    get("hero-subtitle").textContent = s.title;
    get("hero-description").replaceChildren(s.lines[0],document.createElement("br"),s.lines[1]);
    get("shot-label").textContent = s.tag;
    get("scene-number").textContent = "0" + (i + 1);
    root.dataset.slide = String(i);
    get("scene-announcement").textContent = (i + 1) + " / 3 · " + s.tag;
  }
  get("scene-prev").addEventListener("click", () => change(-1));
  get("scene-next").addEventListener("click", () => change(1));
  root.querySelector(".scene-controls").hidden = false;
})();
