/* The HTML is always usable in Korean without JavaScript. Keys mirror the copy
   in each page. All translations stay on-device, including live status updates. */
(() => {
  "use strict";
  const button = document.getElementById("lang-switch");
  if (!button) return;

  const copy = {
    "예시로 비교하기": "Compare sample takes",
    "내 영상 두 개 비교하기": "Compare my own videos",
    "가입 없이 체험할 수 있어요. 이 체험에서 고른 영상은 서버에 보내지 않아요.": "No sign-up. Videos you choose in this demo are never sent to a server.",
    // Navigation and shared interface.
    "본문으로 건너뛰기": "Skip to content",
    "LoopTake 홈": "LoopTake home",
    "주 메뉴": "Main menu",
    "연습 세션": "Sessions",
    "연습 가이드": "Practice guide",
    "공유하기": "Share",
    "비교 체험": "Try demo",
    "브랜드 홈": "Home",
    "맨 위로 ↑": "Back to top ↑",
    "출시 안내": "Launch info",
    "QR · 체험 링크": "QR & links",
    "같은 두 마디,": "Same two bars.",
    "달라진 코드 전환.": "A different chord change.",
    // Home, sessions and sample comparison.
    "K-POP 후렴부터 크루 안무까지, 같은 구간을 두 번 찍고 LoopTake에서 비교해 보세요. 가입 없이 예시 사진이나 내 연습 영상으로 시작할 수 있어요.": "Film the same section of a K-pop chorus or crew routine twice and compare your takes on LoopTake. Try the sample photos or your own practice videos without signing up.",
    "후렴의 손끝, 둘이 맞추는 엔딩, 크루의 대형 전환. 오늘 연습할 동작을 고르고 두 장면을 비교해 보세요.": "Check your fingertips in the chorus, time a final pose with a friend or rehearse a formation change. Pick a move and compare two takes.",
    "서울 연습실에서 안무의 한 박을 맞추는 댄서들": "Dancers hitting the same beat in a Seoul rehearsal studio",
    "LoopTake 루프테이크 — K-POP 댄스 연습 스튜디오": "LoopTake — K-pop Dance Practice Studio",
    "흑백 연습실에서 팔을 들어 안무의 한 박을 잡은 댄서와 뒤에서 합을 맞추는 크루": "Black-and-white studio scene with a dancer hitting a raised-arm pose and the crew rehearsing behind them.",
    "좋아하는 후렴을 내 춤으로.": "Make the chorus your own.",
    "같은 여덟 박을 두 번 찍어 나란히 보세요.": "Film the same eight counts twice and watch the takes side by side.",
    "손끝이 멈춘 높이도, 발이 닿는 순간도 보여요.": "Watch how high your hands reach and when your feet touch down.",
    "안무 비교 체험": "Compare dance takes",
    "체험 링크 공유": "Share the demo",
    "캠페인 장면 전환": "Campaign scenes",
    "노을이 지는 옥상에서 휴대폰 카메라를 향해 후렴을 추는 두 친구": "Two friends dance the chorus for a phone camera on a rooftop at sunset.",
    "둘이 추는 후렴은 엔딩까지 함께.": "One chorus. Finish together.",
    "카메라 한 대에 두 사람을 담아 보세요.": "Get both of you in the frame.",
    "마지막 포즈를 같은 박에 잡았는지 확인해요.": "Do you hit the final pose on the same beat?",
    "다리 아래 콘크리트 바닥에서 한 방향으로 몸을 트는 스트릿 댄스 크루": "A street dance crew turns in unison on the concrete under a bridge.",
    "자리는 바뀌어도 박자는 함께.": "Switch places. Keep the beat.",
    "한 줄에서 V자로 바뀌는 순간을 다시 보세요.": "Replay the change from a line to a V.",
    "가운데와 양 끝의 발이 같은 박에 닿나요?": "Do the dancers in the center and at either end land on the same count?",
    "이전 장면": "Previous scene",
    "다음 장면": "Next scene",
    "오늘은 누구와 어떤 동작을 연습하나요?": "Who are you dancing with today? Pick a move to work on.",
    "휴대폰 앞에서 후렴 안무를 연습하는 댄서": "A dancer practices the chorus in front of a phone.",
    "후렴 8카운트": "Eight-count chorus",
    "팔을 옆으로 뻗는 박자에 손목이 어깨 높이까지 오는지 봐요.": "As you reach to the side, check whether your wrist is level with your shoulder.",
    "노을 진 옥상에서 두 댄서가 휴대폰 앞에 나란히 서서 무릎을 굽히고 같은 쪽으로 팔을 뻗는 모습": "Two dancers bend their knees and reach to the same side in front of a phone on a rooftop at sunset.",
    "둘이 찍는 챌린지": "Duo challenge",
    "여덟에 딱 멈추는 엔딩 포즈를 친구와 맞춰요.": "Hit the ending pose with a friend. Freeze together on eight.",
    "다리 아래에서 몸을 틀며 동작을 맞추는 다섯 명의 스트릿 댄서": "Five street dancers turn in sync under a bridge.",
    "크루 대형 전환": "Formation change",
    "V자 대형을 만들 때 가운데와 양 끝의 발이 같은 박에 닿는지 봐요.": "As you form a V, check whether the center dancer and the dancers at either end land on the same count.",
    "손은 눈가에,": "Hands by the eyes.",
    "팔꿈치는 어디에?": "Watch the elbows.",
    "두 사진에서 댄서의 손은 눈가에 있어요. 팔꿈치가 손보다 아래에 있을 때와 손 높이까지 올라왔을 때, 팔의 모양이 어떻게 달라지나요?": "In both photos, the dancer’s hands frame their eyes. How does the shape of the arms change as the elbows rise to meet the hands?",
    "두 번의 연주를 파형으로 나타냈어요. C에서 G로 넘어갈 때 소리가 비는 구간을 비교해 보세요.": "These waveforms show two runs of the same passage. Compare the gap in sound as the chords change from C to G.",
    "어떤 연습을 비교할까요?": "Choose a practice example",
    "기타": "Guitar",
    "팔꿈치 높이를 비교할 수 있도록 AI로 재구성한 연습 장면이에요.": "These AI-generated rehearsal images show the difference in elbow height.",
    "참고 영상": "Reference video",
    "소리 없이 파형으로 비교하는 예시예요.": "A visual comparison with no audio.",
    "내 연습 영상 비교하기": "Compare my practice videos",
    "팔꿈치를 들어 올리는 동작": "Lifting the elbows",
    "노란 반팔 티셔츠를 입은 댄서가 양손의 손끝을 눈가에 대고 팔꿈치를 아래로 향한 모습": "A dancer in a yellow T-shirt touches both temples with their fingertips, elbows pointing down.",
    "같은 댄서가 양손을 눈가에 둔 채 팔꿈치를 손 높이까지 들어 올린 모습": "The same dancer holds both hands by their eyes and lifts their elbows to hand height.",
    "이전 동작": "Earlier",
    "지금 동작": "Later",
    "비교할 장면 선택": "Choose a view",
    "나란히 보기": "Side by side",
    "첫 연주": "First take",
    "다음 연주": "Next take",
    "양손은 비슷한 위치에 있지만, 오른쪽 사진에서는 팔꿈치가 높아졌어요.": "The hands stay by the eyes. In the second photo, the elbows are higher.",
    "팔꿈치가 손보다 낮아 양팔이 아래로 꺾여 있어요.": "The elbows sit below the hands and point down.",
    "팔꿈치가 양옆으로 올라와 손과 비슷한 높이에 있어요.": "The elbows lift out to the sides, almost level with the hands.",
    "C에서 G로 넘어가는 두 마디": "Two bars from C to G",
    "코드가 바뀌는 순간": "Chord change",
    "C에서 G로 바꿀 때 소리가 잠깐 비어요.": "There’s a short gap in the sound between C and G.",
    "두 코드 사이에 소리가 비는 구간이 짧아졌어요.": "The gap between the chords is shorter this time.",
    "왼쪽 첫 연주보다 오른쪽 다음 연주에서 C와 G 사이의 빈 구간이 짧아요.": "The gap between C and G is shorter in the next take on the right.",
    "QR 코드 저장 · 체험 링크 공유": "Save the QR or share the demo",
    "무대에서 본 스텝,": "Saw a step you liked?",
    "내 발로도 한 번": "Try it yourself.",
    "댄스 경연을 보다가 나도 모르게 발끝으로 박자를 맞춘 적 있나요? 눈에 들어온 스텝 하나를 골라 음악에 맞춰 네 박만 따라 춰 보세요. 같은 구간을 두 번 찍어 번갈아 보면 내 발이 어느 박에 닿는지 보여요.": "Ever caught yourself tapping your foot while watching a dance competition on TV? Pick a step that caught your eye and try it for four counts with the music. Film those counts twice and play back each take to see which beat your foot lands on.",
    "시작하기 전에": "Before you start",
    "LoopTake 앱은 출시를 준비하고 있어요.": "The LoopTake app is still in development.",
    "웹에서는 지금도 예시를 보거나 내 영상 두 개를 비교할 수 있어요.": "On the web, you can try the demo or compare two videos of your own.",
    "비교 체험하기": "Try the demo",
    "앱에서 지난 연습을 어떻게 이어가나요?": "How will I pick up where I left off?",
    "출시 예정인 앱에서는 ‘내 성장’에서 지난 연습을 이어갈 수 있어요. 같은 구간을 한 번 더 찍으면 두 영상을 번갈아 보고, 빠른 동작은 절반 속도로 살펴볼 수 있어요.": "In the upcoming app, you’ll be able to pick up a past session from your progress page. Film the same section again to switch between both takes and review fast moves at half speed.",
    "내 영상도 친구에게 공유되나요?": "Will my friend see my videos if I share the link?",
    "내가 고른 영상은 이 기기에서만 재생돼요. 친구에게 링크나 QR을 보내면 친구는 예시 화면을 보게 돼요. 내 영상은 함께 전송되지 않아요.": "Your videos play only on this device. When you send a link or QR code, your friend sees the demo. Your clips stay with you.",
    "지금 앱을 설치할 수 있나요?": "Can I install the app yet?",
    "앱은 아직 설치할 수 없어요. 그동안 이 사이트에서 안무 예시를 보거나, 휴대폰에 있는 연습 영상 두 개를 열어 비교해 보세요.": "The app isn’t available to install yet. For now, try the dance demo here or open two practice videos from your phone to compare them.",
    // Practice guide.
    "앱에서 준비 중인 기능": "Coming to the app",
    "K-POP 후렴 여덟 박자를 두 번 찍어 보세요. 혼자서는 손목 높이를, 친구와는 엔딩 포즈를, 크루와는 발을 딛는 박자를 맞춰 봐요.": "Film eight counts of a K-pop chorus twice. Check your wrist height, match a final pose with a friend, or land a step in time with your crew.",
    "후렴 여덟 박자, 내 춤으로 · LoopTake 연습 가이드": "Make the chorus yours · LoopTake Practice Guide",
    "포인트 안무부터 크루 퍼포먼스까지, 같은 구간을 두 번 찍어 내 춤을 살펴보세요.": "Film the same section twice and see your dance in detail, from a signature move to a crew formation.",
    "후렴 여덟 박자,": "Eight counts.",
    "내 춤으로": "Make them yours",
    "후렴에서 자꾸 돌려 보는 그 손동작. 이번엔 직접 두 번 춰서 찍어 보세요. 팔을 뻗는 순간, 두 영상에서 손끝의 높이가 같은가요?": "That hand move you keep rewinding in the chorus? Try it twice on camera. When you reach out, do your fingertips stop at the same height both times?",
    "혼자 연습하는 법": "Start with solo practice",
    "청회색 반팔 상의와 검은 연습복 바지를 입은 댄서가 한쪽 무릎을 굽히고 옆으로 팔을 뻗는 모습": "A dancer in a fitted slate-blue T-shirt and black dance pants bends one knee and reaches to the side.",
    "연습 가이드 목차": "On this page",
    "포인트 안무": "Signature move",
    "챌린지 촬영": "Film a challenge",
    "크루 연습": "Crew rehearsal",
    "팔을 뻗는 순간,": "As you reach,",
    "손목을 봐요.": "watch your wrist.",
    "후렴 첫 여덟 박자부터 시작해요.": "Start with the first eight counts of the chorus.",
    "오늘은 팔 한쪽만 따라가 볼게요.": "This time, follow just one arm.",
    "여덟 박자 찍기": "Film eight counts",
    "휴대폰을 정면에 세워요. 양팔을 벌려 손끝과 발끝이 화면에 들어오는지 확인하고, 후렴을 한 번 춰요.": "Set your phone in front of you. Stretch your arms out to check that your hands and feet are in the frame, then dance the chorus once.",
    "손목 높이 확인하기": "Check your wrist height",
    "팔을 옆으로 뻗은 순간에 영상을 멈춰요. 손목이 어깨와 나란한가요? 조금 아래에 있나요?": "Pause when your arm reaches out to the side. Is your wrist level with your shoulder or a little lower?",
    "같은 박자에서 비교하기": "Compare the same count",
    "휴대폰은 그대로 두고 손목을 어깨 높이까지 올려 다시 춰요. ‘나란히 보기’로 두 영상을 열고 팔을 뻗은 순간의 손목 높이를 비교해요.": "Keep your phone in place and dance again, lifting your wrist to shoulder height. Open both clips side by side and compare your wrist height when your arm reaches out.",
    "내 영상 두 개로 비교해 보기": "Compare my own takes",
    "둘이 추고,": "Dance as a pair.",
    "여덟에 딱 멈춰요.": "Freeze on eight.",
    "친구와 나란히 서서 한 사람이 박자를 세요. 둘 다 여덟에 멈추기로 했다면, 찍은 영상에서 두 사람의 팔이 동시에 멈췄는지 봐요.": "Stand side by side and have one of you count aloud. Agree to freeze on eight, then check the clip. Do your arms stop at the same time?",
    "둘이 찍은 영상 열기": "Open our dance video",
    "둘이 맞춰 볼 여덟 박자": "Eight counts for two",
    "찍기 전에 이 순서로 한 번 맞춰 보세요.": "Try this sequence together before you film.",
    "시선": "Eyes",
    "나란히 서서 렌즈를 봐요.": "Stand side by side and look into the lens.",
    "스텝": "Step",
    "오른발을 오른쪽으로 한 걸음 디뎌요.": "Step to the right with your right foot.",
    "손끝": "Fingertips",
    "두 팔을 어깨 높이로 펼쳐요.": "Open both arms at shoulder height.",
    "엔딩": "Finish",
    "일곱에 팔을 접고 여덟에 멈춰요.": "Bend your arms on seven and freeze on eight.",
    "다섯 명이 V자로 선 대형 예시. 카메라에 가장 가까운 3번을 중심으로 양쪽에 두 명씩 섭니다.": "Five dancers in a V formation. Dancer 03 stands closest to the camera with two dancers on each side.",
    "다섯 명의 V자 대형": "Five-person V formation",
    "마지막 한 걸음을": "One last step.",
    "같은 박자에.": "Land it together.",
    "다섯 명이 한 줄로 섰다가 여덟에 V자를 만들어요. 정면에서 두 번 찍고 신발을 보세요. 가운데와 양 끝에 선 사람의 발이 같은 박자에 닿나요?": "Start in a line of five and form a V on eight. Film it twice from the front, then watch the feet. Do the dancers in the center and at either end land on the same count?",
    "도전 · 미션": "Practice missions",
    "앱에서는 ‘여덟에 다 같이 발 딛기’처럼 크루의 연습 목표를 정할 수 있도록 준비하고 있어요.": "We’re working on crew practice goals for the app, like landing a step together on eight.",
    "크루 공개": "Share with your crew",
    "연습 기록은 비공개로 시작하고, 원하는 기록만 팀원에게 보여줄 수 있도록 준비하고 있어요.": "In the planned app, takes will start private. You’ll be able to choose which ones your crew can see.",
    "이번엔 내가 춘 영상으로.": "Now try your own clips.",
    "내 기기에서 연습 영상 두 개를 골라 나란히 보세요. 각 기록을 하나씩 볼 수도 있어요. 가입할 필요 없이 이 브라우저에서만 재생돼요.": "Pick two practice videos from your device to see them side by side. You can also view each take on its own. They play only in this browser, with no account needed.",
    "내 영상 두 개 열기": "Open my two clips",
    "친구에게 보낼 체험 QR 받기": "Get a demo QR code for a friend",
    // Crew pass and sharing.
    "아래 메시지를 같이 춤출 친구에게 보내세요. 링크를 열면 같은 댄서의 사진 두 장이 나란히 보여요. 팔꿈치 높이를 비교하거나 한 장씩 살펴보세요.": "Send this message to your dance partner. The link opens two photos of the same dancer side by side. Compare their elbow height, or look at one photo at a time.",
    "친구에게 보낼 문구": "Your message",
    "다음 연습 때 후렴 같이 찍을래? 두 번 찍어서 마지막 박에 둘 다 딱 멈췄는지 같이 보자!": "Want to film the chorus together at our next practice? Let’s do two takes and see if we both hit that last beat!",
    "문구와 체험 링크 복사": "Copy message and demo link",
    "예시 먼저 보기": "Preview the demo",
    "내 연습 영상은 함께 전송되지 않아요.": "Your practice videos stay on your device.",
    "QR 파일을 받을 페이지 주소 복사": "Copy the QR download page link",
    "같은 후렴 여덟 박자를 연습할 친구에게 LoopTake 초대 문구나 체험 QR을 보내세요. 연습실에 붙일 인쇄용 QR도 받을 수 있어요.": "Invite a friend to rehearse eight counts with you. Send a LoopTake practice link or download a QR code for your studio.",
    "크루 연습 초대장 · LoopTake Crew Pass": "Crew practice invite · LoopTake Crew Pass",
    "LoopTake Crew Pass · 크루 연습 초대장": "LoopTake Crew Pass · Crew practice invite",
    "이번 후렴, 같이 맞춰볼래? 댄스 챌린지를 함께 준비하는 친구에게 연습 비교 체험을 보내세요.": "Rehearse the chorus together. Send a friend a link to the LoopTake practice demo and get ready for your next challenge.",
    "LoopTake 예시 비교로 연결되는 QR 코드": "QR code for the LoopTake practice demo",
    "이번 후렴,": "One chorus.",
    "같이 맞춰볼래?": "Dance with me?",
    "카메라로 스캔하면 예시 체험이 열리는 QR 코드": "Scan this QR code to open the sample practice demo.",
    "카메라로 비추면 비교 체험이 열려요.": "Scan to compare sample takes.",
    "연습실에 붙일 QR": "A QR for the studio",
    "단톡방에는 PNG를 보내고, 거울 옆에 붙일 포스터에는 선명하게 확대되는 SVG를 사용하세요.": "Send the PNG to your crew chat. Use the scalable SVG to print a poster for the studio mirror.",
    "메신저용 QR 저장": "Save for group chats",
    "인쇄용 QR 저장": "Save for print",
    "QR 이미지 공유": "Share QR image",
    "바로 연습하기": "Start rehearsing",
    "예시로 비교 방법을 익힌 뒤, 직접 찍어 둔 안무 영상 두 개로 시도해 보세요.": "Explore the sample takes, then try it with two dance videos of your own.",
    "이 사이트에서 예시 비교": "Try the demo on this site",
    "스튜디오에서 예시 비교": "Try the Studio demo",
    "이 사이트에서 내 영상 비교": "Compare my videos on this site",
    // File picker, previews and playback messages. Never translate a user’s filename.
    "선택한 영상 없음": "No video selected",
    "내 영상 두 개로 비교하기": "Compare my own videos",
    "내 영상을 비교하려면 자바스크립트와 동영상 재생을 지원하는 브라우저에서 열어 주세요.": "To compare your own videos, open this page in a browser with JavaScript and video playback enabled.",
    "사진 예시 보기": "View the sample photos",
    "영상 하나를 고르면 그 기록을 볼 수 있고, 두 개를 고르면 나란히 열려요. 두 영상의 재생 시간이 함께 움직이니 같은 박에서 시작하는 영상을 골라 주세요.": "Choose one take to watch it on its own, or two to see them side by side. Playback lines up by elapsed time, so pick clips that start on the same count.",
    "첫 기록": "First take",
    "다음 기록": "Next take",
    "영상 선택": "Choose video",
    "영상은 이 기기에서만 재생돼요. 서버에 전송하거나 저장하지 않아요. 이 영역을 접으면 선택한 영상이 목록에서 지워져요.": "Your videos play only on this device. Nothing is uploaded or saved on a server. Close this panel to clear the selected videos.",
    "선택한 영상이 여기에 표시돼요.": "Your selected video will appear here.",
    "재생할 기록": "Choose a take to play",
    "첫 기록 보기": "Watch first take",
    "다음 기록 보기": "Watch next take",
    "영상을 선택한 뒤 재생 버튼을 눌러 주세요.": "Choose a video, then press play.",
    "어깨 높이": "Shoulder height",
    "선택한 연습 영상": "Selected practice video",
    "첫 기록 연습 영상": "First practice video",
    "다음 기록 연습 영상": "Next practice video",
    "함께 재생": "Play both",
    "함께 일시정지": "Pause both",
    "두 영상 재생 위치": "Playback position for both videos",
    "두 영상을 나란히 열었어요. 짧은 영상이 끝날 때까지 함께 재생하며, 소리는 첫 기록에서 나와요.": "Both takes are ready. They play together until the shorter clip ends. Audio comes from the first take.",
    "함께 재생할 수 없어요. 각 기록 보기에서 재생해 보세요.": "Couldn’t play the videos together. Open each take to play it on its own.",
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
      if (parent.hasAttribute("data-lc-name")) {
        const picker = document.querySelector('[data-lc-file="' + parent.dataset.lcName + '"]');
        if (picker?.files?.length) return;
      }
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
