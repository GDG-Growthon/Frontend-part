import { useState, type ReactNode } from 'react';
import Button from '../../components/common/Button';
import ConfirmModal from '../../components/common/ConfirmModal';
import ErrorModal from '../../components/common/ErrorModal';
import NoticeModal from '../../components/common/NoticeModal';
import TextField from '../../components/common/TextField';
import Skeleton from '../../components/common/Skeleton';
import Icon from '../../components/common/Icon';
import SpeechBubble from '../../components/common/SpeechBubble';
import StepProgress from '../../components/common/StepProgress';
import StepTitle from '../../components/common/StepTitle';
import TextArea from '../../components/common/TextArea';
import TipBox from '../../components/common/TipBox';
import BottomNav from '../../components/layout/BottomNav';
import LearningHeader from '../../components/layout/LearningHeader';
import AuthHeader from '../../components/layout/AuthHeader';
import Header, { HeaderBackButton, HeaderTitle, HeaderWordmark } from '../../components/layout/Header';
import ProfileImage from '../../components/common/ProfileImage';
import StartButton from '../../components/common/StartButton';
import FeedbackList from '../../components/common/FeedbackList';
import QuoteSentenceCard from '../../components/common/QuoteSentenceCard';
import TextiBubble, { TextiBubbleLines } from '../../components/common/TextiBubble';
import { MOCK_FEEDBACK } from '../../api/mocks/learning';
import { colors, typography, textStyleVarName, type TextStyleName } from '../../styles/theme';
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
import infoIcon from '../../assets/icons/ic-info.svg';
import doubleChevronDownIcon from '../../assets/icons/ic-double-chevron-down.svg';
import googleIcon from '../../assets/icons/ic-google.svg';
import checkIcon from '../../assets/icons/ic-check.svg';
import educationIcon from '../../assets/icons/ic-education.svg';
import arrowRightIcon from '../../assets/icons/ic-arrow-right.svg';
import textiHappy from '../../assets/images/character/texti-happy.png';
import textiCheer from '../../assets/images/character/texti-cheer.png';
import textiSad from '../../assets/images/character/texti-sad.png';
import textiStudy from '../../assets/images/character/texti-study.png';
import textiTip from '../../assets/images/character/texti-tip.png';
import textiTipLeft from '../../assets/images/character/texti-tip-left.png';
import styles from './ComponentsPage.module.css';

