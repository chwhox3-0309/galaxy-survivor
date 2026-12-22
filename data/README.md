# 파츠 상점 상품 관리

`data/shop.csv`를 수정한 뒤 `node tools/build-shop.cjs`를 실행하면 브라우저용 `shop-catalog.js`가 생성된다. ID는 고유한 영문 소문자·숫자·밑줄, slot은 `body` 또는 `engine`, price는 0 이상의 정수, color는 #RRGGBB다. 현재 CSV는 쉼표가 포함된 필드를 지원하지 않는다. 생성한 파일과 CSV를 함께 배포한다. 기존 상품의 ID를 변경하면 기존 구매와 연결되지 않으므로 유지한다.

상점은 코인으로 장식용 파츠를 구매·장착하는 로컬 프로토타입이다. 현재 구매와 재화는 브라우저에만 저장되므로 기기 변경·삭제 시 복원되지 않는다. 토스 출시 전 계정 인증과 서버 원자적 거래 및 복원을 구현해야 한다. 원격 상품 관리나 운영 콘솔은 아직 없다.

## 아이템 드롭 관리
`data/item-drops.csv`를 수정하고 `node tools/build-drops.cjs`를 실행해 `drop-config.js`를 갱신한다. `chance`는 0~1 (예: 0.005 = 0.5%), `interval` 모드는 일반 적 처치 수 기준이며 해당 배수마다 `chance` 확률로 드롭한다. `xp`, `shield`, `bomb` 세 행은 모두 필요하다. 보스는 아이템 드롭 대상이 아니다. 생성된 JS와 CSV를 함께 배포한다.
