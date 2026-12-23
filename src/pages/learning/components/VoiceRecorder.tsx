import Icon from '../../../components/common/Icon';
import micIcon from '../../../assets/icons/ic-voice.svg';
import styles from './VoiceRecorder.module.css';

interface VoiceRecorderProps {
  isRecording: boolean;
  isWaiting: boolean; // 녹음이 끝나고 글자로 바꾸는 중
  seconds: number;
  onStart: () => void;
  onStop: () => void;
}

const formatTime = (seconds: number) =>
  `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

/**
 * STEP 5 말하기 녹음 영역
 * - 녹음 전: 마이크 버튼
 * - 녹음 중(글자 변환 중 포함): 움직이는 막대 + 시간. 막대를 누르면 녹음이 끝나요.
 */
export default function VoiceRecorder({ isRecording, isWaiting, seconds, onStart, onStop }: VoiceRecorderProps) {
  if (!isRecording && !isWaiting) {
    return (
      <div className={styles.idle}>
        <button type="button" className={styles.micButton} onClick={onStart} aria-label="녹음 시작">
          {/* 빛 번짐(filter)은 감싼 span에 줘야 아이콘 모양 밖으로 보여요 */}
          <span className={styles.micIcon}>
            <Icon src={micIcon} size={100} color="var(--violet-normal)" />
          </span>
        </button>
        <p className={styles.hint}>아이콘을 누르고 자유롭게 설명해보아요.</p>
      </div>
    );
  }

  return (
    <div className={styles.recording}>
      <button
        type="button"
        className={`${styles.wave} ${isRecording ? styles.moving : ''}`}
        onClick={onStop}
        disabled={!isRecording}
        aria-label="녹음 끝내기"
      >
        <span className={styles.bar1} />
        <span className={styles.bar2} />
        <span className={styles.bar3} />
        <span className={styles.bar4} />
        <span className={styles.bar5} />
      </button>
      <p className={styles.time}>{formatTime(seconds)}</p>
    </div>
  );
}
