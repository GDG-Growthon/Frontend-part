import { useState } from 'react';
import Button from '../../../components/common/Button';
import ErrorModal from '../../../components/common/ErrorModal';
import SpeechBubble from '../../../components/common/SpeechBubble';
import StepTitle from '../../../components/common/StepTitle';
import TextArea from '../../../components/common/TextArea';
import TipBox from '../../../components/common/TipBox';
import { useLearningFlow } from '../../../hooks/useLearningFlow';
import { useStepSubmit } from '../../../hooks/useStepSubmit';
import { saveStep1 } from '../../../api/learning';
import { useLearningStore } from '../../../stores/learningStore';
import { getVisibleMessage, validateInput } from '../../../utils/validateInput';
import { INPUT_RULES } from '../inputRules';
import SentenceCard from '../components/SentenceCard';
import StepFooter from '../components/StepFooter';
import styles from './Step.module.css';

// STEP 1 주제 이해하기: 오늘의 문장(테스트 문장)을 내 말로 풀어 쓰기
export default function Step1Understand() {
  const { sentence, sentenceLabel, showTips, goToStep } = useLearningFlow();
  const savedThought = useLearningStore((state) => state.step1Thought);
  const setStep1Thought = useLearningStore((state) => state.setStep1Thought);
  const { submitting, errorMessage, clearError, submitStep } = useStepSubmit();
  const [thought, setThought] = useState(savedThought);
  const [touched, setTouched] = useState(false); // 칸 밖을 한 번이라도 눌렀는지

  const validation = validateInput(thought, INPUT_RULES.step1);

  const handleNext = () => {
    const explanation = thought.trim();
    submitStep(
      (sessionId) => saveStep1(sessionId, { explanation }),
      () => {
        setStep1Thought(explanation);
        goToStep(2);
      },
    );
  };

  return (
    <>
      <div className={styles.content}>
        <StepTitle step={1} title="주제 이해하기" />

        <div className={styles.sentenceArea}>
          <SentenceCard label={sentenceLabel} sentence={sentence} />
          <SpeechBubble>이 문장을 초등학생도 이해할 수 있도록 자신의 언어로 쉽게 풀어보세요!</SpeechBubble>
        </div>

        <div className={styles.field}>
          <label htmlFor="step1-thought" className={styles.fieldLabel}>
            나의 생각
          </label>
          <TextArea
            id="step1-thought"
            value={thought}
            onChange={(e) => setThought(e.target.value)}
            onBlur={() => setTouched(true)}
            placeholder="자유롭게 나의 생각을 적어보아요."
            maxLength={INPUT_RULES.step1.max}
            showCount
            errorMessage={getVisibleMessage(validation, touched)}
          />
        </div>

        {/* 월간 테스트는 작성 TIP 없음 */}
        {showTips && <TipBox>{'어려운 단어를 사용하지 않아도 돼요!\n친구에게 말하듯 편하게 써보세요.'}</TipBox>}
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
