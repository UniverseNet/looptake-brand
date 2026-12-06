/* The HTML is always usable in Korean without JavaScript. Keys mirror the copy
   in each page. All translations stay on-device, including live status updates. */
(() => {
  "use strict";
  const button = document.getElementById("lang-switch");
  if (!button) return;

  const copy = {
    // Navigation and shared interface.
    "본문으로 건너뛰기": "Skip to content",
    "LoopTake 홈": "LoopTake home",
    "주 메뉴": "Main menu",
    "연습 세션": "Sessions",
    "기능 가이드": "Guide",
    "연습 가이드": "Practice guide",
    "공유하기": "Share",
    "비교 체험": "Try demo",
    "브랜드 홈": "Home",
    "맨 위로 ↑": "Back to top ↑",
    "출시 안내": "Launch info",
    "QR · 체험 링크": "QR & links",
    "AI 생성 연출 이미지": "AI-generated editorial image",
    "같은 두 마디,": "Same two bars.",
    "달라진 코드 전환.": "A different chord change.",
    "같은 두 마디를 연주한 예시예요. 두 테이크를 번갈아 보며 C에서 G로 바뀌는 순간의 간격을 살펴보세요.": "These two takes cover the same two bars. Switch between them to see the gap as the chord changes from C to G.",
    // Home, sessions and sample comparison.
    "K-POP 후렴 8카운트부터 스트릿 크루의 대형 전환까지. LoopTake에서 나의 두 연습 영상을 번갈아 보며 동작과 타이밍을 비교해 보세요.": "From an eight-count K-pop chorus to a street crew’s formation change, watch two practice takes on LoopTake and compare your moves and timing.",
    "K-POP 포인트 안무, 숏폼 댄스 챌린지, 스트릿 크루. 연습할 세션을 고르고 두 테이크를 비교하세요.": "A signature K-pop move, a short-form dance challenge or a street crew rehearsal. Pick a session and compare two takes.",
    "서울 연습실에서 안무의 한 박을 맞추는 댄서들": "Dancers hitting the same beat in a Seoul rehearsal studio",
    "LoopTake 루프테이크 — K-POP 댄스 연습 스튜디오": "LoopTake — K-pop Dance Practice Studio",
    "흑백 연습실에서 팔을 들어 안무의 한 박을 잡은 댄서와 뒤에서 합을 맞추는 크루": "Black-and-white studio scene with a dancer hitting a raised-arm pose and the crew rehearsing behind them.",
    "좋아하는 안무를, 내 움직임으로.": "Make your favorite moves your own.",
    "K-POP 후렴부터 크루 퍼포먼스까지.": "A K-pop chorus. A crew routine.",
    "두 번의 연습 영상을 번갈아 보며 달라진 한 박을 찾아보세요.": "Switch between two takes and spot the beat that changed.",
    "안무 비교 체험": "Compare dance takes",
    "QR로 공유": "Share via QR",
    "캠페인 장면 전환": "Campaign scenes",
    "노을이 지는 옥상에서 휴대폰 카메라를 향해 후렴을 추는 두 친구": "Two friends dance the chorus for a phone camera on a rooftop at sunset.",
    "둘이 추는 후렴, 멈추는 박도 함께.": "One chorus. Land the last beat together.",
    "같은 후렴을 두 번 찍어 보세요.": "Film the same chorus twice.",
    "첫 동작부터 마지막 포즈까지, 둘의 타이밍을 맞춰 봐요.": "Match your timing from the first move to the final pose.",
    "다리 아래 콘크리트 바닥에서 한 방향으로 몸을 트는 스트릿 댄스 크루": "A street dance crew turns in unison on the concrete under a bridge.",
    "센터가 바뀌는 순간까지, 한 팀으로.": "Change center. Stay in sync.",
    "대형이 바뀌는 네 박을 골라 보세요.": "Pick four counts where the formation changes.",
    "착지한 발과 멤버 사이의 간격을 두 테이크에서 짚어 봐요.": "Compare the landings and the space between dancers in each take.",
    "이전 장면": "Previous scene",
    "다음 장면": "Next scene",
    "오늘 연습할 장면을 골라 보세요.": "Choose what to rehearse today.",
    "휴대폰 앞에서 후렴 안무를 연습하는 댄서": "A dancer practices the chorus in front of a phone.",
    "후렴 8카운트": "Eight-count chorus",
    "킬링 파트가 시작되는 박, 내 손끝은 어디에 있을까?": "Where do your fingertips land as the signature move starts?",
    "옥상에서 휴대폰 앞에 서서 같은 동작을 맞춰 보는 두 댄서": "Two dancers match their moves in front of a phone on a rooftop.",
    "둘이 찍는 챌린지": "Duo challenge",
    "둘이 나란히 춘 후렴, 엔딩 포즈가 같은 박에 멈췄을까?": "Dancing side by side, do you hit the final pose on the same beat?",
    "다리 아래에서 몸을 틀며 동작을 맞추는 다섯 명의 스트릿 댄서": "Five street dancers turn in sync under a bridge.",
    "크루 대형 전환": "Formation change",
    "센터를 넘겨주는 순간, 모두의 발이 제자리를 찾았을까?": "When the center changes, does everyone land in position?",
    "같은 8카운트,": "Same eight counts.",
    "달라진 한 동작.": "One move changed.",
    "한 번 춘 영상을 ‘테이크’라고 해요. 첫 테이크와 다음 테이크를 번갈아 보며 마지막 박에 손목이 어디에서 멈추는지 확인해 보세요.": "Each run you film is a take. Switch between the first take and the next. Where does the dancer’s wrist stop on the last beat?",
    "어떤 연습을 비교할까요?": "Choose a practice example",
    "기타": "Guitar",
    "일러스트로 보는 연습 예시 · 가입 없이 체험": "Illustrated demo · No sign-up",
    "턴을 마치는 마지막 박자": "The last beat of a turn",
    "C에서 G로 넘어가는 두 마디": "Two bars from C to G",
    "코드가 바뀌는 순간": "Chord change",
    "C에서 G로 바꿀 때 소리가 잠깐 비어요.": "There’s a short gap in the sound between C and G.",
    "두 코드 사이에 소리가 비는 구간이 짧아졌어요.": "The gap between the chords is shorter this time.",
    "QR 코드 저장 · 체험 링크 공유": "Save the QR or share the demo",
    "센터가 바뀌는": "When the",
    "네 박을 보세요.": "center shifts.",
    "스우파와 스맨파에서 눈에 들어온 크루가 있나요? 한 명이 센터를 비울 때 옆 댄서들이 어디로 움직이는지 따라가 보세요. 우리 팀의 커버 영상을 다시 볼 때도 대형이 전환되는 네 박부터 살펴보세요.": "Have a favorite crew from Street Woman Fighter or Street Man Fighter? Watch where the other dancers go when someone leaves center. Try the same exercise with your own cover, starting with the four counts where the formation shifts.",
    "스우파 공식 소개": "Street Woman Fighter at CJ ENM",
    "스맨파 공식 소개": "Street Man Fighter at CJ ENM",
    "연습실 FAQ.": "Studio FAQ.",
    "LoopTake 앱은 출시 준비 중입니다.": "The LoopTake app is in development.",
    "웹에서는 지금 바로 두 테이크를 비교할 수 있어요.": "You can already compare two takes on the web.",
    "비교 체험하기": "Try the demo",
    "앱에서 지난 연습을 어떻게 이어가나요?": "How will I pick up where I left off?",
    "‘내 성장’에서 ‘이어서 기록’을 누르면 지난 연습 정보를 불러와요. 두 번째 영상까지 담으면 ‘변화 비교’에서 두 기록을 번갈아 보고, 빠른 동작은 절반 속도로 천천히 살펴볼 수 있어요.": "In the app, you’ll be able to resume a previous session from your progress page. Once you’ve recorded a second video, you can switch between takes and review fast moves at half speed.",
    "내 연습이 다른 사람에게 보이나요?": "Can anyone else see my practice videos?",
    "이 사이트에서 비교하는 영상은 기기 안에서만 재생돼요. 앱에서도 첫 연습은 ‘나만 보기’로 시작하고, 기록을 올릴 때 크루 공개나 전체 공개를 직접 선택할 수 있어요.": "Videos you open here play only on your device. In the app, your first take will also be private. When posting a take, you’ll choose whether to show it to your crew or to everyone.",
    "지금 앱을 설치할 수 있나요?": "Can I install the app yet?",
    "아직 정식 출시 전이라 스토어 다운로드 링크는 제공하지 않아요. 이 사이트에서는 가입이나 영상 업로드 없이 준비된 예시를 비교해 볼 수 있어요.": "The app hasn’t launched yet. Try the samples on this site without creating an account or uploading a video.",
    "캠페인 사진은 AI로 제작한 연출 이미지입니다.": "Campaign photography is AI-generated.",
    // Practice guide.
    "후렴 여덟 박자로 시작하는 K-POP 댄스 연습 가이드. 포인트 안무를 기록하고, 챌린지 테이크를 비교하고, 크루의 합을 맞추는 방법을 알아보세요.": "Rehearse eight counts of your favorite K-pop chorus. Learn how to film a signature move, compare challenge takes and get your crew in sync.",
    "후렴 여덟 박자, 내 춤으로 · LoopTake 연습 가이드": "Make the chorus yours · LoopTake Practice Guide",
    "포인트 안무부터 크루 퍼포먼스까지, 같은 구간을 두 번 찍어 내 춤을 살펴보세요.": "Film the same section twice and see your dance in detail, from a signature move to a crew formation.",
    "후렴 여덟 박자,": "Eight counts.",
    "내 춤으로": "Make them yours",
    "최애곡에서 자꾸 돌려 보는 그 동작. 후렴 한 구간을 두 번 찍어 보세요. 손이 멈추는 높이부터 착지하는 박자까지, 두 테이크에서 내 춤이 보이기 시작해요.": "You know that move you keep rewinding? Film it twice. Watch where your hands stop and which beat your feet land on.",
    "첫 테이크 준비하기": "Set up your first take",
    "연습실에서 휴대폰을 세워 놓고 팔과 발동작을 맞추는 댄서": "A dancer rehearses arm and footwork in front of a phone in a studio.",
    "연습 가이드 목차": "On this page",
    "포인트 안무": "Signature move",
    "챌린지 촬영": "Film a challenge",
    "크루 연습": "Crew rehearsal",
    "포인트 안무,": "Your signature move.",
    "어디서 달라졌을까?": "What changed?",
    "후렴 첫 여덟 박자만 연습해요.": "Start with the first eight counts of the chorus.",
    "두 번 찍고 한 가지 차이를 찾아보세요.": "Film it twice and look for one difference.",
    "첫 테이크 찍기": "Film the first take",
    "양발과 손끝이 모두 보이게 휴대폰을 세워요. 후렴이 시작되는 박자에 맞춰 평소처럼 한 번 춰요.": "Set your phone where it can see both feet and your fingertips. Hit the first beat and dance the chorus your way.",
    "한 박자 짚어 보기": "Pause on one beat",
    "팔을 뻗는 순간에 영상을 멈춰요. 손목이 어깨까지 올라왔는지, 그때 시선은 어디를 향하는지 살펴봐요.": "Pause when your arm extends. Is your wrist level with your shoulder? Where are you looking?",
    "같은 박자 비교하기": "Compare the same beat",
    "손끝에 집중해서 같은 구간을 다시 찍어요. 첫 영상과 다음 영상을 번갈아 보며 팔이 그리는 선을 비교해요.": "Film it again, this time focusing on your fingertips. Switch between the two takes to see the line your arm makes.",
    "내 영상 두 개로 비교해 보기": "Compare my own takes",
    "내 챌린지의": "Hit your",
    "마지막 한 박자.": "final pose.",
    "숏폼에서 눈에 들어온 건 마지막 포즈인데, 막상 찍어 보면 팔이 펴지기 전에 영상이 끝날 때가 있어요. 카운트를 나눠 어디서 멈출지 정해 보세요.": "Love the final pose, but your clip cuts off before your arm extends? Break the phrase into counts and choose where to hold.",
    "예시 테이크 비교하기": "Compare sample takes",
    "엔딩 포즈 연습 메모": "Ending pose notes",
    "같은 후렴을 찍을 때 써 볼 수 있는 예시예요.": "Try these cues when filming the same chorus twice.",
    "시선": "Eyes",
    "정면 카메라를 봐요.": "Look straight at the camera.",
    "스텝": "Step",
    "오른발을 옆으로 디뎌요.": "Step out with your right foot.",
    "손끝": "Fingertips",
    "팔을 어깨 높이로 펼쳐요.": "Extend your arms at shoulder height.",
    "엔딩": "Finish",
    "마지막 포즈를 유지해요.": "Hold your final pose.",
    "다섯 명이 V자로 선 대형 예시. 카메라에 가장 가까운 3번을 중심으로 양쪽에 두 명씩 섭니다.": "Five dancers in a V formation. Dancer 03 stands closest to the camera with two dancers on each side.",
    "다섯 명의 V자 대형": "Five-person V formation",
    "다섯 명의 스텝,": "Five dancers.",
    "하나의 착지.": "One landing.",
    "오늘 크루 연습에선 대형이 바뀌는 여덟 번째 박자를 찍어 봐요. 정면에서 찍은 첫 테이크와 다음 테이크를 번갈아 보며, 센터와 양옆의 발이 언제 바닥에 닿는지 비교해요.": "Film the eighth count as your crew changes formation. Compare two front-facing takes. When do the center dancer’s feet touch down? How about the dancers on either side?",
    "도전 · 미션": "Practice missions",
    "앱에서는 ‘마지막 착지 맞추기’처럼 목표를 정해 같은 구간에 도전하는 기능을 준비하고 있어요.": "In the upcoming app, you’ll be able to set a goal for one section, like landing the final beat together.",
    "크루 공개": "Share with your crew",
    "첫 연습 기록은 ‘나만 보기’로 시작해요. 공개 범위를 크루로 바꾸면 팀원과 기록을 나눌 수 있도록 준비 중이에요.": "Your first take will be private. We’re working on a crew setting so you can choose when to let teammates see it.",
    "이번엔 내 테이크로.": "Your turn to dance.",
    "앱은 정식 출시 준비 중이에요. 웹에서 가입 없이 비교해 보세요.": "The app is in development. Try comparing takes here without signing up.",
    "비교 체험 열기": "Open the demo",
    "크루에 QR 공유하기": "Share a QR with your crew",
    // Crew pass and sharing.
    "같은 후렴 여덟 박자를 연습할 친구에게 LoopTake 초대 문구나 체험 QR을 보내세요. 연습실에 붙일 인쇄용 QR도 받을 수 있어요.": "Invite a friend to rehearse eight counts with you. Send a LoopTake practice link or download a QR code for your studio.",
    "크루 연습 초대장 · LoopTake Crew Pass": "Crew practice invite · LoopTake Crew Pass",
    "LoopTake Crew Pass · 크루 연습 초대장": "LoopTake Crew Pass · Crew practice invite",
    "이번 후렴, 같이 맞춰볼래? 댄스 챌린지를 함께 준비하는 친구에게 연습 비교 체험을 보내세요.": "Rehearse the chorus together. Send a friend a link to the LoopTake practice demo and get ready for your next challenge.",
    "LoopTake 예시 비교로 연결되는 QR 코드": "QR code for the LoopTake practice demo",
    "이번 후렴,": "One chorus.",
    "같이 맞춰볼래?": "Dance with me?",
    "챌린지를 함께 찍을 친구에게 연습 초대장을 보내세요. 같은 여덟 박자를 두 번 찍고, 마지막 포즈가 어디서 달라졌는지 함께 찾아봐요.": "Invite a friend to film a challenge with you. Try the same eight counts twice and see how your final poses change.",
    "초대 문구 복사": "Copy invite",
    "이 기기에서 체험하기": "Try on this device",
    "초대 문구에는 예시 체험 링크만 담겨요. 내 영상은 전송되지 않아요.": "The invite shares a link to the demo. Your videos stay on your device.",
    "카메라로 스캔하면 예시 체험이 열리는 QR 코드": "Scan this QR code to open the sample practice demo.",
    "카메라로 비추면 비교 체험이 열려요.": "Scan to compare sample takes.",
    "연습실에 붙일 QR": "A QR for the studio",
    "단톡방에는 PNG를 보내고, 거울 옆에 붙일 포스터에는 선명하게 확대되는 SVG를 사용하세요.": "Send the PNG to your crew chat. Use the scalable SVG to print a poster for the studio mirror.",
    "메신저용 QR 저장": "Save for group chats",
    "인쇄용 QR 저장": "Save for print",
    "이 페이지 링크 복사": "Copy page link",
    "QR 이미지 공유": "Share QR image",
    "바로 연습하기": "Start rehearsing",
    "예시로 비교 방법을 익힌 뒤, 직접 찍어 둔 안무 영상 두 개로 시도해 보세요.": "Explore the sample takes, then try it with two dance videos of your own.",
    "이 사이트에서 예시 비교": "Try the demo on this site",
    "스튜디오에서 예시 비교": "Try the Studio demo",
    "스튜디오에서 내 영상 비교": "Compare my videos in Studio",
    // File picker, previews and playback messages. Never translate a user’s filename.
    "선택한 영상 없음": "No video selected",
    "내 영상 두 개로 비교하기": "Compare my own videos",
    "휴대폰이나 컴퓨터에 있는 같은 구간의 연습 영상을 골라 보세요. 한 개만 골라도 재생할 수 있어요.": "Choose two videos of the same section from your phone or computer. You can also watch just one.",
    "첫 기록": "First take",
    "다음 기록": "Next take",
    "영상 선택": "Choose video",
    "영상은 이 기기에서만 열려요. 서버로 전송하거나 사이트에 저장하지 않으며, 창을 접으면 선택이 비워져요.": "Your videos stay on this device. Nothing is uploaded or saved to this site. Closing this panel clears your selection.",
    "선택한 영상이 여기에 표시돼요.": "Your selected video will appear here.",
    "재생할 기록": "Choose a take to play",
    "첫 기록 보기": "Watch first take",
    "다음 기록 보기": "Watch next take",
    "영상을 선택한 뒤 재생 버튼을 눌러 주세요.": "Choose a video, then press play.",
    "어깨 높이": "Shoulder height",
    "비교할 연습 기록": "Choose a take to compare",
    "턴이 끝난 박자에 손목이 어깨 아래에 있어요.": "At the end of the turn, the wrist sits below the shoulder.",
    "같은 박자에 손목이 어깨 높이까지 올라왔어요.": "On the same beat, the wrist reaches shoulder height.",
    "선택한 연습 영상": "Selected practice video",
    "첫 기록 연습 영상": "First practice video",
    "다음 기록 연습 영상": "Next practice video",
    "첫 기록을 열었어요. 재생 버튼을 눌러 확인하세요.": "First take ready. Press play to watch.",
    "다음 기록을 열었어요. 재생 버튼을 눌러 확인하세요.": "Next take ready. Press play to watch.",
  };
  const errors = {
    "재생할 수 있는 영상 파일을 다시 골라 주세요.": "Choose a playable video file.",
    "파일을 다시 선택해 주세요.": "Choose the file again.",
    "화면이 있는 영상 파일을 골라 주세요.": "Choose a file with a video track.",
    "이 브라우저에서 재생할 수 있는 다른 영상을 골라 주세요.": "Choose another video that your browser can play.",
  };
  for (const [ko, en] of [["첫 기록", "first take"], ["다음 기록", "next take"]]) {
    for (const [reason, help] of Object.entries(errors)) {
      copy[ko + "을 열 수 없어요. " + reason] = "Couldn’t open the " + en + ". " + help;
    }
  }

  const stored = new WeakMap();
  const watched = ["alt", "aria-label", "aria-description", "title", "placeholder", "content"];
  const prefsKey = "looptake-language";
  let language = "ko";
  try { if (localStorage.getItem(prefsKey) === "en") language = "en"; } catch { /* Storage can be unavailable in private views. */ }

  function translated(raw) {
    const key = raw.trim().replace(/\s+/g, " ");
    if (!Object.hasOwn(copy, key)) return raw;
    return raw.slice(0, raw.length - raw.trimStart().length) + copy[key] + raw.slice(raw.trimEnd().length);
  }

  // Keep the exact Korean source, including whitespace, for a lossless round trip.
  function renderField(owner, field, raw, put) {
    let fields = stored.get(owner);
    const previous = fields?.get(field);
    const source = previous && raw === previous.shown ? previous.source : raw;
    const shown = language === "en" ? translated(source) : source;
    if (source === shown && !previous) return;
    if (!fields) { fields = new Map(); stored.set(owner, fields); }
    fields.set(field, { source, shown });
    if (raw !== shown) put(shown);
  }

  function renderNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const parent = node.parentElement;
      if (!parent || parent.closest("script,style,noscript,#lang-switch,[translate=no]")) return;
      // The file picker displays a private name supplied by the visitor.
      if (parent.hasAttribute("data-lc-name") && node.data !== "선택한 영상 없음" && node.data !== "No video selected") return;
      renderField(node, "text", node.data, value => { node.data = value; });
    } else if (node.nodeType === Node.ELEMENT_NODE && node !== button) {
      for (const attr of watched) {
        if (!node.hasAttribute(attr)) continue;
        if (attr === "content" && !node.matches("meta[name=description],meta[property='og:title'],meta[property='og:description'],meta[property='og:image:alt']")) continue;
        renderField(node, attr, node.getAttribute(attr), value => { node.setAttribute(attr, value); });
      }
    }
  }
  function renderTree(root) {
    renderNode(root);
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) renderNode(walker.currentNode);
  }
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === "childList") for (const added of record.addedNodes) renderTree(added);
      else renderNode(record.target);
    }
  });
  function apply() {
    observer.disconnect();
    document.documentElement.lang = language;
    button.textContent = language === "ko" ? "EN" : "KO";
    button.lang = language === "ko" ? "en" : "ko";
    button.setAttribute("aria-label", language === "ko" ? "Switch to English" : "한국어로 전환");
    button.hidden = false;
    document.querySelector('meta[property="og:locale"]')?.setAttribute("content", language === "ko" ? "ko_KR" : "en_US");
    renderTree(document.documentElement);
    // The demo announcement is assembled live from the currently displayed language.
    for (const status of document.querySelectorAll("[data-lt-announcement],[data-invite-status],[data-share-status]")) status.replaceChildren();
    observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: watched });
  }
  button.addEventListener("click", () => {
    language = language === "ko" ? "en" : "ko";
    try { localStorage.setItem(prefsKey, language); } catch { /* Still works on this page. */ }
    apply();
  });
  window.addEventListener("pageshow", () => {
    try {
      const restored = localStorage.getItem(prefsKey) === "en" ? "en" : "ko";
      if (language !== restored) { language = restored; apply(); }
    } catch { /* Keep the current selection. */ }
  });
  apply();
})();
