import styled from 'styled-components';

// 잘한 점·개선할 점 기준 모달 (피그마 414:3064, 댓글: 배경 #000 45%, 바깥 누르면 닫힘)

// 10px 글자는 글자 스타일 토큰에 없어서 여기서만 써요
const SMALL_FONT = "10px/15px 'Pretendard Variable', Pretendard, sans-serif";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.45);
`;

export const Box = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 280px;
  max-width: calc(100% - 40px); /* 아주 작은 폰에서도 양옆 여백 유지 */
  padding: 12px 20px 14px;
  border: 1px solid ${({ theme }) => theme.colors.info.line};
  border-radius: 19px;
  background-color: #f0f3f6; /* 피그마 White/Light:active (색상 토큰에 없음) */
`;

export const Header = styled.p`
  display: flex;
  align-items: center;
  gap: 4px;
  font: 500 ${SMALL_FONT};
  color: ${({ theme }) => theme.colors.gray.lightActive};
`;

export const List = styled.dl`
  display: flex;
  flex-direction: column;
  gap: 17px;
  padding-top: 4px;
`;

export const Item = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 24px;

  dt {
    ${({ theme }) => theme.typography.T9_600};
    flex-shrink: 0;
    width: 42px;
    white-space: nowrap;
    color: ${({ theme }) => theme.colors.gray.normalActive};
  }

  dd {
    font: 400 ${SMALL_FONT};
    color: ${({ theme }) => theme.colors.gray.normalHover};
  }
`;
