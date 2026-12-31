/* 아르떼 아리 — 지난 데일리 룩 모음
   매일 아침 예약 작업이 맨 앞에 하루치를 더한다. (최신이 먼저)
   각 항목: { date: "YYYY.MM.DD", slug: "YYYY-MM-DD", title, body, alt,
             points: [{ name, note }], items: [{ name, brand, shop, price, url, note }] }
   이미지는 looks/look-<slug>.jpg (3:4), looks/insta-<slug>.jpg (4:5 인스타용) */
window.LOOKS = [
  {
    date: "2026.12.31",
    slug: "2026-12-31",
    title: "빨간 니트에 화이트 부츠컷 진",
    alt: "빨간 니트에 화이트 부츠컷 진, 카멜 코트를 어깨에 건 르아",
    body: "쨍한 빨간 크루넥 니트를 화이트 부츠컷 진에 넣어 입고, 카멜 롱코트는 어깨에 건 겨울 스트리트 룩입니다.",
    points: [
      { name: "빨간 니트 × 화이트 부츠컷 진", note: "색을 하나만 세게 쓰는 날의 공식. 바지는 허벅지까지는 붙고 무릎 아래로 살짝 퍼지는 부츠컷으로 긴 코트와도 균형이 맞습니다." },
      { name: "코트는 어깨에", note: "코트를 입지 않고 어깨에 걸치면 세로 실루엣이 길어집니다." },
      { name: "브라운 스웨이드 부츠", note: "발끝을 브라운 스웨이드로 마무리해 밝은 색을 차분하게 잡아 주었습니다." }
    ],
    items: [
      { name: "빨간 니트", brand: "무신사 스탠다드 우먼", shop: "무신사", price: "36,890원", url: "https://www.musinsa.com/products/4139730", note: "우먼즈 부클 릴렉스드 크루 넥 니트 [레드]" },
      { name: "화이트 진", brand: "무신사 스탠다드 우먼", shop: "무신사", price: "32,390원", url: "https://www.musinsa.com/products/2124428", note: "우먼즈 스트레이트 데님 팬츠 [화이트] · 부츠컷 핏 상품은 아니고 가장 비슷한 대안" },
      { name: "카멜 코트", brand: "몽돌", shop: "무신사", price: "303,300원", url: "https://www.musinsa.com/products/2816576", note: "핸드메이드 울 세미오버핏 싱글 롱코트 카멜베이지" },
      { name: "브라운 부츠", brand: "사뿐", shop: "29CM", price: "45,150원", url: "https://www.29cm.co.kr/products/2206009", note: "메이티 스퀘어 앵클부츠 (4cm) 브라운 스웨이드" }
    ]
  },
  {
    date: "2026.12.30",
    slug: "2026-12-30",
    link: "issues/01/",
    linkLabel: "창간호 전체 보기",
    title: "퍼넬넥 트렌치 · 카멜 & 아이보리",
    alt: "카멜 퍼넬넥 트렌치를 입은 르아, 창간호 표지",
    body: "창간호 표지. 목까지 깃을 세워 입는 퍼넬넥 아우터와 허리를 여민 맥시 트렌치, 한결 가벼워진 체크 패턴을 카멜과 아이보리 톤으로 맞췄습니다.",
    points: [],
    items: []
  },
];
