import pencilIcon from '../../assets/icons/ic-pencil.svg';
import defaultProfile from '../../assets/images/character/texti-profile.png';
import { colors } from '../../styles/theme';
import Icon from './Icon';
import * as S from './ProfileImage.styles';

interface ProfileImageProps {
  size: number; // 동그라미 지름 px (마이페이지 70, 내 정보 관리 120)
  src?: string | null; // 없으면 기본 프로필 사진
  onEdit?: () => void; // 있으면 오른쪽 아래 연필 버튼이 생겨요
}

// 동그란 프로필 사진 + 오른쪽 아래 연필(수정) 버튼 (피그마 '기본 프로필사진')
// 마이페이지, 내 정보 관리에서 크기만 바꿔 같이 써요. 연필 버튼 크기·위치도 사진 크기에 맞춰 같은 비율로 바뀌어요.
export default function ProfileImage({ size, src, onEdit }: ProfileImageProps) {
  return (
    <S.Wrapper $size={size}>
      <S.Photo src={src ?? defaultProfile} alt="프로필 사진" $size={size} />
      {onEdit && (
        <S.EditButton type="button" aria-label="프로필 사진 바꾸기" onClick={onEdit} $size={size}>
          {/* 연필은 버튼 크기의 54% (피그마 비율) */}
          <Icon src={pencilIcon} size={Math.round(size * 0.2857 * 0.54)} color={colors.info.text} />
        </S.EditButton>
      )}
    </S.Wrapper>
  );
}
