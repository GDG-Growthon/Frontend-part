import { useEffect, useRef, useState } from 'react';
import Button from '../../../components/common/Button';
import ErrorModal from '../../../components/common/ErrorModal';
import SpeechBubble from '../../../components/common/SpeechBubble';
import StepTitle from '../../../components/common/StepTitle';
import TextArea from '../../../components/common/TextArea';
import { createStep3Question, saveStep2 } from '../../../api/learning';
import { SYSTEM_QUESTIONS, type SystemQuestion } from '../../../api/mocks/learning';
import { useLearningFlow } from '../../../hooks/useLearningFlow';
import { useStepSubmit } from '../../../hooks/useStepSubmit';
import { useLearningStore, type Step2Answers } from '../../../stores/learningStore';
import { getVisibleMessage, validateInput } from '../../../utils/validateInput';
import { INPUT_RULES } from '../inputRules';
import QuestionBottomSheet from '../components/QuestionBottomSheet';
import StepFooter from '../components/StepFooter';
import stepStyles from './Step.module.css';
import styles from './Step2Question.module.css';

// 화면에 차례로 나타나는 4개 구역
// 1: 질문 1  →  2: 답변 1  →  3: 질문 2(고르기)  →  4: 답변 2
type Section = 1 | 2 | 3 | 4;

// 질문 2 고르기 말풍선이 나타난 뒤 바텀시트를 자동으로 띄우기까지 기다리는 시간 (말풍선 읽을 시간)
const AUTO_OPEN_SHEET_DELAY_MS = 1000;

const findSystemQuestion = (text: string) => SYSTEM_QUESTIONS.find((question) => question.text === text) ?? null;

/**
 * STEP 2 스스로 질문하고 답하기
 * - 질문 1: 직접 쓰거나 "질문 보기"에서 고름 (고르면 수정 불가)
 * - 질문 2: "질문 보기"에서 고름 (질문 1로 고른 질문은 비활성화)
 * - 칸을 다 쓰고 칸 밖을 누르면 다음 말풍선과 칸이 나타나요.
 * - 월간 테스트: '질문 보기' 없이 질문 2개를 모두 직접 만들어요. (와이어프레임 '월간 테스트' 학습2)
 */
