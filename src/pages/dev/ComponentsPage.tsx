import { useState, type ReactNode } from 'react';
import styled from 'styled-components';
import Button from '../../components/common/Button';
import ConfirmModal from '../../components/common/ConfirmModal';
import Icon from '../../components/common/Icon';
import SpeechBubble from '../../components/common/SpeechBubble';
import StepProgress from '../../components/common/StepProgress';
import StepTitle from '../../components/common/StepTitle';
import TextArea from '../../components/common/TextArea';
import TipBox from '../../components/common/TipBox';
import BottomNav from '../../components/layout/BottomNav';
import LearningHeader from '../../components/layout/LearningHeader';
import { colors, typography } from '../../styles/theme';
import logo from '../../assets/images/logo/logo.png';
import logoSymbol from '../../assets/images/logo/logo-symbol.png';
import logoWordmark from '../../assets/images/logo/logo-wordmark.png';
import chevronRightIcon from '../../assets/icons/ic-chevron-right.svg';
import homeIcon from '../../assets/icons/ic-home.svg';
import homeActiveIcon from '../../assets/icons/ic-home-active.svg';
import calendarIcon from '../../assets/icons/ic-calendar.svg';
import calendarActiveIcon from '../../assets/icons/ic-calendar-active.svg';
import personIcon from '../../assets/icons/ic-person.svg';
import personActiveIcon from '../../assets/icons/ic-person-active.svg';
import bellIcon from '../../assets/icons/ic-bell.svg';
import bellDotIcon from '../../assets/icons/ic-bell-dot.svg';
import voiceIcon from '../../assets/icons/ic-voice.svg';
import lightBulbIcon from '../../assets/icons/ic-light-bulb.svg';
import bookStarIcon from '../../assets/icons/ic-book-star.svg';
import fireIcon from '../../assets/icons/ic-fire.svg';
import profileIcon from '../../assets/icons/ic-profile.svg';
import textiHappy from '../../assets/images/character/texti-happy.png';
import textiSad from '../../assets/images/character/texti-sad.png';
import textiStudy from '../../assets/images/character/texti-study.png';
import textiTip from '../../assets/images/character/texti-tip.png';
import textiTipLeft from '../../assets/images/character/texti-tip-left.png';

