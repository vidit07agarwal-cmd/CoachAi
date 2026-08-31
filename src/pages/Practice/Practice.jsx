import { useEffect, useState, useCallback, useMemo } from 'react';
import { LuVideo, LuMic } from 'react-icons/lu';
import Button from '../../components/Buttons/Button';
import CameraPreview, { CameraErrorNote } from '../../components/Camera';
import TranscriptPanel from '../../components/Transcript';
import { TelemetryPanel } from '../../components/Telemetry';
import { QuestionCard, RecordingControls, questionBank, getRandomQuestion } from '../../components/Practice';
import useMediaStream from '../../hooks/useMediaStream';
import useMicrophone from '../../hooks/useMicrophone';
import useMediaRecorder from '../../hooks/useMediaRecorder';
import useSpeechRecognition from '../../hooks/useSpeechRecognition';
import useInterviewTelemetry from '../../hooks/useInterviewTelemetry';
import useSettings from '../../hooks/useSettings';
import { useToast } from '../../context/ToastContext';
import { saveSessionResult, saveTranscript } from '../../services/storageService';
import { formatDuration } from '../../utils/formatters';
import { getItem, removeItem, STORAGE_KEYS } from '../../utils/storage';
import styles from './Practice.module.css';

export default function Practice() {
  const { settings } = useSettings();
  const { showToast } = useToast();

  const [currentQuestion, setCurrentQuestion] = useState(() => {
    const selected = getItem(STORAGE_KEYS.SELECTED_QUESTION, null);
    if (selected) {
      removeItem(STORAGE_KEYS.SELECTED_QUESTION);
      return selected;
    }
    return questionBank[0];
  });
  const [showCaptions, setShowCaptions] = useState(true);

  const camera = useMediaStream();
  const mic = useMicrophone();
  const recorder = useMediaRecorder();
  const speech = useSpeechRecognition();

  const telemetry = useInterviewTelemetry({
    transcript: speech.fullTranscript,
    elapsedSeconds: recorder.elapsedSeconds,
    isActive: recorder.isRecording,
    strictFillerDetection: settings.strictFillerDetection,
  });

  // Auto-enable camera + mic on mount, respecting user preferences from Settings.
  useEffect(() => {
    if (settings.autoEnableCamera) camera.enableCamera();
    if (settings.autoEnableMic) mic.enableMic();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const buildCombinedStream = useCallback(() => {
    const videoStream = camera.getStream();
    const micStream = mic.getStream();
    if (!videoStream) return null;

    const combined = new MediaStream();
    videoStream.getVideoTracks().forEach((track) => combined.addTrack(track));
    micStream?.getAudioTracks().forEach((track) => combined.addTrack(track));
    return combined;
  }, [camera, mic]);

  const handleStart = () => {
    const stream = buildCombinedStream();
    if (!stream) {
      showToast('Enable your camera to start recording.', 'error');
      return;
    }
    recorder.start(stream);
    speech.start();
  };

  const handlePause = () => {
    recorder.pause();
    speech.stop();
  };

  const handleResume = () => {
    recorder.resume();
    speech.start();
  };

  const handleStop = () => {
    recorder.stop();
    speech.stop();

    const session = {
      id: `sess_${Date.now()}`,
      date: new Date().toISOString(),
      question: currentQuestion.question,
      category: currentQuestion.category,
      difficulty: currentQuestion.difficulty,
      score: telemetry.confidenceScore ?? 0,
      durationSeconds: recorder.elapsedSeconds,
      wpm: telemetry.wpm,
      fillerCount: telemetry.fillerCount,
      starScore: telemetry.starScore,
    };
    saveSessionResult(session);
    saveTranscript(session.id, speech.fullTranscript);
    showToast('Session saved to your history.', 'success');
  };

  const handleRestart = () => {
    recorder.reset();
    speech.clear();
  };

  const handleNewQuestion = () => {
    setCurrentQuestion(getRandomQuestion(currentQuestion.id));
  };

  const elapsedLabel = useMemo(
    () => (settings.showTimer ? formatDuration(recorder.elapsedSeconds) : '––:––'),
    [recorder.elapsedSeconds, settings.showTimer]
  );

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Practice Studio</h1>
          <p className={styles.subtitle}>Speech analysis + live face tracking active</p>
        </div>
      </div>

      <div className={styles.layout}>
        <div className={styles.mainColumn}>
          <QuestionCard question={currentQuestion} onRefresh={handleNewQuestion} />

          <CameraPreview
            videoRef={camera.videoRef}
            isEnabled={camera.isEnabled}
            isLoading={camera.isLoading}
            error={camera.error}
            onDisableCamera={camera.disableCamera}
            onSwitchCamera={camera.switchCamera}
            canSwitchCamera={camera.devices.length > 1}
            showCaptions={showCaptions}
            onToggleCaptions={() => setShowCaptions((prev) => !prev)}
            isRecording={recorder.isRecording}
            elapsedLabel={elapsedLabel}
            liveTag={recorder.isRecording ? 'LIVE' : recorder.isPaused ? 'PAUSED' : ''}
            mirrored={settings.mirrorCameraPreview}
            overlay={
              showCaptions && (
                <TranscriptPanel
                  finalText={speech.finalText}
                  interimText={speech.interimText}
                  wordCount={telemetry.wordCount}
                  onClear={speech.clear}
                />
              )
            }
          >
            {!camera.isEnabled && !camera.isLoading && (
              <div className={styles.enableRow}>
                <Button variant="secondary" size="sm" icon={LuVideo} onClick={() => camera.enableCamera()}>
                  Enable Camera
                </Button>
              </div>
            )}
          </CameraPreview>

          <CameraErrorNote message={camera.error || mic.error || speech.error || recorder.error} />

          {!mic.isEnabled && (
            <div className={styles.micRow}>
              <Button variant="secondary" size="sm" icon={LuMic} onClick={mic.enableMic}>
                Enable Microphone
              </Button>
            </div>
          )}

          <RecordingControls
            status={recorder.status}
            onStart={handleStart}
            onPause={handlePause}
            onResume={handleResume}
            onStop={handleStop}
            onRestart={handleRestart}
            onDownload={recorder.download}
            disabled={!camera.isEnabled}
          />

          {recorder.recordedUrl && (
            <div className={styles.playbackCard}>
              <p className={styles.playbackLabel}>Your recording</p>
              <video src={recorder.recordedUrl} controls className={styles.playbackVideo} />
            </div>
          )}
        </div>

        <TelemetryPanel
          wpm={telemetry.wpm}
          fillerCount={telemetry.fillerCount}
          starScore={telemetry.starScore}
          faceAnalysis={telemetry.faceAnalysis}
          confidenceLabel={telemetry.confidenceLabel}
        />
      </div>
    </div>
  );
}
