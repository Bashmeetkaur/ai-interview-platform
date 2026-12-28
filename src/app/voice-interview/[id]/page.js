"use client";

import { useState, useRef, useEffect } from "react";

import { useParams, useRouter } from "next/navigation";

import {
  Typography,
  Stack,
  Chip,
} from "@mui/material";

import Navbar from "../../components/Navbar";
import PageContainer from "../../components/layout/PageContainer";
import GlassCard from "../../components/ui/GlassCard";
import GlowButton from "../../components/ui/GlowButton";
import AnimatedBackground from "../../components/ui/AnimatedBackground";

export default function VoiceInterviewPage() {

  const { id } = useParams();

  const router = useRouter();

  const [questionIndex, setQuestionIndex] = useState(0);

  const [questions, setQuestions] = useState([]);

  const [loading, setLoading] = useState(true);

  const [voiceAnswers, setVoiceAnswers] = useState([]);
  const [transcript, setTranscript] = useState("");
  
  const [audioBlob, setAudioBlob] = useState(null);   

  const [showResumeScreen, setShowResumeScreen] = useState(false);

  const [isListening, setIsListening] = useState(false);

  const [isSpeaking, setIsSpeaking] = useState(false);

  
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [isSaving, setIsSaving] = useState(false);


  const audioBlobRef = useRef(null);

  const recognitionRef = useRef(null);

  const mediaRecorderRef = useRef(null);

  const audioChunksRef = useRef([]);

  const transcriptRef = useRef("");
  const recordingSecondsRef = useRef(0);
  const recordingStartTimeRef = useRef(null);
  const audioStreamRef = useRef(null);
  const isStoppingRef = useRef(false);

  
  const timerIntervalRef = useRef(null);

  useEffect(() => {
    if (isListening) {
      // Start counting from the previously saved time.
      recordingStartTimeRef.current = Date.now();

      timerIntervalRef.current = setInterval(() => {
        const elapsedSeconds = Math.floor(
          (Date.now() - recordingStartTimeRef.current) / 1000
        );

        const totalSeconds =
          recordingSecondsRef.current + elapsedSeconds;

        setRecordingSeconds(totalSeconds);
      }, 250);
    } else {
      // Pause the timer and preserve elapsed time.
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }

      if (recordingStartTimeRef.current !== null) {
        const elapsedSeconds = Math.floor(
          (Date.now() - recordingStartTimeRef.current) / 1000
        );

        recordingSecondsRef.current += elapsedSeconds;
        recordingStartTimeRef.current = null;
        setRecordingSeconds(recordingSecondsRef.current);
      }
    }

    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    };
  }, [isListening]);



  // ==========================
  // Fetch Interview Questions
  // ==========================

  useEffect(() => {

    const fetchInterview = async () => {

      try {

        const token =
          localStorage.getItem("token");

        const res = await fetch(

          `${process.env.NEXT_PUBLIC_API_URL}/api/interviews/${id}`,

          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }

        );

        const data = await res.json();

      const fetchedQuestions =
        data.questions.map(q => q.question);

      setQuestions(fetchedQuestions);

      if (
        data.voiceAnswers &&
        data.voiceAnswers.length > 0
      ) {

        setVoiceAnswers(data.voiceAnswers);

        setQuestionIndex(
          Math.min(
            data.voiceAnswers.length,
            fetchedQuestions.length - 1
          )
        );

        if (data.voiceAnswers.length > 0) {
          setTranscript(
            data.voiceAnswers[data.voiceAnswers.length - 1].transcript
          );
        }

        if (data.status === "started") {

          setShowResumeScreen(true);

        }

      } else {

        setVoiceAnswers([]);

      }

      } catch (err) {

        console.error(err);

      } finally {

        setLoading(false);

      }

    };

    fetchInterview();

  }, [id]);

// ==========================
// AI Speaks Question
// ==========================

