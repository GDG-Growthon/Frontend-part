import { useState } from 'react';
import Button from '../../../components/common/Button';
import ErrorModal from '../../../components/common/ErrorModal';
import SpeechBubble from '../../../components/common/SpeechBubble';
import StepTitle from '../../../components/common/StepTitle';
import TextArea from '../../../components/common/TextArea';
import { useLearningFlow } from '../../../hooks/useLearningFlow';
import { useStepSubmit } from '../../../hooks/useStepSubmit';
import { fetchPresentationSituation, saveStep4 } from '../../../api/learning';
import { useLearningStore, type Step4Answer, type Step4Answers } from '../../../stores/learningStore';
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

// 월간 테스트: 템플릿 없이 한 칸 (와이어프레임 '월간 테스트' 학습4)
const FREE_FIELD = {
  label: '1. 주장, 이유, 사례 작성하기',
  placeholder: '핵심 주장, 이유, 사례를 스스로 정리해서 적어 보아요.',
};

/**
 * STEP 4 생각 구조화하기
 * - 핵심 주장, 이유, 사례 3칸을 모두 채워야 다음 단계로 갈 수 있어요. (칸마다 20~200자)
 * - 월간 테스트는 템플릿 없이 한 칸에 다 써요. (60~600자, 임시)
 */
export default function Step4Structure() {
  const { freeStructure } = useLearningFlow();
  return freeStructure ? <Step4Free /> : <Step4Template />;
}

// STEP 4 답변을 저장하고 STEP 5로 (3칸·한 칸 공통)
function useStep4Submit() {
  const { goToStep } = useLearningFlow();
  const setStep4 = useLearningStore((state) => state.setStep4);
  const setPresentationSituation = useLearningStore((state) => state.setPresentationSituation);
  const { submitStep, ...rest } = useStepSubmit();

  const submitStep4 = (answer: Step4Answer) =>
    submitStep(
      async (sessionId) => {
        const body = 'text' in answer ? { content: answer.text } : answer;
        // STEP 5가 바로 완성된 화면으로 나오게 발표 상황도 같이 받아와요
        const [, situation] = await Promise.all([saveStep4(sessionId, body), fetchPresentationSituation(sessionId)]);
        return situation;
      },
      (situation) => {
        setStep4(answer);
        setPresentationSituation(situation);
        goToStep(5);
      },
    );

  return { ...rest, submitStep4 };
}

function Step4Template() {
  const saved = useLearningStore((state) => state.step4); // 뒤로 돌아왔을 때 전에 쓴 답변
  const { submitting, errorMessage, clearError, submitStep4 } = useStep4Submit();

  const [answers, setAnswers] = useState<Step4Answers>(saved && 'claim' in saved ? saved : EMPTY);
  // 칸 밖을 한 번이라도 누른 칸 (글자 수 부족 안내는 그 뒤에만 보여줘요)
  const [touched, setTouched] = useState<Record<FieldKey, boolean>>({ claim: false, reason: false, example: false });

  const checks = {
    claim: validateInput(answers.claim, INPUT_RULES.step4),
    reason: validateInput(answers.reason, INPUT_RULES.step4),
    example: validateInput(answers.example, INPUT_RULES.step4),
  };
  const canGoNext = Object.values(checks).every((check) => check.isValid);

  const handleNext = () =>
    submitStep4({
      claim: answers.claim.trim(),
      reason: answers.reason.trim(),
      example: answers.example.trim(),
    });

  return (
    <>
      <div className={stepStyles.content}>
        <Step4Guide>지금까지 생각한 내용을 상대방이 이해하기 쉽게 정리해 볼까요?</Step4Guide>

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
        <Button disabled={!canGoNext || submitting} onClick={handleNext}>
          다음 단계
        </Button>
      </StepFooter>

      <ErrorModal message={errorMessage} onClose={clearError} />
    </>
  );
}

function Step4Free() {
  const saved = useLearningStore((state) => state.step4);
  const { submitting, errorMessage, clearError, submitStep4 } = useStep4Submit();
  const [text, setText] = useState(saved && 'text' in saved ? saved.text : '');
  const [touched, setTouched] = useState(false);
  const check = validateInput(text, INPUT_RULES.step4Free);

  const handleNext = () => submitStep4({ text: text.trim() });

  return (
    <>
      <div className={stepStyles.content}>
        <Step4Guide>{'월간 테스트에선 템플릿이 제공되지 않아요!\n스스로 정리해서 한 칸에 작성해 볼까요?'}</Step4Guide>

        <div className={styles.fields}>
          <div className={stepStyles.field}>
            <label htmlFor="step4-free" className={styles.label}>
              {FREE_FIELD.label}
            </label>
            <TextArea
              id="step4-free"
              height={80}
              autoHeight
              value={text}
              onChange={(e) => setText(e.target.value)}
              onBlur={() => setTouched(true)}
              placeholder={FREE_FIELD.placeholder}
              maxLength={INPUT_RULES.step4Free.max}
              showCount
              errorMessage={getVisibleMessage(check, touched)}
            />
          </div>
        </div>
      </div>

      <StepFooter>
        <Button disabled={!check.isValid || submitting} onClick={handleNext}>
          다음 단계
        </Button>
      </StepFooter>

      <ErrorModal message={errorMessage} onClose={clearError} />
    </>
  );
}

// STEP 제목 + 텍티 말풍선 + '*핵심 주장, 이유, 사례를 각각 작성해 보세요.'
function Step4Guide({ children }: { children: string }) {
  return (
    <>
      <StepTitle step={4} title="생각 구조화하기" />
      <div className={styles.guide}>
        <SpeechBubble variant="large">{children}</SpeechBubble>
        <p className={styles.notice}>
          *<strong>핵심 주장, 이유, 사례를 각각 작성해 보세요.</strong>
        </p>
      </div>
    </>
  );
}
