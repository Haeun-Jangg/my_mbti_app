export type MbtiCode =
  | "ISTJ"
  | "ISFJ"
  | "INFJ"
  | "INTJ"
  | "ISTP"
  | "ISFP"
  | "INFP"
  | "INTP"
  | "ESTP"
  | "ESFP"
  | "ENFP"
  | "ENTP"
  | "ESTJ"
  | "ESFJ"
  | "ENFJ"
  | "ENTJ";

export interface MatchInfo {
  code: MbtiCode;
  title: string;
  reason: string;
}

export interface Persona {
  code: MbtiCode;
  title: string;
  tagline: string;
  traits: [string, string, string];
  bestMatch: MatchInfo;
  worstMatch: MatchInfo;
}

export const mbtiData: Record<MbtiCode, Persona> = {
  INTJ: {
    code: "INTJ",
    title: "독고다이 아키텍트 마스터",
    tagline: "계획 없는 배포는 재앙이다. 시스템 설계의 신",
    traits: [
      "새 프로젝트가 시작되면 화이트보드에 전체 시스템 아키텍처부터 그린다.",
      '회의에서 "그거 확장성은 고려하셨나요?"라는 질문을 가장 많이 던진다.',
      "이미 세운 계획이 흔들리는 걸 극도로 싫어해서, 3수 앞의 리스크까지 대비해 둔다.",
    ],
    bestMatch: {
      code: "ENFP",
      title: "아이디어 폭발 스파크 기획자",
      reason: "밑그림 없는 아이디어 폭탄을 아키텍트의 설계도 위에 올려주면 진짜 대박 프로덕트가 나온다.",
    },
    worstMatch: {
      code: "ESFP",
      title: "퍼포먼스 만렙 스타 마케터",
      reason: "계획보다 분위기와 임기응변을 우선하는 스타일이라 정교한 설계가 매번 무너지는 걸 보면 속이 탄다.",
    },
  },
  INTP: {
    code: "INTP",
    title: "밤샘 분석 AI 연구원",
    tagline: "왜 대답을 못 하니... 알고리즘과 디버깅의 신",
    traits: [
      "궁금한 알고리즘이 생기면 퇴근 후에도 논문과 깃허브 이슈를 파고든다.",
      '"일단 왜 그런지부터 알아야겠어요"라며 원인 분석에 시간을 아끼지 않는다.',
      "정작 발표 자료 꾸미기나 일정 보고는 뒷전으로 미루기 일쑤다.",
    ],
    bestMatch: {
      code: "ENFJ",
      title: "팀의 성장을 이끄는 스크럼 마스터",
      reason: "혼자 파고드느라 놓치는 일정과 팀워크를 스크럼 마스터가 옆에서 잘 챙겨준다.",
    },
    worstMatch: {
      code: "ESFJ",
      title: "네트워킹 만렙 분위기 메이커",
      reason: "쉴 새 없는 스몰토크와 잦은 회식 제안이 몰입을 깨뜨려 은근히 피곤하다.",
    },
  },
  ENTJ: {
    code: "ENTJ",
    title: "거침없는 빌드업 CPO",
    tagline: "방향성은 내가 정한다. 무결점 비즈니스 리더",
    traits: [
      "회의를 시작하자마자 오늘 결정해야 할 안건과 데드라인부터 못박는다.",
      "목표 달성을 위해서라면 기존 프로세스도 과감하게 갈아엎는다.",
      '"그래서 결론이 뭔데요?"라는 말을 팀에서 제일 많이 한다.',
    ],
    bestMatch: {
      code: "INFP",
      title: "유저 빙의 감성 UI 디자이너",
      reason: "속도만 내다 놓치기 쉬운 유저의 감정선을 섬세하게 채워주는 최고의 파트너다.",
    },
    worstMatch: {
      code: "ISFP",
      title: "자유로운 영혼의 프론트엔드 아티스트",
      reason: "숫자보다 감각과 리듬을 중시하는 속도감에, 데드라인이 자꾸 밀려 답답하다.",
    },
  },
  ENTP: {
    code: "ENTP",
    title: "아이디어 뱅크 그로스 해커",
    tagline: "이거 바꾸면 대박 날 듯? 프로 불편러 혁신가",
    traits: [
      '"이거 반대로 해보면 어때요?"라며 기존 룰을 뒤집는 질문을 즐긴다.',
      "하루에도 서너 개의 새로운 실험(A/B 테스트) 아이디어를 던진다.",
      "같은 얘기를 두 번 하는 회의는 견디지 못하고 딴짓을 한다.",
    ],
    bestMatch: {
      code: "INFJ",
      title: "비전 제시형 프로덕트 전략가",
      reason: "쏟아지는 아이디어에 방향과 철학을 입혀줘서 진짜 제품으로 완성시켜준다.",
    },
    worstMatch: {
      code: "ISFJ",
      title: "든든한 백업 요정 서비스 운영자",
      reason: "안정적인 운영을 깨는 잦은 변수 제안에 뒷수습하느라 지쳐한다.",
    },
  },
  INFJ: {
    code: "INFJ",
    title: "비전 제시형 프로덕트 전략가",
    tagline: "프로덕트의 철학을 만듭니다. 숨은 멘토",
    traits: [
      '"이 프로덕트가 결국 어떤 가치를 줘야 하는가"를 늘 화두로 던진다.',
      "팀원 한 명 한 명의 고민을 조용히 들어주는 숨은 멘토 역할을 자처한다.",
      "방향이 틀어졌다 싶으면 밤새 로드맵 문서를 다시 쓴다.",
    ],
    bestMatch: {
      code: "ENTP",
      title: "아이디어 뱅크 그로스 해커",
      reason: "제시한 비전에 기발한 실행 아이디어를 계속 붙여줘서 팀에 생기가 돈다.",
    },
    worstMatch: {
      code: "ESTP",
      title: "위기 탈출 넘버원 소방수 개발자",
      reason: "장기적인 철학보다 눈앞의 불부터 끄는 즉흥적 대응이 답답하게 느껴진다.",
    },
  },
  INFP: {
    code: "INFP",
    title: "유저 빙의 감성 UI 디자이너",
    tagline: "한 픽셀의 UI에도 유저의 마음을 담습니다",
    traits: [
      "버튼 하나의 색과 여백에도 유저의 심리를 몇 시간씩 고민한다.",
      "팀의 분위기가 냉랭해지면 누구보다 먼저 마음이 쓰인다.",
      "본인의 결과물에 대한 날 선 피드백에는 며칠씩 마음이 쓰인다.",
    ],
    bestMatch: {
      code: "ENTJ",
      title: "거침없는 빌드업 CPO",
      reason: "섬세한 고민에 방향과 추진력을 실어줘서 아이디어가 실제 서비스로 빠르게 완성된다.",
    },
    worstMatch: {
      code: "ESTJ",
      title: "폭풍 추진력의 PM 리더",
      reason: "감성보다 일정과 숫자를 앞세우는 태도에 내 디자인의 의도가 지워지는 것 같아 서운하다.",
    },
  },
  ENFJ: {
    code: "ENFJ",
    title: "팀의 성장을 이끄는 스크럼 마스터",
    tagline: "모두 할 수 있어요! 팀의 사기를 책임지는 치어리더",
    traits: [
      "스탠드업 미팅에서 팀원 컨디션까지 먼저 챙기며 시작한다.",
      "갈등이 생기면 양쪽 얘기를 다 들어주고 중재안을 만든다.",
      "팀의 성과보다 팀원 개개인의 성장 서사에 더 뿌듯해한다.",
    ],
    bestMatch: {
      code: "INTP",
      title: "밤샘 분석 AI 연구원",
      reason: "혼자 파고들다 지치는 연구원을 살뜰히 챙기며 최고의 파트너십을 만든다.",
    },
    worstMatch: {
      code: "ISTP",
      title: "조용한 백엔드 버그 킬러",
      reason: "감정 케어보다 결과로 말하는 무뚝뚝함에 마음이 잘 전달되지 않아 아쉽다.",
    },
  },
  ENFP: {
    code: "ENFP",
    title: "아이디어 폭발 스파크 기획자",
    tagline: "재미없는 서비스는 안 만들어요! 트렌드 세터",
    traits: [
      '신규 서비스 기획서 첫 장에 "이거 완전 힙하지 않아요?"부터 적는다.',
      "트렌드 리서치를 위해 밈부터 해외 서비스까지 닥치는 대로 훑는다.",
      "재미없다고 느끼는 순간 바로 다른 아이디어로 갈아탄다.",
    ],
    bestMatch: {
      code: "INTJ",
      title: "독고다이 아키텍트 마스터",
      reason: "터지는 아이디어를 탄탄한 설계 위에 올려줘서 현실적인 서비스로 완성시켜준다.",
    },
    worstMatch: {
      code: "ISTJ",
      title: "팩트 체크 중심 QA 마스터",
      reason: "즉흥적인 방향 전환을 규정과 절차로 매번 제동 걸어서 숨이 막힌다.",
    },
  },
  ISTJ: {
    code: "ISTJ",
    title: "팩트 체크 중심 QA 마스터",
    tagline: "제 눈에 버그가 걸렸습니다. 철두철미한 수문장",
    traits: [
      "릴리즈 전 체크리스트를 한 줄도 빼놓지 않고 처음부터 끝까지 검증한다.",
      '"재현 조건이 어떻게 되나요?"를 가장 먼저 묻는다.',
      "규정과 프로세스를 지키는 것이 곧 신뢰라고 믿는다.",
    ],
    bestMatch: {
      code: "ESFP",
      title: "퍼포먼스 만렙 스타 마케터",
      reason: "꼼꼼한 검증 뒤에 화려한 존재감을 더해줘서 완성도와 화제성을 동시에 잡는다.",
    },
    worstMatch: {
      code: "ENFP",
      title: "아이디어 폭발 스파크 기획자",
      reason: "검증도 안 된 기획을 즉흥적으로 바꾸자고 할 때마다 원칙이 흔들려 곤란하다.",
    },
  },
  ISFJ: {
    code: "ISFJ",
    title: "든든한 백업 요정 서비스 운영자",
    tagline: "이슈 발생? 제가 다 처리해 둘게요. 보이지 않는 영웅",
    traits: [
      "장애 알림이 뜨면 누구보다 먼저 대응 매뉴얼을 펼쳐 든다.",
      "팀원들이 놓친 작은 디테일까지 조용히 챙겨 마무리한다.",
      "생색내지 않고 궂은일을 도맡아, 티 안 나게 팀을 지탱한다.",
    ],
    bestMatch: {
      code: "ESTP",
      title: "위기 탈출 넘버원 소방수 개발자",
      reason: "터진 이슈를 즉각 해결해주는 순발력에, 뒷정리를 도맡는 나와 찰떡궁합을 이룬다.",
    },
    worstMatch: {
      code: "ENTP",
      title: "아이디어 뱅크 그로스 해커",
      reason: "안정을 깨는 즉흥적인 변경 제안이 매번 새로운 뒷수습거리를 만들어 부담스럽다.",
    },
  },
  ESTJ: {
    code: "ESTJ",
    title: "폭풍 추진력의 PM 리더",
    tagline: "스프린트 지연은 없다. 철저한 일정과 실행력",
    traits: [
      "스프린트 계획표를 분 단위로 짜고 그대로 밀어붙인다.",
      '"그건 누가, 언제까지 하나요?"를 회의 시작 5분 안에 정리한다.',
      "일정이 어긋나는 상황을 그 무엇보다 견디기 힘들어한다.",
    ],
    bestMatch: {
      code: "ISFP",
      title: "자유로운 영혼의 프론트엔드 아티스트",
      reason: "빡빡한 일정에 감각적인 디테일을 더해줘서 결과물의 완성도를 확 끌어올린다.",
    },
    worstMatch: {
      code: "INFP",
      title: "유저 빙의 감성 UI 디자이너",
      reason: "숫자보다 감성적 고민에 시간을 쓰는 속도에 일정 관리가 어려워진다.",
    },
  },
  ESFJ: {
    code: "ESFJ",
    title: "네트워킹 만렙 분위기 메이커",
    tagline: "팀원 간 불화 제로! 모두를 챙기는 마당발 올라운더",
    traits: [
      "신규 입사자의 이름과 취향을 가장 먼저 외운다.",
      "팀 회식과 스몰 이벤트를 자청해서 기획한다.",
      "팀원 사이 사소한 서운함도 귀신같이 캐치해서 풀어준다.",
    ],
    bestMatch: {
      code: "ISTP",
      title: "조용한 백엔드 버그 킬러",
      reason: "말없이 묵묵히 코드로 증명하는 모습이 든든해서, 내가 앞에서 분위기를 채워주는 완벽한 궁합이다.",
    },
    worstMatch: {
      code: "INTP",
      title: "밤샘 분석 AI 연구원",
      reason: "혼자만의 시간을 원하는 스타일에 자꾸 말을 걸다 보면 서로 어색해진다.",
    },
  },
  ISTP: {
    code: "ISTP",
    title: "조용한 백엔드 버그 킬러",
    tagline: "말은 필요 없다. 코드로 증명하는 실력파 엔지니어",
    traits: [
      "말보다 커밋(commit)으로 자신의 의견을 표현한다.",
      "원인 모를 버그일수록 오히려 눈을 반짝이며 몰입한다.",
      "불필요한 회의는 최소화하고, 결과물로 모든 걸 증명한다.",
    ],
    bestMatch: {
      code: "ESFJ",
      title: "네트워킹 만렙 분위기 메이커",
      reason: "조용히 일만 하는 나를 대신해 팀 분위기와 소통을 책임져줘서 편하다.",
    },
    worstMatch: {
      code: "ENFJ",
      title: "팀의 성장을 이끄는 스크럼 마스터",
      reason: "감정을 나누고 표현하길 바라는 기대에 부응하기가 버거울 때가 많다.",
    },
  },
  ISFP: {
    code: "ISFP",
    title: "자유로운 영혼의 프론트엔드 아티스트",
    tagline: "화면 인터랙션은 예술이죠. 감각적인 개발자",
    traits: [
      "픽셀 단위의 인터랙션 애니메이션에 며칠을 몰입해서 다듬는다.",
      "정해진 틀보다 그때그때의 감각과 영감을 따라 작업한다.",
      "화려한 발표보다 결과물이 스스로 말하게 두는 걸 좋아한다.",
    ],
    bestMatch: {
      code: "ESTJ",
      title: "폭풍 추진력의 PM 리더",
      reason: "자유롭게 흘러가는 작업에 확실한 마감과 방향을 잡아줘서 완성까지 데려가 준다.",
    },
    worstMatch: {
      code: "ENTJ",
      title: "거침없는 빌드업 CPO",
      reason: "감각을 숫자와 속도로만 재촉하는 태도에 작업의 흐름이 자꾸 끊긴다.",
    },
  },
  ESTP: {
    code: "ESTP",
    title: "위기 탈출 넘버원 소방수 개발자",
    tagline: "라이브 서버 터졌다고요? 지금 당장 고칩니다",
    traits: [
      "장애 알림이 울리면 오히려 아드레날린이 솟아 즉시 뛰어든다.",
      "매뉴얼보다 지금 눈앞의 상황 판단과 순발력을 믿는다.",
      "위기가 끝나면 언제 그랬냐는 듯 다음 재미있는 일을 찾는다.",
    ],
    bestMatch: {
      code: "ISFJ",
      title: "든든한 백업 요정 서비스 운영자",
      reason: "내가 불을 끄고 나면 뒷정리와 재발 방지까지 완벽하게 챙겨줘서 마음이 놓인다.",
    },
    worstMatch: {
      code: "INFJ",
      title: "비전 제시형 프로덕트 전략가",
      reason: "당장의 해결보다 장기적인 철학과 의미를 먼저 따지는 속도에 답답함을 느낀다.",
    },
  },
  ESFP: {
    code: "ESFP",
    title: "퍼포먼스 만렙 스타 마케터",
    tagline: "우리 서비스 모르는 사람 없게 해 주세요. 바이럴 장인",
    traits: [
      "새 기능 하나에도 밈과 숏폼 콘텐츠 소재부터 떠올린다.",
      "사람들 앞에서 서비스를 소개할 때 가장 신이 난다.",
      "계획서보다 현장의 반응과 분위기를 보고 즉석에서 전략을 바꾼다.",
    ],
    bestMatch: {
      code: "ISTJ",
      title: "팩트 체크 중심 QA 마스터",
      reason: "화려하게 벌인 판을 꼼꼼하게 검증하고 마무리해줘서 사고 없이 완성도를 지킨다.",
    },
    worstMatch: {
      code: "INTJ",
      title: "독고다이 아키텍트 마스터",
      reason: "즉흥적인 분위기 전환을 계획 위반으로 받아들여 매번 부딪힌다.",
    },
  },
};

export function getPersona(code: string): Persona | undefined {
  return mbtiData[code.toUpperCase() as MbtiCode];
}