const speakQuestion = () => {

  if (!questions.length) return;

  const speech = new SpeechSynthesisUtterance(
    questions[questionIndex]
  );

  speech.rate = 1;
  speech.pitch = 1;
  speech.lang = "en-US";

  // ==========================
  // NEW CHANGE
  // AI started speaking
  // ==========================
  speech.onstart = () => {

    setIsSpeaking(true);

    setIsListening(false);

  };

  // ==========================
  // NEW CHANGE
  // AI finished speaking
  // ==========================
  speech.onend = () => {

    setIsSpeaking(false);

  };

  window.speechSynthesis.cancel();

  window.speechSynthesis.speak(speech);

};

  // ==========================
  // Speak whenever question changes
  // ==========================

  useEffect(() => {

  console.log("Audio Blob:", audioBlob);

  }, [audioBlob]);

  useEffect(() => {

    if (questions.length > 0) {

      speakQuestion();

    }

  }, [questionIndex, questions]);


  useEffect(() => {

  if (voiceAnswers[questionIndex]) {

    setTranscript(
      voiceAnswers[questionIndex].transcript
    );

  } else {

    setTranscript("");

  }

}, [questionIndex, voiceAnswers]);

  // ==========================
  // Start Recording
  // ==========================

  
const startRecording = async () => {
  if (isSpeaking || isListening || isStoppingRef.current) {
    return;
  }

  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Speech Recognition is not supported in this browser.");
    return;
  }

  try {
    // Get the microphone stream only once.
    let stream = audioStreamRef.current;

    if (!stream || !stream.active) {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      audioStreamRef.current = stream;
    }

    // Create the recorder only once for this question.
    let recorder = mediaRecorderRef.current;

    if (!recorder || recorder.state === "inactive") {
      recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });

        audioBlobRef.current = blob;
        setAudioBlob(blob);
      };
    }

    // Resume the existing recorder when it is paused.
    if (recorder.state === "paused") {
      recorder.resume();
    } else if (recorder.state === "inactive") {
      // Do not clear audioChunksRef here.
      // Earlier chunks must remain available.
      recorder.start();
    }

    // Start a fresh speech-recognition session.
    const recognition = new SpeechRecognition();

    recognitionRef.current = recognition;
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    let sessionFinalTranscript = "";

    recognition.onstart = () => {
      setIsListening(true);
    };
    recognition.onresult = (event) => {
      let interimTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const recognizedText = event.results[i][0].transcript.trim();

        if (event.results[i].isFinal) {
          sessionFinalTranscript += recognizedText + " ";
        } else {
          interimTranscript += recognizedText + " ";
        }
      }

      const combinedTranscript = [
        transcriptRef.current.trim(),
        sessionFinalTranscript.trim(),
        interimTranscript.trim(),
      ]
        .filter(Boolean)
        .join(" ");

      setTranscript(combinedTranscript);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
    };

    recognition.onend = () => {
    // Save this session's final transcript for the next session.
    if (sessionFinalTranscript.trim()) {
      const updatedTranscript = [
        transcriptRef.current.trim(),

        sessionFinalTranscript.trim(),
      ]
        .filter(Boolean)
        .join(" ");

      transcriptRef.current = updatedTranscript;
      setTranscript(updatedTranscript);
    }

    if (recognitionRef.current === recognition) {
      setIsListening(false);
    }
  };

    recognition.start();
  } catch (error) {
    console.error("Failed to start recording:", error);
    alert("Could not start recording. Please check microphone permission.");
  }
};


  // ==========================
  // Stop Recording
  // ==========================

  // const stopRecording = () => {

  //   recognitionRef.current?.stop();

  // };

  const stopRecording = () => {
    isStoppingRef.current = true;

    // Stop speech recognition for thi
    // s session.
    recognitionRef.current?.stop();

    const recorder = mediaRecorderRef.current;

    // Pause instead of stopping so the same recorder can resume.
    if (recorder && recorder.state === "recording") {
      recorder.pause();
    }

    setIsListening(false);
    isStoppingRef.current = false;
  };

  
const finalizeAudioRecording = () => {
  return new Promise((resolve, reject) => {
    const recorder = mediaRecorderRef.current;

    // No recorder exists.
    if (!recorder) {
      resolve(audioBlobRef.current);
      return;
    }

    // Audio is already finalized.
    if (recorder.state === "inactive") {
      resolve(audioBlobRef.current);
      return;
    }

    // Wait until the recorder finishes creating the audio.
    recorder.onstop = () => {
      const blob = new Blob(audioChunksRef.current, {
        type: recorder.mimeType || "audio/webm",
      });

      audioBlobRef.current = blob;
      setAudioBlob(blob);

      resolve(blob);
    };

    try {
      recorder.stop();
    } catch (error) {
      reject(error);
    }
  });
};