// 개발용: 공통 컴포넌트 확인 페이지 (/dev/components)
// 컴포넌트별로 모든 모양(상태)을 한눈에 확인할 수 있어요.
export default function ComponentsPage() {
  const [step, setStep] = useState(1);
  const [text, setText] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <Page>
      <PageTitle>공통 컴포넌트 확인</PageTitle>

      <Section title="로고" file="assets/images/logo">
        <Row>
          <Label>logo.png</Label>
          <img src={logo} alt="" width={120} />
        </Row>
        <Row>
          <Label>logo-symbol.png / logo-wordmark.png</Label>
          <Inline>
            <img src={logoSymbol} alt="" width={48} />
            <img src={logoWordmark} alt="" width={120} />
          </Inline>
        </Row>
        <Row>
          <Label>어두운 배경</Label>
          <DarkBox>
            <img src={logo} alt="" width={100} />
          </DarkBox>
        </Row>
      </Section>

      <Section title="캐릭터 (텍티)" file="assets/images/character">
        <CharacterGrid>
          {[
            ['happy', textiHappy],
            ['sad', textiSad],
            ['study', textiStudy],
            ['tip', textiTip],
            ['tip-left', textiTipLeft],
          ].map(([name, src]) => (
            <Row key={name}>
              <img src={src} alt="" width={64} />
              <Label>{name}</Label>
            </Row>
          ))}
        </CharacterGrid>
      </Section>

      <Section title="색상" file="styles/theme.ts">
        {(['blue', 'violet', 'gray'] as const).map((name) => (
          <Row key={name}>
            <Label>{name}</Label>
            <Swatches>
              {Object.entries(colors[name]).map(([key, hex]) => (
                <Swatch key={key} style={{ backgroundColor: hex }} title={`${key} ${hex}`} />
              ))}
            </Swatches>
          </Row>
        ))}
        {(['error', 'warning', 'success', 'info'] as const).map((name) => (
          <Row key={name}>
            <Label>{name}</Label>
            <StatusChip
              style={{
                color: colors[name].text,
                backgroundColor: colors[name].background,
                borderColor: colors[name].line,
              }}
            >
              {name} 안내 문구
            </StatusChip>
          </Row>
        ))}
      </Section>

      <Section title="글자 스타일" file="styles/theme.ts">
        {Object.keys(typography).map((key) => (
          <TypoRow key={key} $typo={key as keyof typeof typography}>
            <Label>{key}</Label>
            텍스톡 TexTalk
          </TypoRow>
        ))}
      </Section>

      <Section title="아이콘" file="assets/icons">
        <IconGrid>
          {[
            ['ic-chevron-right', chevronRightIcon],
            ['ic-home', homeIcon],
            ['ic-home-active', homeActiveIcon],
            ['ic-calendar', calendarIcon],
            ['ic-calendar-active', calendarActiveIcon],
            ['ic-person', personIcon],
            ['ic-person-active', personActiveIcon],
            ['ic-bell', bellIcon],
            ['ic-bell-dot', bellDotIcon],
            ['ic-light-bulb', lightBulbIcon],
            ['ic-book-star', bookStarIcon],
            ['ic-fire', fireIcon],
            ['ic-profile', profileIcon],
          ].map(([name, src]) => (
            <IconCell key={name}>
              <img src={src} alt="" width={24} height={24} />
              <IconName>{name}</IconName>
            </IconCell>
          ))}
          <IconCell>
            <VoiceBg>
              <img src={voiceIcon} alt="" width={24} height={24} />
            </VoiceBg>
            <IconName>ic-voice (흰색)</IconName>
          </IconCell>
        </IconGrid>
        <Label>Icon 컴포넌트로 색 바꾸기 (회색 / 파랑 / 보라)</Label>
        <Inline>
          <Icon src={bellIcon} color={colors.gray.normal} />
          <Icon src={bellIcon} color={colors.blue.normal} />
          <Icon src={bellIcon} color={colors.violet.normal} />
        </Inline>
      </Section>

      <Section title="Button" file="components/common/Button.tsx">
        <Label>primary</Label>
        <Button>다음 단계</Button>
        <Label>primary (disabled)</Label>
        <Button disabled>다음 단계</Button>
        <Label>secondary</Label>
        <Button variant="secondary">이전 단계</Button>
        <Label>text</Label>
        <Button variant="text">건너뛰기</Button>
      </Section>

      <Section title="LearningHeader" file="components/layout/LearningHeader.tsx">
        <Label>streak 있음 (뒤로가기 누르면 종료 모달)</Label>
        <Bordered>
          <LearningHeader streak={3} onBack={() => setModalOpen(true)} />
        </Bordered>
        <Label>streak 없음</Label>
        <Bordered>
          <LearningHeader onBack={() => setModalOpen(true)} />
        </Bordered>
      </Section>

      <Section title="StepProgress" file="components/common/StepProgress.tsx">
        <StepProgress current={step} />
        <Inline>
          <Button variant="secondary" fullWidth={false} onClick={() => setStep((s) => Math.max(s - 1, 1))}>
            이전
          </Button>
          <Button fullWidth={false} onClick={() => setStep((s) => Math.min(s + 1, 5))}>
            다음
          </Button>
          <Label>현재 {step}단계</Label>
        </Inline>
      </Section>

      <Section title="StepTitle" file="components/common/StepTitle.tsx">
        <StepTitle step={step} title="주제 이해하기" />
      </Section>

      <Section title="SpeechBubble" file="components/common/SpeechBubble.tsx">
        <SpeechBubble>이 문장을 초등학생도 이해할 수 있도록 자신의 언어로 쉽게 풀어보세요!</SpeechBubble>
      </Section>

      <Section title="TextArea" file="components/common/TextArea.tsx">
        <TextArea
          placeholder="자유롭게 나의 생각을 적어보아요."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Label>입력한 글자 수: {text.length}</Label>
      </Section>

      <Section title="TipBox" file="components/common/TipBox.tsx">
        <TipBox>{'어려운 단어를 사용하지 않아도 돼요!\n친구에게 말하듯 편하게 써보세요.'}</TipBox>
      </Section>

      <Section title="ConfirmModal" file="components/common/ConfirmModal.tsx">
        <Button variant="secondary" onClick={() => setModalOpen(true)}>
          모달 열기
        </Button>
      </Section>

      <Section title="BottomNav" file="components/layout/BottomNav.tsx">
        <Label>실제 화면에서는 맨 아래에 고정돼요. 지금 보고 있는 탭이 파란색으로 바뀌어요. 탭을 누르면 해당 페이지로 이동해요.</Label>
        <Bordered>
          <BottomNav fixed={false} />
        </Bordered>
      </Section>

      <ConfirmModal
        open={modalOpen}
        title={'학습을 종료하고\n나가시겠습니까?'}
        description="지금까지 작성한 내용이 사라져요."
        primaryText="학습 계속하기"
        secondaryText="나가기"
        onPrimary={() => setModalOpen(false)}
        onSecondary={() => setModalOpen(false)}
      />
    </Page>
  );
}

