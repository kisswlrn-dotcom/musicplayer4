import { useRef, useEffect } from "react";

export default function Player({
  tracks,
  currentIndex,
  setCurrentIndex,
  isPlaying,
  setIsPlaying,
}) {
  const audioRef = useRef(null);

  const togglePlay = () => {
    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    setCurrentIndex((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (isPlaying) audioRef.current.play();
  }, [currentIndex, isPlaying]);

  return (
    <div className="player">
      <h2>{tracks[currentIndex].title}</h2>
      <audio ref={audioRef} src={tracks[currentIndex].src}></audio>
      <div className="buttons">
        <button onClick={prevTrack}>⏮️</button>
        <button onClick={togglePlay}>{isPlaying ? "⏸️" : "▶️"}</button>
        <button onClick={nextTrack}>⏭️</button>
      </div>
    </div>
  );
}
