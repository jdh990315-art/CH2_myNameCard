// KANT 체육센터 수강료 계산기
// 1. 회원정보출력
const course = "수영기초",
  name = "이수영",
  day = "토",
  isMember = true,
  hasCoupon = true,
  ageText = "17";

console.log(`회원 : ${name} /나이: ${ageText}세 /강좌: ${course} (${day}요일)`);
const age = Number(ageText);
console.log(typeof ageText, typeof age);

/**
2. 나이 구분과 기본요금
19세 이하 청소년 40,000원 / 20~64세 성인 60,000원 / 65세 이상 경로 30,000원
*/
let baseFee;
let ageGroup;

if (age <= 19) {
  ageGroup = "청소년";
  baseFee = 40000;
} else if (age >= 20 && age <= 64) {
  ageGroup = "성인";
  baseFee = 60000;
} else {
  ageGroup = "경로";
  baseFee = 30000;
}
console.log(`구분: ${ageGroup} / 기본 요금: ${baseFee}원`);

// 3. 주말반과 확인
let label = isMember === true ? "회원" : "비회원";
let fee;
switch (day) {
  case "토":
  case "일":
    fee = baseFee + 5000;
    if (isMember) {
      fee = Math.round(fee * 0.9);
    }
    if (isMember && hasCoupon) {
      fee = fee - 5000;
    }
    console.log(`수영기초 주말반 · ${label} → 월 수강료 ${fee}원`);
    break;
  default:
    fee = baseFee;
    if (isMember) {
      fee = Math.round(fee * 0.9);
    }
    if (isMember && hasCoupon) {
      fee = fee - 5000;
    }
    console.log(`수영기초 평일반 · ${label} → 월 수강료 ${fee}원`);
}
/**  누적 수강료
 for (i = 1; i <= 6; i++) {
   console.log(`${i}개월: ${fee * i}원`);
 }
*/
let sum_fee = 0;
for (i = 1; i <= 6; i++) {
  sum_fee += fee;
  console.log(`${i}개월: ${sum_fee}원`);
}

let total = 0;
let months = 0;
while (total < 300000) {
  total += fee;
  months++;
}
console.log(`${months}개월째에 누적 ${total}원으로 30만원 이상이 됩니다.`);

// 5. 수강생 명단을 배열로
const members = [
  ["이수영", "17", "토", true, true],
  ["김칸트", "30", "화", true, false],
  ["박건강", "70", "일", false, true],
  ["최하늘", "45", "수", false, false],
];
