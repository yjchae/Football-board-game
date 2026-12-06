// ─────────────────────────────────────────────
// 게임 전체에서 쓰는 핵심 데이터 타입
// ─────────────────────────────────────────────

/** 포지션 그룹 (카드에 적힌 세부 포지션은 position 필드에 그대로 보관) */
export type Role = 'GK' | 'DF' | 'MF' | 'FW';

export interface PlayerStats {
  pace: number; // 속도
  shooting: number; // 슈팅
  passing: number; // 패스
  dribbling: number; // 드리블
  defending: number; // 수비
  physical: number; // 피지컬
}

/** 선수 특성 6축 (FotMob식, 같은 포지션 안 백분위 0~100) */
export interface PlayerTraits {
  touches: number; // 터치
  chancesCreated: number; // 기회 창출
  aerialWon: number; // 공중볼 경합 성공
  defensiveActions: number; // 수비적 행동
  goals: number; // 득점
  shotAttempts: number; // 슛 시도
}

/** 특성 값의 근거: 웹 검색 확인 / 기억한 시즌 기록 / 포지션·스타일 근사 (여기까지 특성 표 data/traits.ts) / 사용자가 직접 조정 */
export type TraitSource = 'searched' | 'recalled' | 'styled' | 'manual';

export interface Player {
  id: string;
  name: string;
  number: number;
  role: Role;
  /** 카드에 적힌 원래 포지션 표기 (예: ST, CAM, LB) */
  position: string;
  overall: number;
  stats: PlayerStats;
  /** 카드 사진 (압축된 dataURL) */
  photo?: string;
  /** 특성 값 (실존 선수에서 뽑을 때 표 값, 직접 조정하면 그 값. 없으면 traitsOf가 능력치로 추정) */
  traits?: PlayerTraits;
  traitSource?: TraitSource;
}

/** 포메이션 위 한 자리 */
export interface FormationSlot {
  id: string;
  role: Role;
  label: string;
  /** 경기장 좌표(%) — x: 왼→오, y: 위(상대 골문)→아래(우리 골문) */
  x: number;
  y: number;
}

export interface Formation {
  id: string;
  name: string;
  slots: FormationSlot[];
}

/** 경기장 좌표(%) — x: 왼→오, y: 위(상대 골문)→아래(우리 골문) */
export interface Point {
  x: number;
  y: number;
}

/** 라인업: 어떤 자리에 누가 서 있는지 */
export interface Lineup {
  formationId: string;
  /** slotId → playerId (빈 자리는 null) */
  slots: Record<string, string | null>;
  /** 드래그로 옮긴 자리의 좌표 (없으면 포메이션 기본 위치) */
  positions?: Record<string, Point>;
}

export interface Team {
  id: string;
  name: string;
  emoji: string;
  color: string;
  players: Player[];
  lineup: Lineup;
}

// ─────────────── 경기 ───────────────

export type Side = 'home' | 'away';

export type EventType =
  | 'goal'
  | 'shot'
  | 'save'
  | 'chance'
  | 'foul'
  | 'yellow'
  | 'red'
  | 'injury'
  | 'corner'
  | 'offside'
  | 'sub'
  | 'info';

export interface MatchEvent {
  id: string;
  minute: number;
  type: EventType;
  side: Side | null;
  playerId?: string;
  assistId?: string;
  /** 한국어 해설 */
  text: string;
  /** 영어 해설 (없으면 한국어만 보여 준다) */
  textEn?: string;
  /** 인도네시아어 해설 (없으면 보여 주지 않는다) */
  textId?: string;
  /** 하이라이트 장면 여부 */
  highlight: boolean;
  /** 휘슬 효과음을 낼 경기 흐름 신호 (킥오프·하프 종료 등) */
  cue?: MatchCue;
}

/** 경기 흐름 신호 → 효과음 종류를 고르는 데 쓴다 */
export type MatchCue = 'kickoff' | 'second-half' | 'halftime' | 'fulltime';

export interface HalfSummary {
  half: 1 | 2;
  title: string;
  text: string;
  /** 영어·인도네시아어 제목·정리 (없으면 한국어만) */
  titleEn?: string;
  textEn?: string;
  titleId?: string;
  textId?: string;
  mvpPlayerId?: string;
  score: { home: number; away: number };
  stats: MatchStats;
}

export interface SideStats {
  goals: number;
  shots: number;
  saves: number;
  fouls: number;
  yellows: number;
  reds: number;
  corners: number;
}

export interface MatchStats {
  home: SideStats;
  away: SideStats;
}

// ─────────────── AI 설정 ───────────────

/** 음성 해설을 읽어 줄 언어 (ko 한국어 · en 영어 · id 인도네시아어) */
export type VoiceLang = 'ko' | 'en' | 'id';

export type EngineKind = 'gemini' | 'claude' | 'local';

export interface AiSettings {
  engine: EngineKind;
  geminiKey: string;
  geminiModel: string;
  claudeKey: string;
  claudeModel: string;
  /** 이벤트 재생 속도 (ms) */
  playbackMs: number;
  /** 효과음 (휘슬·골 함성) */
  sfx: boolean;
  /** 음성 해설 (브라우저 음성 합성) */
  voice: boolean;
  /** 음성 해설을 제미나이 AI 남자 목소리로 (제미나이 키 필요, 없으면 기기 목소리) */
  aiVoice: boolean;
  /** 음성 해설 언어 (화면에는 한국어·영어·인도네시아어가 함께 나온다) */
  voiceLang: VoiceLang;
  /** 팀 화면에서 랜덤 선수 뽑기 카드를 보여줄지 */
  randomDraft: boolean;
}

// ─────────────── 경기 기록 ───────────────

/** 기록에 남길 팀 정보 (팀이 나중에 지워져도 기록은 그대로 보이게 복사해 둔다) */
export interface RecordTeam {
  name: string;
  emoji: string;
  color: string;
}

export interface MatchRecord {
  id: string;
  /** 경기 종료 시각 (ISO 문자열) */
  playedAt: string;
  home: RecordTeam;
  away: RecordTeam;
  score: { home: number; away: number };
  scorers: { side: Side; name: string; minute: number }[];
}
