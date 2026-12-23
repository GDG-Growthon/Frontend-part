import { useState } from 'react';
import Button from '../../../components/common/Button';
import SpeechBubble from '../../../components/common/SpeechBubble';
import StepTitle from '../../../components/common/StepTitle';
import TextArea from '../../../components/common/TextArea';
import TipBox from '../../../components/common/TipBox';
import textiTipLeft from '../../../assets/images/character/texti-tip-left.png';
import { MOCK_STEP3_QUESTION } from '../../../api/mocks/learning';
import { useLearningFlow } from '../../../hooks/useLearningFlow';
import { useLearningStore } from '../../../stores/learningStore';
import { getVisibleMessage, validateInput } from '../../../utils/validateInput';
import { INPUT_RULES } from '../inputRules';
import StepFooter from '../components/StepFooter';
import stepStyles from './Step.module.css';
import styles from './Step3Explain.module.css';

/**
 * STEP 3 직접 설명해보기
 * - AI가 STEP 1~2 답변을 보고 만든 질문(역질문)에 친구에게 가르치듯 설명해요.
 * - TODO(API 연동): 지금은 임시 질문. 나중에 STEP 2 '다음 단계'에서 받은 AI 질문으로 바꿔요.
 */
export default function Step3Explain() {
  const { showTips, goToStep } = useLearningFlow();
  const setStep3 = useLearningStore((state) => state.setStep3);

  const aiQuestion = MOCK_STEP3_QUESTION;
  const [explanation, setExplanation] = useState('');
  const [touched, setTouched] = useState(false); // 칸 밖을 한 번이라도 눌렀는지

  const validation = validateInput(explanation, INPUT_RULES.step3);

  const handleNext = () => {
    setStep3({ aiQuestion, explanation: explanation.trim() });
    goToStep(4);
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
        <Button disabled={!validation.isValid} onClick={handleNext}>
          다음 단계
        </Button>
      </StepFooter>
    </>
  );
}