// 개발용: 공통 컴포넌트 확인 페이지 (/dev/components)
// 컴포넌트별로 모든 모양(상태)을 한눈에 확인할 수 있어요.
export default function ComponentsPage() {
  const [step, setStep] = useState(1);
  const [text, setText] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [autoNoticeOpen, setAutoNoticeOpen] = useState(false);
  const [actionNoticeOpen, setActionNoticeOpen] = useState(false);

  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>공통 컴포넌트 확인</h1>

      <Section title="로고" file="assets/images/logo">
        <div className={styles.row}>
          <span className={styles.label}>logo.png</span>
          <img src={logo} alt="" width={120} />
        </div>
        <div className={styles.row}>
          <span className={styles.label}>logo-symbol.png / logo-wordmark.png</span>
          <div className={styles.inline}>
            <img src={logoSymbol} alt="" width={48} />
            <img src={logoWordmark} alt="" width={120} />
          </div>
        </div>
        <div className={styles.row}>
          <span className={styles.label}>어두운 배경</span>
          <div className={styles.darkBox}>
            <img src={logo} alt="" width={100} />
          </div>
        </div>
      </Section>

      <Section title="캐릭터 (텍티)" file="assets/images/character">
        <div className={styles.characterGrid}>
          {[
            ['happy', textiHappy],
            ['cheer', textiCheer],
            ['sad', textiSad],
            ['study', textiStudy],
            ['tip', textiTip],
            ['tip-left', textiTipLeft],
          ].map(([name, src]) => (
            <div className={styles.row} key={name}>
              <img src={src} alt="" width={64} />
              <span className={styles.label}>{name}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="색상" file="styles/theme.ts">
        {(['blue', 'violet', 'gray'] as const).map((name) => (
          <div className={styles.row} key={name}>
            <span className={styles.label}>{name}</span>
            <div className={styles.swatches}>
              {Object.entries(colors[name]).map(([key, hex]) => (
                <span className={styles.swatch} key={key} style={{ backgroundColor: hex }} title={`${key} ${hex}`} />
              ))}
            </div>
          </div>
        ))}
        {(['error', 'warning', 'success', 'info'] as const).map((name) => (
          <div className={styles.row} key={name}>
            <span className={styles.label}>{name}</span>
            <span className={styles.statusChip}
              style={{
                color: colors[name].text,
                backgroundColor: colors[name].background,
                borderColor: colors[name].line,
              }}
            >
              {name} 안내 문구
            </span>
          </div>
        ))}
      </Section>

      <Section title="글자 스타일" file="styles/theme.ts">
        {Object.keys(typography).map((key) => (
          <div key={key} className={styles.typoRow} style={{ font: `var(${textStyleVarName(key as TextStyleName)})` }}>
            <span className={styles.label}>{key}</span>
            텍스톡 TexTalk
          </div>
        ))}
      </Section>

      <Section title="아이콘" file="assets/icons">
        <div className={styles.iconGrid}>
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
            ['ic-info', infoIcon],
            ['ic-double-chevron-down', doubleChevronDownIcon],
            ['ic-google', googleIcon],
            ['ic-check', checkIcon],
            ['ic-education', educationIcon],
          ].map(([name, src]) => (
            <div className={styles.iconCell} key={name}>
              <img src={src} alt="" width={24} height={24} />
              <span className={styles.iconName}>{name}</span>
            </div>
          ))}
          <div className={styles.iconCell}>
            <span className={styles.voiceBg}>
              <img src={voiceIcon} alt="" width={24} height={24} />
            </span>
            <span className={styles.iconName}>ic-voice (흰색)</span>
          </div>
          <div className={styles.iconCell}>
            <span className={styles.voiceBg}>
              <img src={arrowRightIcon} alt="" width={24} height={24} />
            </span>
            <span className={styles.iconName}>ic-arrow-right (흰색)</span>
          </div>
        </div>
        <span className={styles.label}>Icon 컴포넌트로 색 바꾸기 (회색 / 파랑 / 보라)</span>
        <div className={styles.inline}>
          <Icon src={bellIcon} color={colors.gray.normal} />
          <Icon src={bellIcon} color={colors.blue.normal} />
          <Icon src={bellIcon} color={colors.violet.normal} />
        </div>
      </Section>

      <Section title="Button" file="components/common/Button.tsx">
        <span className={styles.label}>primary</span>
        <Button>다음 단계</Button>
        <span className={styles.label}>primary (disabled)</span>
        <Button disabled>다음 단계</Button>
        <span className={styles.label}>secondary</span>
        <Button variant="secondary">이전 단계</Button>
        <span className={styles.label}>text</span>
        <Button variant="text">건너뛰기</Button>
        <span className={styles.label}>size=&quot;medium&quot; (40px, 마이페이지 변경하기)</span>
        <Button size="medium">변경하기</Button>
        <Button size="medium" disabled>
          변경하기
        </Button>
      </Section>

      <Section title="StartButton" file="components/common/StartButton.tsx">
        <span className={styles.label}>학습·테스트 시작 버튼 (홈 오늘의 학습, 학습기록 캘린더)</span>
        <StartButton>학습 시작하기</StartButton>
        <StartButton disabled>학습 시작하기</StartButton>
      </Section>

      <Section title="ProfileImage" file="components/common/ProfileImage.tsx">
        <span className={styles.label}>size만 바꿔서 마이페이지(70)·내 정보 관리(120)에 사용. onEdit을 주면 연필 버튼이 생겨요.</span>
        <div className={styles.inline}>
          <ProfileImage size={70} onEdit={() => {}} />
          <ProfileImage size={120} onEdit={() => {}} />
          <ProfileImage size={70} />
        </div>
      </Section>

      <Section title="Header (모든 화면 공통 상단바)" file="components/layout/Header.tsx">
        <span className={styles.label}>left·center·right 칸에 내용을 끼워요. 위 여백은 theme.layout.headerTopSpace</span>
        <div className={styles.bordered}>
          <Header left={<HeaderWordmark />} right={<span>오른쪽</span>} />
        </div>
        <div className={styles.bordered}>
          <Header left={<HeaderBackButton onClick={() => {}} />} center={<HeaderWordmark />} />
        </div>
        <div className={styles.bordered}>
          <Header left={<HeaderBackButton onClick={() => {}} />} center={<HeaderTitle>알림</HeaderTitle>} />
        </div>
      </Section>

      <Section title="CircleBackground" file="components/layout/CircleBackground.tsx">
        <span className={styles.label}>
          화면에 고정되는 반투명 원 배경이라 여기선 미리보기 없이 홈(tone=&quot;strong&quot;)·학습 화면(tone=&quot;light&quot;)·마이페이지(tone=&quot;mypage&quot;)에서 확인해요.
        </span>
      </Section>

      <Section title="LearningHeader" file="components/layout/LearningHeader.tsx">
        <span className={styles.label}>streak 있음 (뒤로가기 누르면 종료 모달)</span>
        <div className={styles.bordered}>
          <LearningHeader streak={3} onBack={() => setModalOpen(true)} />
        </div>
        <span className={styles.label}>streak 없음</span>
        <div className={styles.bordered}>
          <LearningHeader onBack={() => setModalOpen(true)} />
        </div>
      </Section>

      <Section title="AuthHeader" file="components/layout/AuthHeader.tsx">
        <span className={styles.label}>로그인·회원가입 상단바. signupStep(1~3)을 주면 회원가입 단계 게이지가 나와요.</span>
        <div className={styles.bordered}>
          <AuthHeader onBack={() => {}} />
        </div>
        <div className={styles.bordered}>
          <AuthHeader onBack={() => {}} signupStep={2} />
        </div>
        <span className={styles.label}>onBack 없음 (가입 완료 화면)</span>
        <div className={styles.bordered}>
          <AuthHeader />
        </div>
      </Section>

      <Section title="StepProgress" file="components/common/StepProgress.tsx">
        <StepProgress current={step} />
        <div className={styles.inline}>
          <Button variant="secondary" fullWidth={false} onClick={() => setStep((s) => Math.max(s - 1, 1))}>
            이전
          </Button>
          <Button fullWidth={false} onClick={() => setStep((s) => Math.min(s + 1, 5))}>
            다음
          </Button>
          <span className={styles.label}>현재 {step}단계</span>
        </div>
      </Section>

      <Section title="StepTitle" file="components/common/StepTitle.tsx">
        <StepTitle step={step} title="주제 이해하기" />
        <StepTitle step={2} title="스스로 질문하고 답하기" description="description: 내 생각에 질문을 던져 생각을 확장해 보세요." />
      </Section>

      <Section title="SpeechBubble" file="components/common/SpeechBubble.tsx">
        <SpeechBubble>이 문장을 초등학생도 이해할 수 있도록 자신의 언어로 쉽게 풀어보세요!</SpeechBubble>
        <SpeechBubble variant="large">{'variant="large": 지금까지 생각한 내용을 상대방이 이해하기 쉽게 정리해 볼까요?'}</SpeechBubble>
        <SpeechBubble variant="wide" characterSide="right" character={textiTipLeft}>
          {'characterSide="right": 캐릭터가 오른쪽에 있는 말풍선이에요.'}
        </SpeechBubble>
        <SpeechBubble variant="wide">{'variant="wide": 이번엔 자신의 생각에 스스로 질문해보세요.\n질문이 떠오르지 않는다면, 질문 보기에서 선택해 보아요!'}</SpeechBubble>
      </Section>

      <Section title="TextArea" file="components/common/TextArea.tsx">
        <TextArea
          placeholder="자유롭게 나의 생각을 적어보아요."
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={100}
          showCount
          errorMessage={text.length > 0 && text.length < 20 ? '20자 이상 입력해 주세요.' : null}
        />
        <span className={styles.label}>maxLength + showCount: 아래 글자 수 표시, errorMessage: 빨간 안내 문구 (20자 미만일 때 예시)</span>
        <TextArea
          height={60}
          autoHeight
          header={<span className={styles.label}>header: 테두리 안 글자 위에 들어가는 안내 (STEP 5 말하기 결과)</span>}
          defaultValue="header가 있으면 테두리 상자 안에 안내와 입력칸이 함께 들어가요."
        />
      </Section>

      <Section title="TextField" file="components/common/TextField.tsx">
        <TextField label="사용자명" defaultValue="전진혁" />
        <TextField label="errorMessage 있을 때" defaultValue="전진혁!" errorMessage="한글, 영문, 숫자만 쓸 수 있어요. (특수기호 불가)" />
        <span className={styles.label}>한 줄 입력칸 (회원가입 닉네임). 여러 줄은 TextArea를 써요.</span>
        <TextField variant="large" label='variant="large", disabled (고칠 수 없는 칸)' value="전진혁" disabled />
        <TextField variant="large" label="변경할 사용자명" placeholder="사용자명을 입력하세요" />
      </Section>

      <Section title="Skeleton" file="components/common/Skeleton.tsx">
        <span className={styles.label}>불러오는 동안 내용 자리에 보여주는 깜빡이는 사각형 (width, height, radius)</span>
        <Skeleton height={40} radius={18} />
        <div className={styles.inline}>
          <Skeleton width={29} height={29} radius={15} />
          <Skeleton width={120} height={20} />
        </div>
      </Section>

      <Section title="TipBox" file="components/common/TipBox.tsx">
        <TipBox>{'어려운 단어를 사용하지 않아도 돼요!\n친구에게 말하듯 편하게 써보세요.'}</TipBox>
        <TipBox variant="think" title="한 번 더 생각해 보기!">
          {'친구에게 말하듯 설명해 보면,\n내가 아는 것과 모르는 것을 더 잘 알 수 있어요.'}
        </TipBox>
      </Section>

      <Section title="TextiBubble (텍티 + 말풍선)" file="components/common/TextiBubble.tsx">
        <TextiBubble>
          <TextiBubbleLines
            lines={[
              [{ text: '보완이 필요했던 ' }, { text: 'STEP 3, 5', strong: true }, { text: '를 잘 해냈어요!' }],
              [{ text: 'STEP 2, 4', strong: true }, { text: '도 유지하는데 성공했어요.' }],
            ]}
          />
        </TextiBubble>
        <TextiBubble character="megaphone">
          <TextiBubbleLines
            lines={[
              [{ text: '기존 학습보다 ' }, { text: '‘잘한 점’', strong: true, success: true }, { text: '이 2 단계 늘었어요!' }],
              [{ text: '이번 테스트에선 ' }, { text: '‘잘한 점’', strong: true, success: true }, { text: ' 비율은 ' }, { text: '75%', strong: true, success: true }, { text: '에요.' }],
            ]}
          />
        </TextiBubble>
      </Section>

      <Section title="QuoteSentenceCard (기록 상세·월간 레포트 문장 카드)" file="components/common/QuoteSentenceCard.tsx">
        <QuoteSentenceCard label="12월 문장" sentence="실패는 성공의 어머니다." />
      </Section>

      <Section title="FeedbackList (기준 안내 + FeedbackCard)" file="components/common/FeedbackList.tsx">
        <FeedbackList feedbacks={MOCK_FEEDBACK} />
      </Section>

      <Section title="ConfirmModal" file="components/common/ConfirmModal.tsx">
        <Button variant="secondary" onClick={() => setModalOpen(true)}>
          모달 열기
        </Button>
      </Section>

      <Section title="NoticeModal" file="components/common/NoticeModal.tsx">
        <Button variant="secondary" onClick={() => setNoticeOpen(true)}>
          안내 모달 열기
        </Button>
        <span className={styles.label}>버튼 없는 모달. onClose를 주면 화면 아무 곳이나 눌러 닫아요. autoCloseMs를 주면 그 시간 뒤 저절로 닫혀요.</span>
        <Button variant="secondary" onClick={() => setAutoNoticeOpen(true)}>
          2초 뒤 저절로 닫히는 오류 모달 열기 (common/ErrorModal)
        </Button>
        <Button variant="secondary" onClick={() => setActionNoticeOpen(true)}>
          아래 버튼 있는 모달 열기 (actionText)
        </Button>
      </Section>

      <Section title="BottomNav" file="components/layout/BottomNav.tsx">
        <span className={styles.label}>실제 화면에서는 맨 아래에 고정돼요. 지금 보고 있는 탭이 파란색으로 바뀌어요. 탭을 누르면 해당 페이지로 이동해요.</span>
        <div className={styles.bordered}>
          <BottomNav />
        </div>
      </Section>

      <NoticeModal open={noticeOpen} title={'오류가 발생했어요!\n다시 녹음해주세요.'} onClose={() => setNoticeOpen(false)} />
      <ErrorModal
        message={autoNoticeOpen ? '오류가 발생했어요!\n다시 시도해주세요.' : null}
        onClose={() => setAutoNoticeOpen(false)}
      />
      <NoticeModal
        open={actionNoticeOpen}
        title="AI 피드백을 불러오지 못했어요."
        actionText="닫기"
        onAction={() => setActionNoticeOpen(false)}
      />

      <ConfirmModal
        open={modalOpen}
        title={'학습을 종료하고\n나가시겠습니까?'}
        description="지금까지 작성한 내용이 사라져요."
        primaryText="학습 계속하기"
        secondaryText="나가기"
        onPrimary={() => setModalOpen(false)}
        onSecondary={() => setModalOpen(false)}
      />
    </div>
  );
}

function Section({ title, file, children }: { title: string; file: string; children: ReactNode }) {
  return (
    <section className={styles.sectionBox}>
      <div className={styles.sectionHead}>
        <h2 className={styles.sectionTitle}>{title}</h2>
        <code className={styles.filePath}>{file}</code>
      </div>
      {children}
    </section>
  );
}