const uploadAudioToS3 = async (blob) => {

  if (!blob) {

    console.error("No audio blob available");

    return null;

  }

  try {

    const token =
      localStorage.getItem("token");

    const formData =
      new FormData();

    formData.append(
      "audio",
      blob,
      "recording.webm"
    );

    const response =
      await fetch(

        `${process.env.NEXT_PUBLIC_API_URL}/api/upload/audio`,

        {

          method: "POST",

          headers: {

            Authorization:
              `Bearer ${token}`,

          },

          body: formData,

        }

      );

    const data =
      await response.json();

    console.log(
      "S3 Upload:",
      data
    );

    console.log(
      "RETURNED AUDIO URL:",
      data.audioUrl
    );

    if (!response.ok) {

      console.error(
        "S3 upload failed:",
        data
      );

      return null;

    }

    return data.audioUrl;

  }

  catch (err) {

    console.error(
      "Audio upload error:",
      err
    );

    return null;

  }

};

  // ==========================
  // Save Current Transcript
  // ==========================

const saveCurrentTranscript = async () => {
  try {
    const token = localStorage.getItem("token");

    // CHANGE 1: Finalize the audio before uploading it.
    const finalizedBlob = await finalizeAudioRecording();

    // CHANGE 2: Read the latest transcript from the ref.
    const finalTranscript = transcriptRef.current.trim();

    // CHANGE 3: Validate that we have audio to upload.
    if (!finalizedBlob || finalizedBlob.size === 0) {
      console.error("No audio recording available to upload.");
      return null;
    }

    // Upload the finalized audio to S3.
    const audioUrl = await uploadAudioToS3(finalizedBlob);

    if (!audioUrl) {
      console.error("Audio upload failed");
      return null;
    }

    console.log("Audio URL received:", audioUrl);

    // Create the answer object.
    const currentVoiceAnswer = {
      question: questions[questionIndex],
      transcript: finalTranscript,
      audioUrl,
    };

    // Save the answer to the backend.
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/interviews/${id}/voice-answer`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(currentVoiceAnswer),
      }
    );

    const data = await response.json();

    console.log("Voice answer saved:", data);

    if (!response.ok) {
      console.error("Failed to save voice answer:", data);
      return null;
    }

    // Update frontend state.
    setVoiceAnswers((prev) => {
      const updated = [...prev];
      updated[questionIndex] = currentVoiceAnswer;
      return updated;
    });

    // Return the saved answer.
    return currentVoiceAnswer;
  } catch (err) {
    console.error("Failed to save voice answer:", err);
    return null;
  }
};

  // ==========================
  // Next Question
  // ==========================


const nextQuestion = async () => {
  const savedAnswer = await saveCurrentTranscript();

  if (!savedAnswer) {
    alert("Failed to save your answer. Please try again.");
    return;
  }

  if (questionIndex < questions.length - 1) {
    // Move to the next question.
    setQuestionIndex((prev) => prev + 1);

    // Reset transcript for the next question.
    setTranscript("");
    transcriptRef.current = "";

    // Reset audio data for the next question.
    setAudioBlob(null);
    audioBlobRef.current = null;
    audioChunksRef.current = [];

    // Prepare a fresh recorder for the next question.
    mediaRecorderRef.current = null;


    // Reset timer for the next question.
    recordingSecondsRef.current = 0;
    recordingStartTimeRef.current = null;
    setRecordingSeconds(0);
  }
};


const submitInterview = async () => {

  try {

    // Save the final answer first
    const savedAnswer =
      await saveCurrentTranscript();

    if (!savedAnswer) {

      alert(
        "Failed to save your final answer. Please try again."
      );

      return;

    }

    // IMPORTANT:
    // Create updated answers manually
    // because React state may not update immediately

    const updatedVoiceAnswers =
      [...voiceAnswers];

    updatedVoiceAnswers[
      questionIndex
    ] = savedAnswer;

    console.log(
      "Final Voice Answers:",
      updatedVoiceAnswers
    );

    const token =
      localStorage.getItem("token");

    const response =
      await fetch(

        `${process.env.NEXT_PUBLIC_API_URL}/api/interviews/${id}/submit`,

        {

          method: "POST",

          headers: {

            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${token}`,

          },

          body: JSON.stringify({

            interviewType:
              "voice",

            answers:
              updatedVoiceAnswers,

          }),

        }

      );

    const result =
      await response.json();

    console.log(
      "Submit result:",
      result
    );

    if (!response.ok) {

      console.error(
        "Submit failed:",
        result
      );

      alert(
        result.message ||
        "Failed to submit interview"
      );

      return;

    }

    router.push(
      `/results/${id}`
    );

  }

  catch (err) {

    console.error(
      "Submit interview error:",
      err
    );

  }

};