export default function Step2Question() {
  const { canPickQuestion, goToStep } = useLearningFlow();
  const saved = useLearningStore((state) => state.step2); // 뒤로 돌아왔을 때 전에 쓴 답변
  const setStep2 = useLearningStore((state) => state.setStep2);
  const setAiQuestion = useLearningStore((state) => state.setAiQuestion);
  const { submitting, errorMessage, clearError, submitStep } = useStepSubmit();

  const [myQuestion, setMyQuestion] = useState(saved?.isQuestion1Mine ? saved.question1 : ''); // 질문 1을 직접 쓸 때
  const [pickedQuestion1, setPickedQuestion1] = useState<SystemQuestion | null>(
    saved && !saved.isQuestion1Mine ? findSystemQuestion(saved.question1) : null,
  ); // 질문 1을 고를 때
  const [answer1, setAnswer1] = useState(saved?.answer1 ?? '');
  const [question2, setQuestion2] = useState<SystemQuestion | null>(
    saved && !saved.isQuestion2Mine ? findSystemQuestion(saved.question2) : null,
  );
  const [myQuestion2, setMyQuestion2] = useState(saved?.isQuestion2Mine ? saved.question2 : ''); // 월간 테스트: 질문 2도 직접
  const [answer2, setAnswer2] = useState(saved?.answer2 ?? '');
  const [shownUntil, setShownUntil] = useState<Section>(saved ? 4 : 1); // 어디까지 보여줄지
  const [sheetOpen, setSheetOpen] = useState(false);
  // 칸 밖을 한 번이라도 누른 입력칸 (글자 수 부족 안내는 그 뒤에만 보여줘요)
  const [touched, setTouched] = useState({ myQuestion: false, answer1: false, myQuestion2: false, answer2: false });
  const markTouched = (field: keyof typeof touched) => setTouched((prev) => ({ ...prev, [field]: true }));

  const latestSectionRef = useRef<HTMLDivElement>(null); // 가장 최근에 나타난 구역
  const sheetEverOpenedRef = useRef(false); // 질문 2 구역에서 바텀시트가 한 번이라도 열렸는지

  const isQuestion1Picked = pickedQuestion1 !== null;
  const myQuestionCheck = validateInput(myQuestion, INPUT_RULES.step2Question);
  const answer1Check = validateInput(answer1, INPUT_RULES.step2Answer);
  const myQuestion2Check = validateInput(myQuestion2, INPUT_RULES.step2Question);
  const answer2Check = validateInput(answer2, INPUT_RULES.step2Answer);

  const isQuestion1Done = isQuestion1Picked || myQuestionCheck.isValid;
  const isQuestion2Done = canPickQuestion ? question2 !== null : myQuestion2Check.isValid;
  const canGoNext = isQuestion1Done && answer1Check.isValid && isQuestion2Done && answer2Check.isValid;

  // 새 구역이 나타나면 그 위치로 부드럽게 스크롤
  useEffect(() => {
    if (shownUntil === 1) return;
    latestSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [shownUntil]);

  // 질문 2 구역이 나타나면 잠시 뒤 바텀시트를 자동으로 띄워요 (처음 한 번만)
  // '질문 보기'를 눌러서 이미 열렸거나, 한 번 열었다 닫았으면 다시 띄우지 않아요.
  useEffect(() => {
    if (!canPickQuestion || shownUntil !== 3) return;
    if (sheetOpen) {
      sheetEverOpenedRef.current = true;
      return;
    }
    if (sheetEverOpenedRef.current) return;
    const timerId = window.setTimeout(() => setSheetOpen(true), AUTO_OPEN_SHEET_DELAY_MS);
    return () => window.clearTimeout(timerId);
  }, [canPickQuestion, shownUntil, sheetOpen]);

  // 다음 구역 보여주기 (이미 보이면 그대로)
  const showSection = (section: Section) => setShownUntil((prev) => (section > prev ? section : prev));

  // 바텀시트에서 고른 질문이 들어갈 자리: 질문 1을 아직 안 정했으면 질문 1, 아니면 질문 2
  const sheetTarget: 1 | 2 = shownUntil < 2 ? 1 : 2;

  const handleSelectQuestion = (question: SystemQuestion) => {
    if (sheetTarget === 1) {
      setPickedQuestion1(question);
      setMyQuestion('');
      showSection(2);
    } else {
      setQuestion2(question);
      showSection(4);
    }
    setSheetOpen(false);
  };

  const handleOpenSheet = () => {
    // 답변 1을 쓰는 중에 누르면 질문 2 구역까지 열고 질문 2를 고르게 해요
    if (shownUntil === 2 && answer1Check.isValid) showSection(3);
    setSheetOpen(true);
  };

  const handleNext = () => {
    const question2Text = canPickQuestion ? question2?.text : myQuestion2.trim();
    if (!question2Text) return;
    const answers: Step2Answers = {
      question1: isQuestion1Picked ? pickedQuestion1.text : myQuestion.trim(),
      isQuestion1Mine: !isQuestion1Picked,
      answer1: answer1.trim(),
      question2: question2Text,
      isQuestion2Mine: !canPickQuestion,
      answer2: answer2.trim(),
    };
    // 답변을 저장한 다음, 그 답변을 보고 AI가 만든 역질문까지 받아야 STEP 3으로 가요
    submitStep(
      async (sessionId) => {
        await saveStep2(sessionId, {
          myQuestion: answers.isQuestion1Mine ? answers.question1 : null,
          templateQ1: answers.isQuestion1Mine ? null : answers.question1,
          answer1: answers.answer1,
          templateQ2: answers.question2,
          answer2: answers.answer2,
        });
        return createStep3Question(sessionId);
      },
      (aiQuestion) => {
        setStep2(answers);
        if (aiQuestion !== null) setAiQuestion(aiQuestion);
        goToStep(3);
      },
    );
  };

  return (
    <>
      <div className={stepStyles.content}>
        <StepTitle step={2} title="스스로 질문하고 답하기" description="내 생각에 질문을 던져 생각을 확장해 보세요." />

        <div className={styles.sections}>
          {/* 1. 질문 1 */}
          <div className={styles.questionSection}>
            <SpeechBubble variant="wide">
              {canPickQuestion
                ? '이번엔 자신의 생각에 스스로 질문해보세요.\n질문이 떠오르지 않는다면, 질문 보기에서 선택해 보아요!'
                : '이번엔 자신의 생각에 스스로 질문해보세요.\n월간 테스트에선 질문을 선택할 수 없어요!'}
            </SpeechBubble>
            <div className={stepStyles.field}>
              {isQuestion1Picked ? (
                <>
                  <p className={stepStyles.fieldLabel}>선택한 질문</p>
                  <p className={styles.pickedQuestion}>{pickedQuestion1.text}</p>
                </>
              ) : (
                <>
                  <label htmlFor="step2-my-question" className={stepStyles.fieldLabel}>
                    나의 질문
                  </label>
                  <TextArea
                    id="step2-my-question"
                    height={47}
                    autoHeight
                    value={myQuestion}
                    onChange={(e) => setMyQuestion(e.target.value)}
                    onBlur={() => {
                      markTouched('myQuestion');
                      if (myQuestionCheck.isValid) showSection(2);
                    }}
                    placeholder="나만의 질문을 만들어 보아요."
                    maxLength={INPUT_RULES.step2Question.max}
                    showCount
                    errorMessage={getVisibleMessage(myQuestionCheck, touched.myQuestion)}
                  />
                </>
              )}
            </div>
          </div>

          {/* 2. 답변 1 */}
          {shownUntil >= 2 && (
            <div ref={shownUntil === 2 ? latestSectionRef : undefined} className={`${styles.answerSection} ${stepStyles.appear}`}>
              <SpeechBubble variant="wide">
                {isQuestion1Picked
                  ? '좋아요. 선택한 질문에 답변해 볼까요?\n정답은 없어요. 자유롭게 생각해 보아요.'
                  : '좋아요. 이제 자신이 만든 질문에 답변해 볼까요?\n정답은 없어요. 자유롭게 생각해 보아요.'}
              </SpeechBubble>
              <TextArea
                aria-label="질문 1에 대한 답변"
                height={47}
                autoHeight
                value={answer1}
                onChange={(e) => setAnswer1(e.target.value)}
                onBlur={() => {
                  markTouched('answer1');
                  if (answer1Check.isValid) showSection(3);
                }}
                placeholder={isQuestion1Picked ? '질문에 자유롭게 답변해 보아요.' : '내가 만든 질문에 자유롭게 답해 보아요.'}
                maxLength={INPUT_RULES.step2Answer.max}
                showCount
                errorMessage={getVisibleMessage(answer1Check, touched.answer1)}
              />
            </div>
          )}

          {/* 3. 질문 2 고르기 */}
          {shownUntil >= 3 && canPickQuestion && (
            <div ref={shownUntil === 3 ? latestSectionRef : undefined} className={`${styles.questionSection} ${stepStyles.appear}`}>
              <SpeechBubble variant="wide">
                그럼 이제 다른 질문 중에 답할 수 있을 거 같은 질문 하나를 골라볼까요?
              </SpeechBubble>
              <div className={stepStyles.field}>
                <p className={stepStyles.fieldLabel}>선택한 질문</p>
                {question2 ? (
                  <button type="button" className={styles.pickedQuestion} onClick={() => setSheetOpen(true)}>
                    {question2.text}
                  </button>
                ) : (
                  <button type="button" className={styles.emptyQuestion} onClick={() => setSheetOpen(true)}>
                    질문 보기에서 질문을 골라 보아요.
                  </button>
                )}
              </div>
            </div>
          )}

          {/* 3. 질문 2 직접 만들기 (월간 테스트) */}
          {shownUntil >= 3 && !canPickQuestion && (
            <div ref={shownUntil === 3 ? latestSectionRef : undefined} className={`${styles.questionSection} ${stepStyles.appear}`}>
              <SpeechBubble variant="wide">
                {'월간 테스트에선 두 번째 질문도 자신이 만들어야 해요!\n다시 한 번 만들어 볼까요?'}
              </SpeechBubble>
              <div className={stepStyles.field}>
                <label htmlFor="step2-my-question2" className={stepStyles.fieldLabel}>
                  나의 질문
                </label>
                <TextArea
                  id="step2-my-question2"
                  height={47}
                  autoHeight
                  value={myQuestion2}
                  onChange={(e) => setMyQuestion2(e.target.value)}
                  onBlur={() => {
                    markTouched('myQuestion2');
                    if (myQuestion2Check.isValid) showSection(4);
                  }}
                  placeholder="나만의 질문을 하나 더 만들어 보아요."
                  maxLength={INPUT_RULES.step2Question.max}
                  showCount
                  errorMessage={getVisibleMessage(myQuestion2Check, touched.myQuestion2)}
                />
              </div>
            </div>
          )}

          {/* 4. 답변 2 */}
          {shownUntil >= 4 && (
            <div ref={shownUntil === 4 ? latestSectionRef : undefined} className={`${styles.answerSection} ${stepStyles.appear}`}>
              <SpeechBubble variant="wide">거의 다 왔어요. 정답은 없으니 자유롭게 생각해 보아요.</SpeechBubble>
              <TextArea
                aria-label="질문 2에 대한 답변"
                height={47}
                autoHeight
                value={answer2}
                onChange={(e) => setAnswer2(e.target.value)}
                onBlur={() => markTouched('answer2')}
                placeholder="질문에 자유롭게 답변해 보아요."
                maxLength={INPUT_RULES.step2Answer.max}
                showCount
                errorMessage={getVisibleMessage(answer2Check, touched.answer2)}
              />
            </div>
          )}
        </div>
      </div>

      <StepFooter>
        {canPickQuestion && (
          <Button
            variant="text"
            className={styles.showQuestionsButton}
            // 누르는 순간 입력칸이 blur되면서 새 구역이 생겨 버튼 위치가 밀리는 걸 막아요
            onMouseDown={(e) => e.preventDefault()}
            onClick={handleOpenSheet}
          >
            질문 보기
          </Button>
        )}
        <Button disabled={!canGoNext || submitting} onClick={handleNext}>
          {submitting ? 'AI가 질문을 만들고 있어요...' : '다음 단계'}
        </Button>
      </StepFooter>

      <ErrorModal message={errorMessage} onClose={clearError} />

      <QuestionBottomSheet
        open={canPickQuestion && sheetOpen}
        questions={SYSTEM_QUESTIONS}
        disabledIds={sheetTarget === 2 && pickedQuestion1 ? [pickedQuestion1.id] : []}
        selectedId={sheetTarget === 1 ? (pickedQuestion1?.id ?? null) : (question2?.id ?? null)}
        onSelect={handleSelectQuestion}
        onClose={() => setSheetOpen(false)}
      />
    </>
  );
}
