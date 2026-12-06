// 미국 명문 경영대·대학의 창업 / AI 전략 강의 목록
//
// 강의를 추가하려면 아래 COURSES 에 한 줄을 넣으세요.
//   id      : 주소에 쓰는 고유 이름 (재생목록이면 재생목록 ID, 영상 하나면 영상 ID)
//   list    : 유튜브 재생목록 ID (PL...) — 강의 전체를 이어서 재생
//   video   : 유튜브 영상 ID (11글자) — 영상 하나만 있을 때 (list 대신)
//   thumb   : 썸네일로 쓸 영상 ID (보통 첫 강의)
//   school  : 학교 (SCHOOLS 의 key)
//   topic   : 주제 (TOPICS 의 key)
//   count   : 강의 수, views: 강의 조회수 합계 (UPDATED 날짜 기준, 자동으로 바뀌지 않음)
//   term    : 학기, year: 정렬용 연도
//   note    : 수업 설계에 참고할 점
//   noEmbed : true 면 학교가 다른 사이트 재생을 막아 둔 강의 → 유튜브로 바로 가는 버튼을 보여 줌

export const UPDATED = '2026-12-05';

export const SCHOOLS = [
  { key: 'mit', label: 'MIT' },
  { key: 'stanford', label: 'Stanford' },
  { key: 'berkeley', label: 'UC Berkeley' },
  { key: 'harvard', label: 'Harvard' },
];

export const TOPICS = [
  { key: 'startup', icon: '🚀', label: '창업·스타트업' },
  { key: 'ai', icon: '🤖', label: 'AI 전략·AI 비즈니스' },
  { key: 'method', icon: '🧑‍🏫', label: '수업 방식' },
];

