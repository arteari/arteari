/* 아르떼 아리 — 지난 데일리 룩 모음
   매일 아침 예약 작업이 맨 앞에 하루치를 더한다. (최신이 먼저)
   각 항목: { date: "YYYY.MM.DD", slug: "YYYY-MM-DD", title, body, alt,
             points: [{ name, note }], items: [{ name, brand, shop, price, url, note }] }
   이미지는 looks/look-<slug>.jpg (3:4), looks/insta-<slug>.jpg (4:5 인스타용) */
window.LOOKS = [
  {
    date: "2027.01.02",
    slug: "2027-01-02",
    title: "쇼트 무스탕, 플리츠 미디 스커트",
    alt: "에스프레소 브라운 쇼트 무스탕에 차콜 터틀넥과 따뜻한 토프 플리츠 미디 스커트, 다크 브라운 롱부츠와 탠 새들 크로스백을 매치한 르아",
    body: "롱코트 대신 짧은 기장의 에스프레소 브라운 시어링 무스탕으로 실루엣을 바꾼 주말 룩입니다. 울 플리츠 미디 스커트와 다크 브라운 롱부츠로 따뜻함과 비율을 함께 챙겼습니다.",
    points: [
      { name: "크롭 무스탕 × 하이웨이스트 플리츠", note: "허리선에서 딱 떨어지는 짧은 무스탕에 A라인 플리츠 미디 스커트를 매치하면 하체가 훨씬 길고 경쾌해 보입니다." },
      { name: "에스프레소·토프·탠 브라운 레이어링", note: "같은 브라운 계열을 진한 에스프레소, 부드러운 토프, 따뜻한 탠으로 겹쳐 입으면 한 가지 색이어도 입체감이 살아납니다." },
      { name: "스커트 아래로 이어지는 롱부츠", note: "치마 밑단과 부츠 사이가 끊기지 않게 다크 브라운 롱부츠를 신으면 한겨울 보온성은 물론 시크한 마무리까지 한 번에 잡힙니다." }
    ],
    items: [
      { name: "크롭 브라운 시어링 무스탕", brand: "솔티페블", shop: "29CM", price: "203,380원", url: "https://www.29cm.co.kr/products/4267267", note: "CROPPED SHEARLING MUSTANG JACKET [BROWN] · 배색 시어링 안감 (정가 398,000원)" },
      { name: "울 플리츠 A라인 미디 스커트", brand: "앳코너", shop: "29CM", price: "89,250원", url: "https://www.29cm.co.kr/products/4282067", note: "울 플리츠 A라인 미디 스커트 브라운 (정가 140,000원)" },
      { name: "다크 브라운 가죽 롱부츠", brand: "무드나잇", shop: "29CM", price: "164,470원", url: "https://www.29cm.co.kr/products/1612002", note: "BETTY-L Long Boots 다크브라운 · 천연 송아지가죽 (정가 255,000원)" },
      { name: "다크 브라운 새들 크로스백", brand: "오브히", shop: "29CM", price: "105,850원", url: "https://www.29cm.co.kr/products/2448525", note: "미뇽 새들백 Mignon Saddle Bag_Dark Brown (정가 145,000원)" }
    ]
  },
  {
    date: "2027.01.01",
    slug: "2027-01-01",
    title: "아이보리 모노크롬, 블랙 포인트",
    alt: "아이보리 롱코트와 와이드 슬랙스에 블랙 레더 토트백과 첼시 부츠를 매치한 르아",
    body: "머리부터 발끝까지 차분한 아이보리로 맞춘 롱코트·와이드 슬랙스 차림에, 블랙 레더 토트백과 앵클부츠로 선명하게 힘을 준 겨울 모노크롬 룩입니다.",
    points: [
      { name: "위아래 한 색으로 통일", note: "코트와 이너 니트, 바지를 비슷한 아이보리 톤으로 맞추면 세로선이 끊기지 않아 새해 첫날다운 맑은 인상을 줍니다." },
      { name: "넉넉한 원 턱 와이드 핏", note: "허리에 주름이 잡힌 여유로운 울 슬랙스는 걸을 때 자연스럽게 떨어져 단정하면서도 여유롭습니다." },
      { name: "소품과 신발만 블랙으로", note: "밝은 모노크롬에 가방과 부츠 두 가지만 매끈한 블랙 가죽으로 맞추면 전체가 또렷하게 정리됩니다." }
    ],
    items: [
      { name: "아이보리 롱코트", brand: "뉴욕웍스", shop: "무신사", price: "249,000원", url: "https://www.musinsa.com/products/5721889", note: "[WOOL100] 클래식 하이넥 오버핏 울 롱 코트_IVORY" },
      { name: "아이보리 와이드 슬랙스", brand: "몽돌", shop: "무신사", price: "55,440원", url: "https://www.musinsa.com/products/4459428", note: "윈터ver) 원 턱 와이드 슬랙스 아이보리 (정가 88,000원, 쿠폰적용가)" },
      { name: "블랙 레더 토트백", brand: "매드고트", shop: "29CM", price: "204,000원", url: "https://www.29cm.co.kr/products/4271726", note: "카바스 레더 숄더 토트백_블랙 · 소가죽 100% (정가 219,000원)" },
      { name: "블랙 첼시부츠", brand: "슈피트", shop: "무신사", price: "94,620원", url: "https://www.musinsa.com/products/4479608", note: "소가죽 첼시부츠 COW SKIN 블랙 앵클 부츠 (정가 99,600원)" }
    ]
  },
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
