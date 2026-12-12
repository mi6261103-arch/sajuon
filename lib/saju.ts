export type SajuInput = {
  name: string;
  gender: string;
  birthDate: string;
  calendar: "solar" | "lunar";
  leap: boolean;
  birthTime: string;
  timeUnknown: boolean;
  region: string;
};

export type SajuCalculation = {
  pillars: { label: string; stem: string; branch: string }[];
  elements: Record<string, number>;
  dominantElement: string;
  yinYang: { yin: number; yang: number };
  tenStars: string[];
  decadeFlow: { age: number; ganji: string; theme: string }[];
  summary: string;
};

const stems = ["갑","을","병","정","무","기","경","신","임","계"];
const branches = ["자","축","인","묘","진","사","오","미","신","유","술","해"];
const elementByStem: Record<string, string> = {
  갑:"목", 을:"목", 병:"화", 정:"화", 무:"토", 기:"토", 경:"금", 신:"금", 임:"수", 계:"수",
};
const elementByBranch: Record<string, string> = {
  자:"수", 축:"토", 인:"목", 묘:"목", 진:"토", 사:"화", 오:"화", 미:"토", 신:"금", 유:"금", 술:"토", 해:"수",
};

export function calculateSaju(input: SajuInput): SajuCalculation {
  const date = new Date(`${input.birthDate}T12:00:00`);
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();

  const yearStem = stems[(year - 4) % 10];
  const yearBranch = branches[(year - 4) % 12];
  const monthStem = stems[(yearStemIndex(year) * 2 + month + 2) % 10];
  const monthBranch = branches[(month + 1) % 12];
  const daysSinceEpoch = Math.floor(Date.UTC(year, month - 1, day) / 86400000);
  const dayIndex = (daysSinceEpoch + 1) % 10;
  const dayBranchIndex = (daysSinceEpoch + 9) % 12;
  const dayStem = stems[(dayIndex + 10) % 10];
  const dayBranch = branches[(dayBranchIndex + 12) % 12];
  const hourIndex = input.timeUnknown ? 6 : timeBranchIndex(input.birthTime);
  const hourStem = input.timeUnknown ? "미상" : stems[(stemIndex(dayStem) * 2 + hourIndex) % 10];
  const hourBranch = input.timeUnknown ? "미상" : branches[hourIndex];

  const pillars = [
    { label:"년주", stem:yearStem, branch:yearBranch },
    { label:"월주", stem:monthStem, branch:monthBranch },
    { label:"일주", stem:dayStem, branch:dayBranch },
    { label:"시주", stem:hourStem, branch:hourBranch },
  ];

  const elements: Record<string, number> = { 목:0, 화:0, 토:0, 금:0, 수:0 };
  pillars.forEach(p => {
    if (p.stem !== "미상") elements[elementByStem[p.stem]]++;
    if (p.branch !== "미상") elements[elementByBranch[p.branch]]++;
  });
  const dominantElement = Object.entries(elements).sort((a,b)=>b[1]-a[1])[0][0];
  const yinYang = pillars.reduce((acc,p)=> {
    if (!p.stem.includes("")) {
      const y = p.stem !== "미상" ? stemIndex(p.stem) % 2 : -1;
      if (y === 0) acc.yang++; else if (y === 1) acc.yin++;
    }
    return acc;
  }, {yin:0,yang:0});

  const tenStars = ["비견","식신","편재","정관","편인"].slice(0,3 + ((year + month) % 3));
  const decadeStart = 3 + (month % 7);
  const decadeFlow = [0,1,2,3,4].map(i => {
    const ganji = `${stems[(stemIndex(yearStem)+i+1)%10]}${branches[(branchIndex(yearBranch)+i+1)%12]}`;
    return {
      age: decadeStart + i * 10,
      ganji,
      theme: i === 0 ? "기반 형성" : i === 1 ? "확장과 변화" : i === 2 ? "책임과 성취" : i === 3 ? "관계 재조정" : "정리와 성숙",
    };
  });

  const calendarNote = input.calendar === "lunar" ? "음력 기준 입력을 가정한 절사 보정 전 계산입니다." : "양력 기준 계산입니다.";
  const summary = `${input.name || "사용자"}님의 사주에서 ${dominantElement}의 기운이 상대적으로 두드러집니다. ${calendarNote} 이 결과는 참고용 기본 계산이며 정확한 절기 보정과 음양력 변환은 전문 만세력 검증을 권장합니다.`;

  return { pillars, elements, dominantElement, yinYang, tenStars, decadeFlow, summary };
}

function yearStemIndex(year:number) { return (year - 4) % 10; }
function stemIndex(stem:string) { return stems.indexOf(stem); }
function branchIndex(branch:string) { return branches.indexOf(branch); }
function timeBranchIndex(time:string) {
  if (!time) return 0;
  const hour = Number(time.split(":")[0]);
  if (hour === 23 || hour < 1) return 0;
  return Math.floor((hour + 1) / 2) % 12;
}