export const COURSES = [
  {
    id: 'PLoROMvodv4rOAe_DtQYOCKy6_x3irEYV1', list: 'PLoROMvodv4rOAe_DtQYOCKy6_x3irEYV1', thumb: 'LNSvp-9b-J0',
    school: 'stanford', topic: 'ai', title: 'MS&E 435 Economics of the AI Supercycle', channel: 'Stanford Online', noEmbed: true,
    term: 'Spring 2026', year: 2026.3, count: 9, views: 952000,
    note: '생성형 AI의 경제학, GPU 경제 등 AI 산업을 경제 관점에서 다룹니다. AI 비즈니스 전략 수업의 큰 그림(산업·시장 구조) 단원을 짤 때 참고하기 좋습니다.',
  },
  {
    id: 'PLxq_lXOUlvQC7mHF0YVSiaFIsiWF706E4', list: 'PLxq_lXOUlvQC7mHF0YVSiaFIsiWF706E4', thumb: 'zvk-EqgOYc0',
    school: 'stanford', topic: 'ai', title: 'Stanford GSB AI@GSB — Applied AI Initiative', channel: 'Stanford Graduate School of Business',
    term: '2026', year: 2026.8, count: 11, views: 287500,
    note: 'MBA 학생을 위한 응용 AI 프로그램입니다. 업계 리더와의 대화, AI 기초, 실습을 섞은 구성이라 경영대 AI 교육 과정을 설계할 때 좋은 사례입니다.',
  },
  {
    id: 'PLr4zuKI8eB_xNvWUIZU0wDnP4itcP8Iq5', list: 'PLr4zuKI8eB_xNvWUIZU0wDnP4itcP8Iq5', thumb: 'uX30h03xRUg',
    school: 'mit', topic: 'startup', title: 'MIT 15.393 Nuts and Bolts of New Ventures (2026)', channel: 'Joseph Hadzima',
    term: 'IAP 2026', year: 2026.0, count: 11, views: 4290,
    note: '1월 집중 기간(IAP)에 창업 전 과정을 압축해 가르치는 수업의 최신판입니다. 단기 집중 과정이나 계절학기 수업 구성에 참고하세요.',
  },
  {
    id: 'PLUl4u3cNGP63EUNfnwrkgO2xxwYxNwRdI', list: 'PLUl4u3cNGP63EUNfnwrkgO2xxwYxNwRdI', thumb: '5gtR7IjtcFE',
    school: 'mit', topic: 'startup', title: 'MIT 15.393 Nuts and Bolts of New Ventures (2025)', channel: 'MIT OpenCourseWare',
    term: 'IAP 2025', year: 2025.0, count: 12, views: 496200,
    note: '"대부분의 스타트업은 실패한다"에서 출발해 고객 찾기, 사업 모델, 자금 조달까지 다룹니다. MIT 공식 녹화본이라 화질·음질이 좋습니다.',
  },
  {
    id: 'PLUl4u3cNGP63CLq-GxVm4VSr-0iKAS-07', list: 'PLUl4u3cNGP63CLq-GxVm4VSr-0iKAS-07', thumb: 'Xcsp0486olY',
    school: 'mit', topic: 'startup', title: 'MIT 15.390 New Enterprises (Bill Aulet)', channel: 'MIT OpenCourseWare',
    term: 'Spring 2013', year: 2013.2, count: 12, views: 2148000,
    note: '"Disciplined Entrepreneurship" 24단계 프레임으로 유명한 MIT 대표 창업 수업입니다. 한 학기 창업 수업의 뼈대(주차별 단계)를 잡는 데 가장 참고가 됩니다.',
  },
  {
    id: 'PLQ-uHSnFig5MaafmEhFox7rO-b0RxQth-', list: 'PLQ-uHSnFig5MaafmEhFox7rO-b0RxQth-', thumb: '3Fx5Q8xGU8k',
    school: 'stanford', topic: 'startup', title: 'CS183B How to Start a Startup', channel: 'Y Combinator',
    term: 'Fall 2014', year: 2014.7, count: 20, views: 3706000,
    note: 'Stanford와 Y Combinator가 함께 연 전설적인 수업입니다. 매 회 Sam Altman, Peter Thiel, Paul Graham 같은 창업가·투자자가 한 주제씩 맡는 게스트 강연형 구성입니다.',
  },
  {
    id: 'PLoROMvodv4rNpMrTeeh-627Lajh6uSUgY', list: 'PLoROMvodv4rNpMrTeeh-627Lajh6uSUgY', thumb: '5ZXU84_sGXo',
    school: 'stanford', topic: 'startup', title: 'CS183F Startup School: The First 100 Days', channel: 'Stanford Online',
    term: 'Spring 2017', year: 2017.3, count: 20, views: 1560000,
    note: '강의와 함께 "라이브 오피스아워"가 있어 학생 프로젝트에 즉석 피드백을 줍니다. 학생 참여형·게임형 수업 아이디어를 얻기 좋습니다.',
  },
  {
    id: 'PLoROMvodv4rPE-kcGtKBgYtSMqEJKbESC', list: 'PLoROMvodv4rPE-kcGtKBgYtSMqEJKbESC', thumb: 'oUvUCmOfI3M',
    school: 'stanford', topic: 'startup', title: 'MS&E 472 Entrepreneurial Thought Leaders', channel: 'Stanford Online',
    term: '매 학기 세미나', year: 2026.7, count: 156, views: 327962,
    note: '매주 창업가를 초청하는 학점 세미나입니다. 강의가 156개나 되니 관심 주제(성장, 리더십, AI 등)만 골라 보세요. (조회수 합계는 앞 100개 강의 기준)',
  },
  {
    id: 'PLS01nW3RtgoqGkm4UeqNeZLccW-OGc1fJ', list: 'PLS01nW3RtgoqGkm4UeqNeZLccW-OGc1fJ', thumb: 'CvZDJxd4LKM',
    school: 'berkeley', topic: 'ai', title: 'CS294-196 Agentic AI MOOC', channel: 'Berkeley RDI',
    term: 'Fall 2025', year: 2025.7, count: 11, views: 144200,
    note: 'AI 에이전트를 업계 연사들이 가르치는 수업으로 기술 비중이 큽니다. 경영 수업에서는 "AI 에이전트가 무엇을 할 수 있나" 단원에 일부만 발췌해 쓰기 좋습니다.',
  },
  {
    id: 'PL4Kty6kcfefDkefJ8jNe47rR0DwRteiE_', list: 'PL4Kty6kcfefDkefJ8jNe47rR0DwRteiE_', thumb: '13QA0o6IoBQ',
    school: 'berkeley', topic: 'startup', title: 'UC Berkeley Startup Course (DECODE)', channel: 'DECODE',
    term: 'Fall 2020', year: 2020.7, count: 9, views: 89379,
    note: '학생 단체가 운영한 창업 수업으로, 아이디어 검증에서 MVP(최소 기능 제품)까지 갑니다. 학생 주도 수업 운영 사례로 참고하세요.',
  },
  {
    id: 'PLhQjrBD2T381d32c80DEQZOR-IWcINyP8', list: 'PLhQjrBD2T381d32c80DEQZOR-IWcINyP8', thumb: 'tT9VMlXRkwE',
    school: 'harvard', topic: 'ai', title: "CS50's Computer Science for Business", channel: 'CS50 (Harvard)',
    term: '2026', year: 2026.3, count: 10, views: 254900,
    note: '경영자·비전공자를 위한 기술 수업입니다. 어려운 기술을 경영 학생 눈높이로 설명하는 방법을 배우기 좋습니다.',
  },
  {
    id: 'PLxpB5Hi17Tp2cAs_OoRZSHqohHJhy9AWo', list: 'PLxpB5Hi17Tp2cAs_OoRZSHqohHJhy9AWo', thumb: 'r-98YRAF1dY',
    school: 'harvard', topic: 'startup', title: 'Harvard i-lab Startup Secrets (Michael Skok)', channel: 'Harvard Innovation Labs',
    term: '워크숍 시리즈', year: 2023.0, count: 17, views: 12954000,
    note: '가치 제안, 비즈니스 모델 등을 다루는 실습 워크숍입니다. 정규 MBA 수업은 아니지만 워크숍형 실습 진행 방식을 참고하기 좋습니다.',
  },
  {
    id: 'Tk9loFrl308', video: 'Tk9loFrl308',
    school: 'harvard', topic: 'method', title: 'A Glimpse Into A Harvard Business School Case Study Class', channel: 'Poets & Quants',
    term: 'HBS 사례 수업', year: 2000, count: 1, views: 0,
    note: 'HBS의 사례(케이스) 토론 수업이 실제로 어떻게 진행되는지 보여 줍니다. HBS는 정규 MBA 수업을 공개하지 않아 가장 가까운 자료입니다.',
  },
];

// 찾지 못한 곳 (화면 아래 안내에 표시)
export const NOT_FOUND_NOTE = 'Northwestern Kellogg와 Harvard Business School은 정규 수업 녹화본을 유튜브에 공개하지 않아 목록에 없습니다.';
