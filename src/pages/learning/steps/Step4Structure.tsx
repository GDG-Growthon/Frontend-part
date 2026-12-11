import { useState } from 'react';
import { useNavigate } from 'react-router';
import Button from '../../../components/common/Button';
import SpeechBubble from '../../../components/common/SpeechBubble';
import StepTitle from '../../../components/common/StepTitle';
import TextArea from '../../../components/common/TextArea';
import { useLearningStore, type Step4Answers } from '../../../stores/learningStore';
import { getVisibleMessage, validateInput } from '../../../utils/validateInput';
import { INPUT_RULES } from '../inputRules';
import StepFooter from '../components/StepFooter';
import stepStyles from './Step.module.css';
import styles from './Step4Structure.module.css';

type FieldKey = keyof Step4Answers;

// 3칸의 제목과 안내 문구 (화면에 위에서부터 이 순서로 나와요)
const FIELDS: { key: FieldKey; label: string; placeholder: string }[] = [
  { key: 'claim', label: '1. 핵심 주장', placeholder: '오늘 문장에 대한 나의 핵심 주장을 적어 보아요.' },
  { key: 'reason', label: '2. 주장에 대한 이유', placeholder: '그렇게 생각하는 이유를 적어 보아요.' },
  { key: 'example', label: '3. 경험 또는 사례', placeholder: '주장을 뒷받침하는 경험이나 사례를 적어 보아요.' },
];

const EMPTY = { claim: '', reason: '', example: '' };

/**
 * STEP 4 생각 구조화하기
 * - 핵심 주장, 이유, 사례 3칸을 모두 채워야 다음 단계로 갈 수 있어요. (칸마다 20~200자)
 */
export default function Step4Structure() {
  const navigate = useNavigate();
  const setStep4 = useLearningStore((state) => state.setStep4);

  const [answers, setAnswers] = useState<Step4Answers>(EMPTY);
  // 칸 밖을 한 번이라도 누른 칸 (글자 수 부족 안내는 그 뒤에만 보여줘요)
  const [touched, setTouched] = useState<Record<FieldKey, boolean>>({ claim: false, reason: false, example: false });

  const checks = {
    claim: validateInput(answers.claim, INPUT_RULES.step4),
    reason: validateInput(answers.reason, INPUT_RULES.step4),
    example: validateInput(answers.example, INPUT_RULES.step4),
  };
  const canGoNext = Object.values(checks).every((check) => check.isValid);

  const handleNext = () => {
    setStep4({
      claim: answers.claim.trim(),
      reason: answers.reason.trim(),
      example: answers.example.trim(),
    });
    navigate('/learning/5');
  };

  return (
    <>
      <div className={stepStyles.content}>
        <StepTitle step={4} title="생각 구조화하기" />

        <div className={styles.guide}>
          <SpeechBubble variant="large">지금까지 생각한 내용을 상대방이 이해하기 쉽게 정리해 볼까요?</SpeechBubble>
          <p className={styles.notice}>
            *<strong>핵심 주장, 이유, 사례를 각각 작성해 보세요.</strong>
          </p>
        </div>

        <div className={styles.fields}>
          {FIELDS.map(({ key, label, placeholder }) => (
            <div key={key} className={stepStyles.field}>
              <label htmlFor={`step4-${key}`} className={styles.label}>
                {label}
              </label>
              <TextArea
                id={`step4-${key}`}
                height={47}
                autoHeight
                value={answers[key]}
                onChange={(e) => setAnswers((prev) => ({ ...prev, [key]: e.target.value }))}
                onBlur={() => setTouched((prev) => ({ ...prev, [key]: true }))}
                placeholder={placeholder}
                maxLength={INPUT_RULES.step4.max}
                showCount
                errorMessage={getVisibleMessage(checks[key], touched[key])}
              />
            </div>
          ))}
        </div>
      </div>

      <StepFooter>
        <Button disabled={!canGoNext} onClick={handleNext}>
          다음 단계
        </Button>
      </StepFooter>
    </>
  );
}
