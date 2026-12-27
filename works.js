/* ───────── 작품 목록: 여기만 고치면 됩니다 ─────────
   yt    유튜브 영상 ID          tt    틱톡 영상 ID
   file  videos 폴더의 mp4       lock  true 면 재생 없이 장면만 공개
   ratio 장면 비율이 16:9 가 아닐 때 (예: "1280 / 610")
   key   stills 폴더 이름 (yt/tt/file 이면 자동)
   장면 이미지는 stills/<key>/s(작은 것), l(큰 것) 폴더, 시간은 stills.js 에 있습니다. */
const ALL = "편집, 2D, DI, 사운드";
const CATS = [
  { key: "commercial", name: "광고", works: [
    { yt: "SzChtK8TDD8", title: "아윤채 브랜드 필름", client: "아윤채", type: "브랜드 필름", role: ALL },
    { file: "ayunche0628", title: "아윤채 리밸런싱", client: "아윤채", type: "제품 광고" },
    { yt: "rOdqGPjE-yw", title: "아윤채 프로 아트 바이브 NEW COVER LINE", client: "아윤채", type: "룩북", role: ALL },
    { yt: "7NeQxCyTMYg", title: "아윤채 프로 아트 바이브", client: "아윤채", type: "룩북", role: ALL },
    { yt: "K7JToPRCscM", title: "오프라 글래스빔 샴페인허쉬", client: "오프라", type: "제품 광고", role: ALL, note: "자막은 클라이언트 측 삽입" },
    { yt: "SSZ1Te_lJfA", title: "오프라 NIGHT MOOD with CLOUD 9", client: "오프라", type: "제품 광고", role: ALL, note: "자막은 클라이언트 측 삽입" },
    { file: "ssg", title: "SSG 새벽배송 알비백", client: "SSG.COM", type: "광고" },
    { file: "browndust-benefit", title: "브라운더스트 × 황제성, 미친혜택 편", client: "브라운더스트", type: "게임 광고" },
    { file: "browndust-reality", title: "브라운더스트 × 황제성, 현타 편", client: "브라운더스트", type: "게임 광고" },
    { file: "befe-tactics", title: "베페 베이비페어, 육아병법", client: "베페", type: "행사 광고" },
    { file: "befe-win", title: "베페 베이비페어, 필사즉생 필승육아", client: "베페", type: "행사 광고" },
    { file: "befe-lullaby", title: "베페 베이비페어, 싱크대 물소리는 자장가", client: "베페", type: "행사 광고" },
    { file: "shushu-film", title: "슈슈앤쎄씨 브랜드 필름", client: "슈슈앤쎄씨", type: "브랜드 필름" },
  ] },
  { key: "corporate", name: "기업 홍보", short: "기업", works: [
    { file: "posco-colleague", title: "POSCO IMP, 동료 편", client: "POSCO", type: "캠페인", note: "대표라서 어려웠던 순간" },
    { file: "posco-childcare", title: "POSCO IMP, 보육 편", client: "POSCO", type: "캠페인", note: "사업화가 어려웠던 순간" },
    { file: "posco-invest", title: "POSCO IMP, 투자 편", client: "POSCO", type: "캠페인", note: "자금이 부족했던 순간" },
    { file: "copyright", title: "중소기업 저작권 서비스", client: "한국저작권위원회", type: "공공 홍보" },
    { yt: "-GTDBRQ0NRE", title: "CnC인터내셔널 기업 홍보", client: "CnC인터내셔널", type: "기업 홍보", role: ALL },
    { yt: "DtHIuC2SECs", title: "TYM 트랙터 K75E", client: "TYM", type: "제품 소개", role: ALL },
    { yt: "CiGAVhVSCAo", title: "TYM 플래그십 트랙터 T130", client: "TYM", type: "제품 소개", role: ALL },
  ] },
  { key: "fashion", name: "행사와 패션", short: "행사", works: [
    { key: "kcon-jp", lock: true, title: "KCON JAPAN 리캡", client: "KCON", type: "행사 리캡", note: "2025, 2026년 재팬과 LA를 모두 진행했고, 데일리, 먼슬리, 이얼리 리캡을 제작했습니다." },
    { key: "kcon-la", lock: true, title: "KCON LA 리캡", client: "KCON", type: "행사 리캡", note: "2025, 2026년 재팬과 LA를 모두 진행했고, 데일리, 먼슬리, 이얼리 리캡을 제작했습니다." },
    { yt: "gGfBNpVSTDI", title: "디어달리아 23SS 유럽 패션위크", client: "디어달리아", type: "패션 필름", role: ALL },
    { yt: "BLo-YtyiQT0", title: "NIKE × ABC GS", client: "NIKE", type: "행사 스케치", role: ALL },
    { yt: "94owuB6RfWE", title: "시슬리 런칭 메이킹", client: "시슬리", type: "메이킹", role: ALL },
    { yt: "QbmpclW6Y7U", ratio: "1280 / 612", title: "에뛰드하우스 커먼그라운드", client: "에뛰드", type: "행사 스케치", role: ALL },
    { file: "shushu-birthday", title: "슈슈앤쎄씨 7주년 생일 파티", client: "슈슈앤쎄씨", type: "행사 스케치" },
  ] },
  { key: "making", name: "메이킹", works: [
    { yt: "Aq9nNNGZMDA", title: "에스파 편 비하인드", client: "롯데면세점", type: "LDF 오리지널 시리즈", role: "촬영, " + ALL },
    { yt: "kz80mnc9Yk0", title: "스트레이 키즈 편 비하인드", client: "롯데면세점", type: "LDF 오리지널 시리즈", role: "촬영, " + ALL },
    { yt: "jD2AqewY1Lw", title: "트와이스 편 비하인드", client: "롯데면세점", type: "LDF 오리지널 시리즈", role: "촬영, " + ALL },
    { yt: "NSFEt5ToU4M", title: "이준호 편 비하인드", client: "롯데면세점", type: "LDF 오리지널 시리즈", role: "촬영, " + ALL },
  ] },
  { key: "shortform", name: "숏폼", works: [
    { tt: "7268260324149693697", v: true, title: "LG전자 오븐, 레인보우 케이크", client: "LG전자", type: "틱톡", role: "기획, 연출, " + ALL, note: "조회수 1,060만" },
    { tt: "7268258182659722498", v: true, title: "LG전자 오븐, 컴포트 푸드", client: "LG전자", type: "틱톡", role: "기획, 연출, " + ALL, note: "조회수 380만" },
    { yt: "TOUbi-V1uI0", q: true, title: "스트로베리 파라다이스", client: "뚜레쥬르", type: "매장 POP", role: "기획, 연출, " + ALL },
    { yt: "bkFDHK81Q2M", q: true, title: "요거트 패스트리", client: "뚜레쥬르", type: "매장 POP", role: "기획, 연출, " + ALL },
    { yt: "LWBHhgvi49M", q: true, title: "쁘띠 프로마쥬", client: "뚜레쥬르", type: "매장 POP", role: "기획, 연출, " + ALL },
    { yt: "7aAnTv7407Q", q: true, title: "커피", client: "뚜레쥬르", type: "매장 POP", role: "기획, 연출, " + ALL },
  ] },
  { key: "youtube", name: "유튜브", works: [
    { yt: "NQCvLqPzuO8", title: "오! 혜리데이 티저 1", client: "혜리", type: "티저", role: ALL },
    { yt: "PzBVK3veChk", title: "오! 혜리데이 티저 2", client: "혜리", type: "티저", role: ALL },
    { yt: "VeESMI83Zao", title: "오! 혜리데이 1화, 내 곁의 소중한 사람들과 나들이", client: "혜리", type: "본편", role: ALL },
    { yt: "1NxtzBKwMlg", title: "오! 혜리데이 2화, 놀토 녹화 가는 날", client: "혜리", type: "본편", role: ALL },
    { yt: "CzPYowGXMf8", title: "오! 혜리데이 비하인드, 놀토 이동 중 아무말 대잔치", client: "혜리", type: "비하인드", role: ALL },
    { yt: "rD8FjsNNnWQ", title: "오! 혜리데이 3화, 오늘도 먹기 위해 플라잉요가를 한다", client: "혜리", type: "본편", role: ALL },
    { yt: "M5wLbuGZ3O0", title: "오! 혜리데이 4화, 혜리의 '에너제틱' 커버", client: "혜리", type: "본편", role: ALL },
    { yt: "VEr5LwCV4Ls", title: "오! 혜리데이 5화, 엄마와 함께 저녁 장보기", client: "혜리", type: "본편", role: ALL },
  ] },
  { key: "education", name: "교육", short: "교육", works: [
    { yt: "87saoPoC4IU", title: "원더월 미닛 프로듀싱 클래스 예고편", client: "원더월", type: "온라인 클래스", role: ALL, note: "미닛, 호미들, 슈퍼비 클래스의 예고편과 12~15강 본편 전체를 편집했습니다." },
    { yt: "cG7Yq0nQr_o", title: "OLED 전문가, 벤더블 OLED를 말하다", client: "LG디스플레이", type: "사내 교육", role: ALL },
    { yt: "NGsAhmQ7Mxo", title: "OLED 전문가, 투명 OLED를 말하다", client: "LG디스플레이", type: "사내 교육", role: ALL },
    { yt: "7G_Q9Xus0sU", title: "META Technology 2.0, Detail Enhancer를 말하다", client: "LG디스플레이", type: "사내 교육", role: ALL },
    { file: "hrm", title: "인적자원관리(HRM) 평가기준", client: "한국직업능력개발원", type: "강의 영상" },
  ] },
];