// requestAnimationFrame

const handleCancelInterview = async () => {

  const confirmCancel = confirm(
    "Are you sure you want to cancel this interview?"
  );

  if (!confirmCancel) return;

  try {

    const token = localStorage.getItem("token");

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/interviews/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await res.json();

    if (data.message) {

      alert("Interview cancelled");

      window.location.href = "/dashboard";

    }

  } catch (err) {

    console.error(err);

  }

};


  // ==========================
  // Loading Screen
  // ==========================

  if (loading) {

    return (

      <>

        <Navbar />

        <AnimatedBackground />

        <PageContainer>

          <GlassCard
            sx={{
              p: 5,
              maxWidth: 700,
              mx: "auto",
              textAlign: "center",
            }}
          >

            <Typography variant="h5">

              Loading Voice Interview...

            </Typography>

          </GlassCard>

        </PageContainer>

      </>

    );

  }

  // ==========================
  // UI
  // ==========================

  if (showResumeScreen) {

  return (
    <>
      <Navbar />
      <AnimatedBackground />
      <PageContainer>

        <GlassCard
          sx={{
            p:5,
            maxWidth:600,
            mx:"auto",
            textAlign:"center"
          }}
        >

          <Typography variant="h4">

            Resume Interview

          </Typography>

          <Typography mt={3}>

            Your previous voice interview
            was saved.

          </Typography>

          <Stack spacing={2} mt={5}>

          <GlowButton
            onClick={() =>
              setShowResumeScreen(false)
            }
          >
            Continue Interview
          </GlowButton>

          <GlowButton
            variant="outlined"
            onClick={handleCancelInterview}
          >
            Cancel Interview
          </GlowButton>

        </Stack>

        </GlassCard>

      </PageContainer>
    </>
  );

}

  return (

    <>

      <Navbar />

      <AnimatedBackground />

      <PageContainer>

        <GlassCard

          sx={{
            p: 4,
            maxWidth: 900,
            mx: "auto",
          }}

        >

          <Typography

            variant="h4"

            fontWeight={700}

          >

            AI Voice Interview

          </Typography>

            {/* ==========================
            NEW CHANGE
            Interview Status
            ========================== */}

            <Chip
                sx={{ mt: 2 }}
                color={
                    isListening
                        ? "success"
                        : isSpeaking
                        ? "warning"
                        : "primary"
                }
                label={
                    isListening
                        ? "🎤 Listening..."
                        : isSpeaking
                        ? "🤖 AI Asking Question..."
                        : "🎤 Ready to Answer"
                }
            />

          <Typography

            mt={4}

            variant="h6"

          >

            Question {questionIndex + 1}

          </Typography>

          <Typography

            mt={2}

            sx={{
              fontSize: 20,
              fontWeight: 600,
            }}

          >

            {questions[questionIndex]}

          </Typography>

                    
          <Typography
            mt={3}
            variant="h6"
            fontWeight={700}
          >
            Recording Time:{" "}
            {String(Math.floor(recordingSeconds / 60)).padStart(2, "0")}:
            {String(recordingSeconds % 60).padStart(2, "0")}
          </Typography>


          <Typography

            mt={5}

            variant="h6"

          >

            Live Transcript

          </Typography>

          <GlassCard

            sx={{
              mt: 2,
              minHeight: 180,
              p: 3,
            }}

          >

            <Typography>

              {transcript || "Start speaking..."}

            </Typography>

          </GlassCard>

          <Stack

            direction="row"

            spacing={2}

            mt={4}

            sx={{
                flexWrap: "wrap",
            }}

          >

          {/* ==========================
          NEW CHANGE
          Recording disabled while AI speaks
          ========================== */}

          <GlowButton

              onClick={startRecording}

              disabled={isSpeaking || isListening}

          >

              🎤 Start Recording

          </GlowButton>

          <GlowButton

            onClick={stopRecording}

            disabled={!isListening}
          >

            ⏹ Stop Recording

        </GlowButton>

        {/* ==========================
        NEW CHANGE
        Show Submit on last question
        ========================== */}

        {questionIndex === questions.length - 1 ? (

            <GlowButton

                onClick={submitInterview}

                disabled={isListening}

            >

                ✅ Submit Interview

            </GlowButton>

        ) : (

            <GlowButton

                onClick={nextQuestion}

                disabled={isListening}

            >

                Next Question →

            </GlowButton>

        )}

          </Stack>

        </GlassCard>

      </PageContainer>

    </>

  );

}