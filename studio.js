/* The editorial slides are manual so the reader can spend time with each scene. */
(() => {
  const root = document.querySelector(".campaign");
  if (!root) return;
  const get = id => document.getElementById(id);
  const slides = [
    {img:"cover",w:1983,head:["MOVE ON","REPEAT."],tag:"K-POP CHOREO",alt:"흑백 연습실에서 팔을 들어 안무의 한 박을 잡은 댄서와 뒤에서 합을 맞추는 크루",title:"좋아하는 안무를, 내 움직임으로.",lines:["K-POP 후렴부터 크루 퍼포먼스까지.","두 번의 연습 영상을 번갈아 보며 달라진 한 박을 찾아보세요."]},
    {img:"challenge",w:1672,head:["CATCH THE","HOOK."],tag:"DANCE CHALLENGE",alt:"노을이 지는 옥상에서 휴대폰 카메라를 향해 후렴을 추는 두 친구",title:"둘이 추는 후렴, 멈추는 박도 함께.",lines:["같은 후렴을 두 번 찍어 보세요.","첫 동작부터 마지막 포즈까지, 둘의 타이밍을 맞춰 봐요."]},
    {img:"crew",w:1672,head:["MOVE AS","ONE."],tag:"STREET CREW",alt:"다리 아래 콘크리트 바닥에서 한 방향으로 몸을 트는 스트릿 댄스 크루",title:"센터가 바뀌는 순간까지, 한 팀으로.",lines:["대형이 바뀌는 네 박을 골라 보세요.","착지한 발과 멤버 사이의 간격을 두 테이크에서 짚어 봐요."]}
  ];
  let i = 0;
  function change(step) {
    i = (i + slides.length + step) % slides.length;
    const s = slides[i], image = get("hero-photo");
    image.srcset = "./assets/" + s.img + "-small.webp 860w, ./assets/" + s.img + ".webp " + s.w + "w";
    image.src = "./assets/" + s.img + ".webp";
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
