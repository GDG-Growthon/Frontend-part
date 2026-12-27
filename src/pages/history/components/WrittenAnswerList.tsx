import type { ReactNode } from 'react';
import type { WrittenAnswers } from '../../../types/history';
import styles from './WrittenAnswerList.module.css';

// 질문 = 파랑, 답변 = 보라, 나머지 글자 = 회색 (피그마 '직접 쓴 질문과 답변')
const Q = () => <span className={styles.question}>질문</span>;
const A = () => <span className={styles.answer}>답변</span>;

const STEP5_MODE_LABELS = { SPEAKING: '말하기', WRITING: '글쓰기' } as const;

// 기록 상세 '내가 작성한 내용' 탭: STEP 1~5에 쓴 답을 묶음별로 보여줘요 (피그마 482:14038)
export default function WrittenAnswerList({ answers }: { answers: WrittenAnswers }) {
  const { step1Thought, step2, step3, step4, step5 } = answers;

  return (
    <div className={styles.list}>
      <StepGroup step={1} title="주제 이해하기">
        <AnswerBox>{step1Thought}</AnswerBox>
      </StepGroup>

      {/* 내 질문을 만든 경우: 직접 쓴 질문 + 선택한 질문 / 못 만든 경우: 선택한 질문 두 개 / 월간 테스트: 직접 쓴 질문 두 개 */}
      <StepGroup step={2} title="질문하고 답하기">
        <Label>
          {step2.isQuestion1Mine ? '직접 쓴 ' : '선택한 '}
          <Q />과 <A />
        </Label>
        <AnswerBox>{step2.question1}</AnswerBox>
        <AnswerBox>{step2.answer1}</AnswerBox>
        <Label>
          {step2.isQuestion2Mine ? '직접 쓴 ' : '선택한 '}
          <Q />과 <A />
        </Label>
        <AnswerBox>{step2.question2}</AnswerBox>
        <AnswerBox>{step2.answer2}</AnswerBox>
      </StepGroup>

      <StepGroup step={3} title="직접 설명해보기">
        {step3.aiQuestion && (
          <>
            <Label>
              AI가 한 <Q />
            </Label>
            <AnswerBox>{step3.aiQuestion}</AnswerBox>
          </>
        )}
        <Label>
          <A />
        </Label>
        <AnswerBox>{step3.explanation}</AnswerBox>
      </StepGroup>

      {/* 월간 테스트는 템플릿 없이 한 칸 (피그마 월간 테스트 기록 511:14806) */}
      <StepGroup step={4} title="생각 구조화하기">
        {'text' in step4 ? (
          <AnswerBox>{step4.text}</AnswerBox>
        ) : (
          <>
            <Label green>주장</Label>
            <AnswerBox>{step4.claim}</AnswerBox>
            <Label green>이유</Label>
            <AnswerBox>{step4.reason}</AnswerBox>
            <Label green>사례</Label>
            <AnswerBox>{step4.example}</AnswerBox>
          </>
        )}
      </StepGroup>

      <StepGroup step={5} title="내 생각 표현하기" chip={STEP5_MODE_LABELS[step5.mode]}>
        <AnswerBox>{step5.text}</AnswerBox>
      </StepGroup>
    </div>
  );
}

interface StepGroupProps {
  step: number;
  title: string;
  chip?: string; // 오른쪽 초록 칩 (STEP 5 말하기/글쓰기)
  children: ReactNode;
}

function StepGroup({ step, title, chip, children }: StepGroupProps) {
  return (
    <section className={styles.group}>
      <div className={styles.groupHeader}>
        <span className={styles.stepBadge}>STEP {step}</span>
        <h3 className={styles.groupTitle}>{title}</h3>
        {chip && <span className={styles.modeChip}>{chip}</span>}
      </div>
      {children}
    </section>
  );
}

function Label({ green, children }: { green?: boolean; children: ReactNode }) {
  return <p className={`${styles.label} ${green ? styles.greenLabel : ''}`}>{children}</p>;
}

function AnswerBox({ children }: { children: ReactNode }) {
  return <p className={styles.answerBox}>{children}</p>;
}
