
// 연령별 기본요금
let baseFee;
let ageGroup;
console.log((`호이스팅 확인 : ${getBaseFee(17)}원 , 구분 ${ageGroup}`));
function getBaseFee(age) {
    // age === Number.isNaN() ?? null;
    if (age <= 19) {
        baseFee = 40000;
        ageGroup = "청소년";
    } else if (age >= 20 && age <= 64) {
        baseFee = 60000;
        ageGroup = "성인";
    } else if (age >= 65) {
        baseFee = 30000;
        ageGroup = "경로";
    } return Number.isNaN(Number(age)) ? null : baseFee;
}
// 주말 추가요금
function getWeekendFee(day) {
    let fee = 0;
    switch (day) {
        case "토":
        case "일":
            return fee += 5000;
        default:
            return fee;
    }
}
// console.log(getWeekendFee("화"));


// 비회원, 회원, 쿠폰

const applyDiscount = (fee, isMember, hasCoupon = false) => {
    if (isMember && hasCoupon) {
        return Math.round(fee * 0.9) - 5000
    } else if (isMember) {
        return Math.round(fee * 0.9);
    } else return fee;
}

// console.log(applyDiscount(10000, false, false));
// console.log(applyDiscount(10000, true, false));
// console.log(applyDiscount(10000, true, true));

function calcfee(ageText, day, isMember, hasCoupon) {
    const basicFee = getBaseFee(ageText)
    const weekendFee = getWeekendFee(day)

    if (basicFee === null) {
        return null;
    }
    const total = applyDiscount(
        basicFee + weekendFee, isMember === "회원" ? true : false, hasCoupon === "쿠폰 있음" ? true : false)
    return total;
}
console.log(`이수영: ${calcfee("17", "토", "회원", "쿠폰 있음")}원`);
console.log(`김칸트: ${calcfee("30", "화", "회원")}원`);
console.log(`정우주: ${calcfee("abc", "월", "비회원", "쿠폰 없음") ?? "나이를 확인해 주세요"}`);

// ====================================================================================================================
//6번 문제 - 객체 배열과 콜백으로 명단 처리하기
// 6 - 1
const members = [
    { name: "이수영", ageText: "17", day: "토", isMember: true, hasCoupon: true },
    { name: "김칸트", ageText: "30", day: "화", isMember: true, hasCoupon: false },
    { name: "박건강", ageText: "70", day: "일", isMember: false, hasCoupon: true },
    { name: "최하늘", ageText: "45", day: "수", isMember: false, hasCoupon: false },
]
// 6 - 2
members.push({ name: "정우주", ageText: "abc", day: "월", isMember: false, hasCoupon: false })
members.unshift({ name: "한바다", ageText: "8", day: "일", isMember: true, hasCoupon: false })
// 6 - 3
console.log(`수강생 ${members.length}명 / 첫 번째: ${members[0].name} / 마지막: ${members.at(-1).name}`)
// 6 -4
function forEachMember(list, action) {
    for (const m of list) {
        action(m);
    }
}

// 6-5
let names = [];
let fees = [];

forEachMember(
    members, (m) => {
        const total = calcfee(m.ageText, m.day, m.isMember === true ? "회원" : "비회원",
            m.hasCoupon === true ? "쿠폰 있음" : "쿠폰 없음")
        names.push(m.name)
        if (total === null) {
            return console.log(`${m.name}: 나이를 확인해주세요`);
        }
        fees.push(total)
        console.log(`${m.name}: ${total}원`)
    })


// 6 - 6
let sumFee = 0;
for (const f of fees) {
    sumFee += f;
}
let avrFee;
avrFee = Math.round(sumFee / fees.length)
// 계산 완료 5명 · 합계 225,000원 · 평균 45,000원
console.log(`계산완료 ${fees.length}명 · 합계 ${sumFee.toLocaleString("ko-KR")}원 · 평균 ${avrFee.toLocaleString("ko-KR")}원`);
// 6 - 7
console.log(
    `박건강 등록 여부: ${names.includes("박건강")} / 최하늘 위치: ${names.indexOf("최하늘")} / 강하늘 위치: ${names.indexOf("강하늘")}`)
// 6 - 8
console.log(`기존 수강생: ${names.slice(1, 5)}`);


//================================================================================================================
// 7번문제

const center = {
    name: "KANT 체육센터",
    phone: "02-123-4567",
    courses: ["수영기초", "아쿠아로빅"],
    memo: "임시 메모",
};

//7- 1~5
center.phone = "02-765-4321";
delete center.memo;
center.openTime = "06:00";
center.courses.push("필라테스");
center.monthlyTotal = sumFee;

//7-6
const jsonStr = JSON.stringify(center);
console.log(jsonStr);
// 7-7
const backObj = JSON.parse(jsonStr);
console.log(typeof jsonStr, typeof backObj);
// 7-8
console.log(`${backObj.name} · 강좌 ${backObj.courses.length}개 (최근 추가: ${backObj.courses.at(-1)}) · 이번 달 수강료 ${backObj.monthlyTotal.toLocaleString("ko-KR")}원`);

// 생각해보기 : const는 상자 자체를 바꾸는 것에는 오류가 나지만 상자안의 내용을 고치는 것은 막지 않는다.

