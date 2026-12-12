import { useCallback, useEffect, useRef, useState } from 'react';

export const MAX_RECORDING_SECONDS = 60; // 기능명세서: 말하기는 60초가 되면 자동 종료

/**
 * 브라우저 마이크로 녹음하는 훅
 * - start(): 마이크 권한을 묻고 녹음 시작 (권한을 거절하면 에러가 나요)
 * - stop(): 녹음 끝내기. 60초가 되면 자동으로 끝나요.
 * - 녹음이 끝나면 onFinish(녹음 파일)를 불러요. 이 파일을 나중에 백엔드 STT API로 보내요.
 */
export function useVoiceRecorder(onFinish: (audio: Blob) => void) {
  const [isRecording, setIsRecording] = useState(false);
  const [seconds, setSeconds] = useState(0); // 녹음한 시간 (초)

  const recorderRef = useRef<MediaRecorder | null>(null);
  const timersRef = useRef<number[]>([]);
  const onFinishRef = useRef(onFinish);

  // 항상 최신 onFinish를 부르도록 저장
  useEffect(() => {
    onFinishRef.current = onFinish;
  });

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const stop = useCallback(() => {
    if (recorderRef.current?.state === 'recording') recorderRef.current.stop();
  }, []);

  const start = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);
    const chunks: Blob[] = [];

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };
    recorder.onstop = () => {
      stream.getTracks().forEach((track) => track.stop()); // 마이크 끄기
      clearTimers();
      setIsRecording(false);
      onFinishRef.current(new Blob(chunks, { type: recorder.mimeType }));
    };

    recorderRef.current = recorder;
    recorder.start();
    setSeconds(0);
    setIsRecording(true);

    // 화면에 보여줄 시간 (0.2초마다 갱신) + 정확히 60초에 자동 종료
    const startedAt = Date.now();
    const tick = window.setInterval(() => {
      setSeconds(Math.min(Math.floor((Date.now() - startedAt) / 1000), MAX_RECORDING_SECONDS));
    }, 200);
    const autoStop = window.setTimeout(stop, MAX_RECORDING_SECONDS * 1000);
    timersRef.current = [tick, autoStop];
  };

  // 녹음 중에 화면을 나가면 마이크를 끄고 결과는 버려요
  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      const recorder = recorderRef.current;
      if (recorder?.state === 'recording') {
        recorder.onstop = null;
        recorder.stream.getTracks().forEach((track) => track.stop());
        recorder.stop();
      }
    };
  }, []);

  return { isRecording, seconds, start, stop };
}
