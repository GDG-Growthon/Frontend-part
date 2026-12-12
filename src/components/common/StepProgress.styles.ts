import styled from 'styled-components';

export const Track = styled.div`
  position: relative;
  width: 100%;
  height: 10px;
  border-radius: 999px;
  background-color: ${({ theme }) => theme.colors.info.line};
`;

export const Fill = styled.div<{ $finished: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  border-radius: 999px;
  background: ${({ theme, $finished }) =>
    $finished
      ? `linear-gradient(90deg, ${theme.colors.blue.normal} 96%, ${theme.colors.violet.normal})` /* 피그마 finish: 파랑, 끝만 보라 */
      : theme.colors.blue.lightActive};
  transition: width 0.3s;
`;

export const Dot = styled.span<{ $status: 'done' | 'current' | 'todo' }>`
  position: absolute;
  top: 50%;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  background-color: ${({ theme, $status }) =>
    $status === 'done' ? theme.colors.white : $status === 'current' ? theme.colors.violet.normal : theme.colors.gray.lighter};
`;
