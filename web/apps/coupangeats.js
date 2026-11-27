"use strict";
/* 쿠팡이츠. 문구는 실제 알림(GET /api/android-notifications) 기준:
   접수 "주문이 수락되었습니다." → 픽업 "배달원이 고객님의 음식을 픽업했습니다."
   → "주문이 거의 도착했습니다." → 완료 "N분 일찍 배달 완료됐습니다." → 뒤늦게 "<가게> 어떠셨나요? … 리뷰를 남겨주세요."
   → "<가게> 1번째 스탬프를 적립했어요 | … 리워드 받으세요!" */
const COUPANG_PATTERNS = [      // 뒤 단계부터. "거의 도착했습니다" 가 공통 패턴의 '도착했'(완료)에 걸리지 않게 따로 둔다
  [3, /배달 완료|완료됐/],
  [2, /픽업|거의 도착|출발/],
  [0, /수락|접수/],             // 접수 알림 본문에 "음식 준비를 시작합니다" 가 있어 조리보다 먼저 본다
  [1, /준비|조리/],
];
KioskApps.register({
  package: "com.coupang.mobile.eats",
  label: "쿠팡이츠",
  icon: "bag",
  card(raw) {
    if (/리뷰|스탬프|적립|리워드|쿠폰/.test([raw.title, raw.text, raw.bigText].join(" "))) return null;   // 리뷰 요청·스탬프·쿠폰
    return DeliveryKit.card(raw, { id: "app:coupangeats-order", patterns: COUPANG_PATTERNS });
  },
});
