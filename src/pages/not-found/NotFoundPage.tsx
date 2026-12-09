import { Link } from 'react-router';
import styled from 'styled-components';
import PagePlaceholder from '../../components/common/PagePlaceholder';

export default function NotFoundPage() {
  return (
    <PagePlaceholder title="페이지를 찾을 수 없어요" path="404">
      <HomeLink to="/home">홈으로 가기</HomeLink>
    </PagePlaceholder>
  );
}

const HomeLink = styled(Link)`
  ${({ theme }) => theme.typography.T6_500};
  color: ${({ theme }) => theme.colors.blue.normal};
`;
