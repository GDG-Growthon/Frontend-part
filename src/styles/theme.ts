import { css } from 'styled-components';

// 피그마 design system > Color system 기준
export const colors = {
  white: '#FFFFFF',
  black: '#000000',

  // 피그마 White/Normal: 입력창, 말풍선 등 밝은 배경
  surface: {
    light: '#FCFDFD', // 피그마 White/Light: 마이페이지 메뉴 줄, 내 정보 관리 입력칸
    normal: '#F9FAFB',
    active: '#EBEEF2',
    whiteActive: '#F5F7F9', // 피그마 White/White :active: 기록 상세 STEP 묶음 배경
  },

  blue: {
    light: '#E9EFFD',
    lightHover: '#DEE8FC',
    lightActive: '#BBCFF9',
    normal: '#2563EB', // 메인 컬러
    normalHover: '#2159D4',
    normalActive: '#1E4FBC',
    dark: '#1C4AB0',
    darkHover: '#163B8D',
    darkActive: '#112D6A',
    darker: '#0D2352',
  },

  violet: {
    light: '#F2EBFD',
    lightHover: '#EBE1FC',
    lightActive: '#D6C2F9',
    normal: '#7C3AED',
    normalHover: '#7034D5',
    normalActive: '#632EBE',
    dark: '#5D2CB2',
    darkHover: '#4A238E',
    darkActive: '#381A6B',
    darker: '#2B1453',
  },

  gray: {
    lighter: '#B2BBC6',
    lightHover: '#A3ADBB',
    lightActive: '#909DAD',
    normal: '#546881',
    normalHover: '#47586E',
    normalActive: '#3D4C5E',
    dark: '#1D242D',
    darkHover: '#151A20',
    darkActive: '#090B0E',
  },

  // 상태 색상: text(글자) / background(배경) / line(테두리)
  error: { text: '#E11D48', background: '#FFF1F2', line: '#FECDD3' },
  warning: { text: '#D97706', background: '#FFFBEB', line: '#FDE68A' },
  success: { text: '#059669', background: '#ECFDF5', line: '#A7F3D0' },
  info: { text: '#475569', background: '#F1F5F9', line: '#E2E8F0' },
} as const;

// 피그마 design system > Typography 기준 (Pretendard)
// 디자인 시안에서 쓰인 T6_600, T7_700, T8_600, T9_500 도 함께 추가
// [글자 크기, 줄 높이, 굵기] → 여기 값 하나만 고치면 styled-components(theme.typography)와
// CSS Module(var(--t6-500) 등) 양쪽에 함께 반영돼요.
const textStyles = {
  T1_Hero: [30, 40, 700],
  T2_Head1: [26, 35, 700],
  T3_Head2: [22, 31, 700],
  T4_Head3: [20, 28, 600],
  T5_600: [17, 25, 600],
  T5_400: [17, 25, 400],
  T6_600: [16, 24, 600],
  T6_500: [16, 24, 500],
  T6_400: [16, 24, 400],
  T7_700: [15, 22, 700],
  T7_600: [15, 22, 600], // 회원가입 닉네임 '사용자명'
  T7_500: [15, 22, 500],
  T7_400: [15, 22, 400],
  T8_600: [13, 19, 600],
  T8_500: [13, 19, 500],
  T8_400: [13, 19, 400],
  T9_600: [11, 15, 600],
  T9_500: [11, 15, 500],
} as const;

export type TextStyleName = keyof typeof textStyles;

const FONT_FAMILY = "'Pretendard Variable', Pretendard, sans-serif";

const font = (size: number, lineHeight: number, weight: number) => css`
  font-family: ${FONT_FAMILY};
  font-size: ${size}px;
  line-height: ${lineHeight}px;
  font-weight: ${weight};
  letter-spacing: 0;
`;

// styled-components용: ${({ theme }) => theme.typography.T6_500}
export const typography = Object.fromEntries(
  Object.entries(textStyles).map(([name, [size, lineHeight, weight]]) => [name, font(size, lineHeight, weight)]),
) as Record<TextStyleName, ReturnType<typeof font>>;

// CSS Module용 CSS 변수 이름: T6_500 → --t6-500, T1_Hero → --t1-hero
// CSS에서는 font: var(--t6-500); 처럼 한 줄로 사용
export const textStyleVarName = (name: TextStyleName) => `--${name.toLowerCase().replace('_', '-')}`;

// CSS 변수에 들어갈 font 축약값 (예: 500 16px/24px 'Pretendard Variable', ...)
export const textStyleVars = Object.entries(textStyles).map(
  ([name, [size, lineHeight, weight]]) =>
    `${textStyleVarName(name as TextStyleName)}: ${weight} ${size}px/${lineHeight}px ${FONT_FAMILY};`,
);

// 화면 크기 (피그마 프레임 390 x 844)
// 폰에서는 화면 폭을 꽉 채우고, 큰 폰(430px)보다 넓은 화면(PC)에서만 가운데 정렬
export const layout = {
  maxWidth: '430px',
  bottomNavHeight: '64px',
  // 상단바 위 여백 (화면 높이 비례, 16~44px) - Header 공통 컴포넌트에서 사용
  headerTopSpace: 'clamp(16px, 5.2dvh, 44px)',
  // 화면 맨 아래 버튼 밑 여백 (위 여백과 같은 비율 + 아이폰 홈 바 영역)
  footerBottomSpace: 'calc(clamp(24px, 5.2dvh, 44px) + env(safe-area-inset-bottom))',
};

export const theme = { colors, typography, layout };

export type AppTheme = typeof theme;
