import { useState, useEffect, useRef } from "react";

export default function ProgressBar({ tracks, currentIndex, isPlaying }) {
  const [progress, setProgress] = useState(0);
  const audioRef = useRef(new Audio(tracks[currentIndex].src));

  useEffect(() => {
    const audio = audioRef.current;
    audio.src = tracks[currentIndex].src;

    const updateProgress = () =>
      setProgress((audio.currentTime / audio.duration) * 100 || 0);

    audio.addEventListener("timeupdate", updateProgress);
    if (isPlaying) audio.play();

    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", updateProgress);
    };
  }, [currentIndex, isPlaying, tracks]);

  return (
    <div className="progress-bar">
      <div className="progress" style={{ width: `${progress}%` }}></div>
    </div>
  );
}
