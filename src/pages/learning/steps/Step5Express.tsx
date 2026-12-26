import { useState } from 'react';
import { Navigate } from 'react-router';
import Button from '../../../components/common/Button';
import ErrorModal from '../../../components/common/ErrorModal';
import NoticeModal from '../../../components/common/NoticeModal';
import SpeechBubble from '../../../components/common/SpeechBubble';
import StepTitle from '../../../components/common/StepTitle';
import TextArea from '../../../components/common/TextArea';
import { submitStep5, transcribeAudio } from '../../../api/learning';
import { MOCK_STEP5_SITUATION } from '../../../api/mocks/learning';
import { useVoiceRecorder } from '../../../hooks/useVoiceRecorder';
import { useLearningFlow } from '../../../hooks/useLearningFlow';
import { useRefreshMe } from '../../../hooks/useRefreshMe';
import { useStepSubmit } from '../../../hooks/useStepSubmit';
import { useLearningStore, type ExpressMode } from '../../../stores/learningStore';
import { getVisibleMessage, validateInput, type ValidationResult } from '../../../utils/validateInput';
import { INPUT_RULES } from '../inputRules';
import ModeTabs from '../components/ModeTabs';
import StepFooter from '../components/StepFooter';
import VoiceRecorder from '../components/VoiceRecorder';
import stepStyles from './Step.module.css';
import styles from './Step5Express.module.css';

// 말하기 진행 상태: 녹음 전 → 녹음 중 → 글자로 바꾸는 중 → 완료(글자 수정 가능)
type SpeechStatus = 'idle' | 'recording' | 'transcribing' | 'done';
// 오류 모달: retry = 잠시 기다려 주세요(자동 재시도 중), rerecord = 다시 녹음해 주세요
type ErrorModal = 'retry' | 'rerecord' | null;

const STT_MAX_ATTEMPTS = 2; // 기능명세서: STT 오류 시 재시도, 2번 실패하면 재녹음

/**
 * STEP 5 내 생각 표현하기
 * - 말하기(최대 60초 녹음 → 글자로 바꿔서 보여주고 고칠 수 있음) 또는 글쓰기(70~500자) 중 하나
 * - 말하기 글자를 그대로 두면 글자 수 검사 없이 통과, 고치면 글쓰기와 같은 기준으로 검사
 * - 발표 상황은 STEP 4 '다음 단계'에서 미리 받아와요. 주간·월간 테스트는 아직 임시 문장이에요. TODO(API 연동)
 */
