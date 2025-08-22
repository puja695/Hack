// src/pages/ExercisesTab.jsx
import { useState, useEffect, useRef } from "react";
import Webcam from "react-webcam";
import * as poseDetection from "@tensorflow-models/pose-detection";
import * as tf from "@tensorflow/tfjs-core";
import "@tensorflow/tfjs-backend-webgl";
import api from "../api";

export default function ExercisesTab() {
  const [ex, setEx] = useState("Squats");
  const [feedback, setFeedback] = useState("Start your exercise!");
  const [reps, setReps] = useState(0);
  const [detector, setDetector] = useState(null);
  const [isCorrect, setIsCorrect] = useState(false);

  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  const phaseRef = useRef({
    squatDown: false,
    armUp: false,
    legUp: false,
    neckTilted: false,
  });

  // ✅ Force TensorFlow to WebGL
  useEffect(() => {
    let isMounted = true;
    (async () => {
      await tf.setBackend("webgl");
      await tf.ready();
      const det = await poseDetection.createDetector(
        poseDetection.SupportedModels.MoveNet,
        { modelType: "SinglePose.Lightning" }
      );
      if (isMounted) setDetector(det);
    })();
    return () => { isMounted = false; };
  }, []);

  // ✅ Loop detection
  useEffect(() => {
    if (!detector) return;
    const loop = async () => {
      await detectPose();
      rafRef.current = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(rafRef.current);
  }, [detector, ex]);

  // ✅ Pose Detection
  const detectPose = async () => {
    const cam = webcamRef.current;
    const canvas = canvasRef.current;
    if (!cam || !cam.video || cam.video.readyState !== 4) return;

    const poses = await detector.estimatePoses(cam.video, {
      maxPoses: 1,
      flipHorizontal: true,
    });

    if (!poses.length) {
      drawSkeleton([], canvas, false);
      setIsCorrect(false);
      return;
    }

    const kp = poses[0].keypoints;
    const correct = evaluateExercise(ex, kp);
    setIsCorrect(correct);
    drawSkeleton(kp, canvas, correct);
  };

  // ✅ Helper functions
  const get = (kp, name) => kp.find((k) => k.name === name);
  const ok = (p) => p && p.score > 0.45;

  const angle3 = (a, b, c) => {
    if (!ok(a) || !ok(b) || !ok(c)) return 180;
    const ab = { x: a.x - b.x, y: a.y - b.y };
    const cb = { x: c.x - b.x, y: c.y - b.y };
    const dot = ab.x * cb.x + ab.y * cb.y;
    const mag1 = Math.hypot(ab.x, ab.y);
    const mag2 = Math.hypot(cb.x, cb.y);
    return (Math.acos(dot / (mag1 * mag2 || 1)) * 180) / Math.PI;
  };

  // ✅ Exercise Evaluators (simplified for testing)
  const evaluateExercise = (exercise, kp) => {
    switch (exercise) {
      case "Squats": return checkSquats(kp);
      case "Arm Raises": return checkArmRaises(kp);
      default: return false;
    }
  };

  const checkSquats = (kp) => {
    const hip = get(kp, "left_hip");
    const knee = get(kp, "left_knee");
    const ankle = get(kp, "left_ankle");
    const kneeAngle = angle3(hip, knee, ankle);

    if (kneeAngle < 95 && !phaseRef.current.squatDown) {
      phaseRef.current.squatDown = true;
      setFeedback("⬇️ Good depth!");
    }
    if (kneeAngle > 155 && phaseRef.current.squatDown) {
      phaseRef.current.squatDown = false;
      setReps(r => r + 1);
      setFeedback("✅ Nice Squat!");
      return true;
    }
    return kneeAngle < 95;
  };

  const checkArmRaises = (kp) => {
    const shoulder = get(kp, "left_shoulder");
    const wrist = get(kp, "left_wrist");
    if (ok(shoulder) && ok(wrist)) {
      if (wrist.y < shoulder.y - 10 && !phaseRef.current.armUp) {
        phaseRef.current.armUp = true;
        setFeedback("🙌 Raised!");
      }
      if (wrist.y > shoulder.y + 20 && phaseRef.current.armUp) {
        phaseRef.current.armUp = false;
        setReps(r => r + 1);
        setFeedback("✅ Good rep!");
        return true;
      }
    }
    return false;
  };

  // ✅ Draw Skeleton
  const drawSkeleton = (keypoints, canvas, correct) => {
    if (!canvas || !webcamRef.current.video) return;
    const video = webcamRef.current.video;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    keypoints.forEach((p) => {
      if (p.score > 0.45) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 5, 0, 2 * Math.PI);
        ctx.fillStyle = correct ? "lime" : "red";
        ctx.fill();
      }
    });
  };

  return (
    <div className="flex justify-center items-center">
      <div className="grid md:grid-cols-2 gap-6 w-full max-w-6xl">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="font-semibold mb-4 text-pink-600">Select Exercise</h3>
          <select
            className="border p-2 w-full rounded"
            value={ex}
            onChange={(e) => {
              setEx(e.target.value);
              setReps(0);
              setFeedback("Ready!");
            }}
          >
            <option>Squats</option>
            <option>Arm Raises</option>
          </select>
          <p className="mt-3">🏆 Reps: <b>{reps}</b></p>
          <p className="text-sm text-gray-600">💡 {feedback}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="font-semibold mb-4 text-pink-600">AI Scanner</h3>
          <div className="relative">
            <Webcam
              ref={webcamRef}
              mirrored
              style={{ width: "100%", borderRadius: "0.75rem" }}
            />
            <canvas
              ref={canvasRef}
              className="absolute top-0 left-0"
              style={{ width: "100%", height: "100%" }}
            />
          </div>
          <div className="mt-2 text-sm">
            {isCorrect ? (
              <p className="text-green-600">✅ Correct!</p>
            ) : (
              <p className="text-red-500">❌ Adjust your form.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
