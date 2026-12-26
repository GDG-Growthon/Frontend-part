import { useState } from 'react';
import { Navigate } from 'react-router';
import Button from '../../../components/common/Button';
import ErrorModal from '../../../components/common/ErrorModal';
import SpeechBubble from '../../../components/common/SpeechBubble';
import StepTitle from '../../../components/common/StepTitle';
import TextArea from '../../../components/common/TextArea';
import TipBox from '../../../components/common/TipBox';
import textiTipLeft from '../../../assets/images/character/texti-tip-left.png';
import { saveStep3 } from '../../../api/learning';
import { MOCK_STEP3_QUESTION } from '../../../api/mocks/learning';
import { useLearningFlow } from '../../../hooks/useLearningFlow';
import { useStepSubmit } from '../../../hooks/useStepSubmit';
import { useLearningStore } from '../../../stores/learningStore';
import { getVisibleMessage, validateInput } from '../../../utils/validateInput';
import { INPUT_RULES } from '../inputRules';
import StepFooter from '../components/StepFooter';
import stepStyles from './Step.module.css';
import styles from './Step3Explain.module.css';

/**
 * STEP 3 직접 설명해보기
 * - AI가 STEP 1~2 답변을 보고 만든 질문(역질문)에 친구에게 가르치듯 설명해요.
 * - 질문은 STEP 2 '다음 단계'에서 미리 받아와요. 주간·월간 테스트는 아직 임시 질문이에요. TODO(API 연동)
 */
export default function Step3Explain() {
  const { mode, basePath, showTips, goToStep } = useLearningFlow();
  const saved = useLearningStore((state) => state.step3); // 뒤로 돌아왔을 때 전에 쓴 설명
  const receivedQuestion = useLearningStore((state) => state.aiQuestion);
  const setStep3 = useLearningStore((state) => state.setStep3);
  const { submitting, errorMessage, clearError, submitStep } = useStepSubmit();

  const aiQuestion = mode === 'LEARNING' ? receivedQuestion : MOCK_STEP3_QUESTION;
  // 질문이 새로 바뀌었으면 전에 쓴 설명은 맞지 않아서 비워요
  const [explanation, setExplanation] = useState(saved?.aiQuestion === aiQuestion ? saved.explanation : '');
  const [touched, setTouched] = useState(false); // 칸 밖을 한 번이라도 눌렀는지

  const validation = validateInput(explanation, INPUT_RULES.step3);

  // AI 질문을 아직 받지 않았으면 STEP 2부터
  if (aiQuestion === null) return <Navigate to={`${basePath}/2`} replace />;

  const handleNext = () => {
    const userAnswer = explanation.trim();
    submitStep(
      (sessionId) => saveStep3(sessionId, { userAnswer }),
      () => {
        setStep3({ aiQuestion, explanation: userAnswer });
        goToStep(4);
      },
    );
  };

  return (
    <>
      <div className={stepStyles.content}>
        <StepTitle step={3} title="직접 설명해보기" description="반대 질문에 답하며 내 생각의 허점을 점검해 보세요." />

        <div className={styles.sections}>
          <div className={styles.questionArea}>
            <SpeechBubble variant="wide" characterSide="right" character={textiTipLeft}>
              {aiQuestion}
            </SpeechBubble>
            <p className={styles.notice}>
              * 다른 사람을 가르치듯 설명하면서 내 생각의 빈틈이나 논리적 허점이 없는지 점검해 보세요.
            </p>
          </div>

          <TextArea
            aria-label="AI 질문에 대한 나의 설명"
            height={100}
            autoHeight
            value={explanation}
            onChange={(e) => setExplanation(e.target.value)}
            onBlur={() => setTouched(true)}
            placeholder="질문에 대한 나의 답을 적어 보아요."
            maxLength={INPUT_RULES.step3.max}
            showCount
            errorMessage={getVisibleMessage(validation, touched)}
          />

          {/* 월간 테스트는 TIP 없음 */}
          {showTips && (
            <TipBox variant="think" title="한 번 더 생각해 보기!">
              {'AI의 질문이 맞는 말이라면 내 생각을 보완해도 좋아요.\n반박할 수 있다면 그 이유를 분명히 적어 보세요.'}
            </TipBox>
          )}
        </div>
      </div>

      <StepFooter>
        <Button disabled={!validation.isValid || submitting} onClick={handleNext}>
          다음 단계
        </Button>
      </StepFooter>

      <ErrorModal message={errorMessage} onClose={clearError} />
    </>
  );
}