function Section({ title, file, children }: { title: string; file: string; children: ReactNode }) {
  return (
    <SectionBox>
      <SectionHead>
        <SectionTitle>{title}</SectionTitle>
        <FilePath>{file}</FilePath>
      </SectionHead>
      {children}
    </SectionBox>
  );
}

const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px 20px 40px;
  background-color: ${({ theme }) => theme.colors.info.background};
  min-height: 100dvh;
`;

const PageTitle = styled.h1`
  ${({ theme }) => theme.typography.T2_Head1};
`;

const SectionBox = styled.section`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.white};
`;

const SectionHead = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-bottom: 8px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.info.line};
`;

const SectionTitle = styled.h2`
  ${({ theme }) => theme.typography.T4_Head3};
`;

const FilePath = styled.code`
  ${({ theme }) => theme.typography.T9_500};
  color: ${({ theme }) => theme.colors.gray.normal};
`;

const Label = styled.span`
  ${({ theme }) => theme.typography.T8_500};
  color: ${({ theme }) => theme.colors.gray.normal};
`;

const Row = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Inline = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  color: ${({ theme }) => theme.colors.gray.dark};
`;

const DarkBox = styled.div`
  display: flex;
  justify-content: center;
  padding: 16px;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.gray.dark};
`;

const Swatches = styled.div`
  display: flex;
  gap: 4px;
`;

const Swatch = styled.span`
  flex: 1;
  height: 28px;
  border-radius: 6px;
  border: 1px solid rgba(0, 0, 0, 0.05);
`;

const StatusChip = styled.span`
  ${({ theme }) => theme.typography.T8_500};
  padding: 8px 12px;
  border: 1px solid;
  border-radius: 8px;
`;

const TypoRow = styled.div<{ $typo: keyof typeof typography }>`
  ${({ theme, $typo }) => theme.typography[$typo]};
  display: flex;
  flex-direction: column;

  ${Label} {
    ${({ theme }) => theme.typography.T9_500};
  }
`;

const Bordered = styled.div`
  border: 1px dashed ${({ theme }) => theme.colors.info.line};
  border-radius: 8px;
`;

const IconGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px 8px;
`;

const IconCell = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
`;

const IconName = styled.span`
  ${({ theme }) => theme.typography.T9_500};
  color: ${({ theme }) => theme.colors.gray.normal};
  text-align: center;
`;

const VoiceBg = styled.span`
  display: flex;
  padding: 4px;
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.blue.normal};
`;

const CharacterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  justify-items: center;
`;