export default function Step5Express() {
  const { mode: learningMode, basePath, goToFeedback } = useLearningFlow();
  const saved = useLearningStore((state) => state.step5); // 뒤로 돌아왔을 때 전에 쓴 답변
  const receivedSituation = useLearningStore((state) => state.presentationSituation);
  const setStep5 = useLearningStore((state) => state.setStep5);
  const { submitting, errorMessage, clearError, submitStep } = useStepSubmit();
  const refreshMe = useRefreshMe();

  const savedWriting = saved?.mode === 'WRITING' ? saved.text : '';
  const savedSpeech = saved?.mode === 'SPEAKING' ? saved.text : '';

  const [mode, setMode] = useState<ExpressMode>(saved?.mode ?? 'SPEAKING');

  // 글쓰기
  const [writing, setWriting] = useState(savedWriting);
  const [writingTouched, setWritingTouched] = useState(false);

  // 말하기
  const [speechStatus, setSpeechStatus] = useState<SpeechStatus>(savedSpeech ? 'done' : 'idle');
  const [sttText, setSttText] = useState(savedSpeech); // 처음 받은 글자 (고쳤는지 비교용)
  const [speech, setSpeech] = useState(savedSpeech); // 화면에 보이는(고칠 수 있는) 글자
  const [speechTouched, setSpeechTouched] = useState(false);
  const [errorModal, setErrorModal] = useState<ErrorModal>(null);

  // 녹음 파일을 글자로 바꾸기 (실패하면 한 번 더, 그래도 실패하면 재녹음 안내)
  const transcribe = async (audio: Blob) => {
    setSpeechStatus('transcribing');
    for (let attempt = 1; attempt <= STT_MAX_ATTEMPTS; attempt++) {
      try {
        const text = await transcribeAudio(audio);
        setErrorModal(null);
        if (text.trim().length === 0) break; // 말소리가 없었음 → 재녹음
        setSttText(text);
        setSpeech(text);
        setSpeechTouched(false);
        setSpeechStatus('done');
        return;
      } catch {
        if (attempt < STT_MAX_ATTEMPTS) setErrorModal('retry');
      }
    }
    setErrorModal('rerecord');
    setSpeechStatus('idle');
  };

  const recorder = useVoiceRecorder(transcribe);

  const handleStartRecording = async () => {
    try {
      await recorder.start();
      setSpeechStatus('recording');
    } catch {
      // 마이크 권한을 거절했거나 마이크가 없음
      setErrorModal('rerecord');
    }
  };

  // 검사
  const writingCheck = validateInput(writing, INPUT_RULES.step5);
  const isSpeechEdited = speech !== sttText;
  const speechCheck: ValidationResult = isSpeechEdited
    ? validateInput(speech, INPUT_RULES.step5)
    : { isValid: speech.trim().length > 0, message: null, isTooShort: false };

  const canSubmit = mode === 'WRITING' ? writingCheck.isValid : speechStatus === 'done' && speechCheck.isValid;
  const isBusy = speechStatus === 'recording' || speechStatus === 'transcribing';

  const situation = learningMode === 'LEARNING' ? receivedSituation : MOCK_STEP5_SITUATION;
  // 발표 상황을 아직 받지 않았으면 STEP 4부터
  if (situation === null) return <Navigate to={`${basePath}/4`} replace />;

  const handleSubmit = () => {
    const text = (mode === 'WRITING' ? writing : speech).trim();
    submitStep(
      async (sessionId) => {
        await submitStep5(sessionId, {
          mode,
          writing: mode === 'WRITING' ? text : null,
          speechText: mode === 'SPEAKING' ? text : null,
        });
        // 제출하면 연속 학습일이 올라가서 다시 받아요. 못 받으면 이전 숫자로 두고 피드백은 그대로 진행해요.
        refreshMe().catch(() => {});
      },
      () => {
        setStep5({ mode, text });
        goToFeedback(); // 피드백 요청은 피드백 화면에서 해요 (로딩 화면을 보여주려고)
      },
    );
  };

  return (
    <>
      <div className={stepStyles.content}>
        <StepTitle
          step={5}
          title="내 생각 표현하기"
          description="앞서 정리한 생각을 바탕으로 직접 말하거나 글을 작성해 보세요."
        />

        <div className={styles.body}>
          <ModeTabs value={mode} onChange={setMode} disabled={isBusy || submitting} />

          <div className={styles.situation}>
            <p className={styles.situationLabel}>오늘의 발표 상황</p>
            <SpeechBubble variant="large">{situation}</SpeechBubble>
          </div>

          {mode === 'WRITING' && (
            <TextArea
              aria-label="나의 글"
              height={60}
              autoHeight
              value={writing}
              onChange={(e) => setWriting(e.target.value)}
              onBlur={() => setWritingTouched(true)}
              placeholder="자유롭게 자신의 의견을 설명해 보아요."
              maxLength={INPUT_RULES.step5.max}
              showCount
              errorMessage={getVisibleMessage(writingCheck, writingTouched)}
            />
          )}

          {mode === 'SPEAKING' && speechStatus !== 'done' && (
            <div className={styles.recorderArea}>
              <VoiceRecorder
                isRecording={recorder.isRecording}
                isWaiting={speechStatus === 'transcribing'}
                seconds={recorder.seconds}
                onStart={handleStartRecording}
                onStop={recorder.stop}
              />
            </div>
          )}

          {mode === 'SPEAKING' && speechStatus === 'done' && (
            <TextArea
              aria-label="말한 내용"
              height={60}
              autoHeight
              header={
                <p className={styles.sttHeader}>
                  <strong>피드백 받기 전!</strong>
                  <span>오타가 있거나 틀린 부분은 수정해주세요.</span>
                </p>
              }
              value={speech}
              onChange={(e) => setSpeech(e.target.value)}
              onBlur={() => setSpeechTouched(true)}
              maxLength={INPUT_RULES.step5.max}
              showCount
              errorMessage={getVisibleMessage(speechCheck, speechTouched)}
            />
          )}
        </div>
      </div>

      <StepFooter>
        <Button disabled={!canSubmit || submitting} onClick={handleSubmit}>
          텍티에게 AI 피드백 받기
        </Button>
      </StepFooter>

      <ErrorModal message={errorMessage} onClose={clearError} />

      <NoticeModal open={errorModal === 'retry'} title={'오류가 발생했어요!\n잠시 기다려주세요.'} />
      <NoticeModal
        open={errorModal === 'rerecord'}
        title={'오류가 발생했어요!\n다시 녹음해주세요.'}
        onClose={() => setErrorModal(null)}
      />
    </>
  );
}
