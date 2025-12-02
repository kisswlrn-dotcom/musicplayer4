import { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [current, setCurrent] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0); // 시크바 상태
  const audioRef = useRef();

  const playlist = [
    {
      title: "Charlie Puth - Dangerously",
      file: "charlie_puth_dangerously.mp3",
    },
    {
      title: "Panic! At the Disco - High Hopes",
      file: "Panic_At_the_Disco-High_Hopes.mp3",
    },
    {
      title: "Post Malone - Sunflower",
      file: "Post_Malone-Sunflower_ft.Swae_Lee.mp3",
    },
  ];

  // 곡 선택
  const playMusic = (track) => {
    if (!audioRef.current) return;

    audioRef.current.src = `/assets/${track.file}`;
    audioRef.current.play().then(() => {
      setCurrent(track);
      setIsPlaying(true);
    });
  };

  // 재생 / 정지
  const togglePlay = () => {
    if (!audioRef.current || !audioRef.current.src) return;

    if (audioRef.current.paused) {
      audioRef.current.play();
      setIsPlaying(true);
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  // 시크바 업데이트 이벤트
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      setProgress((audio.currentTime / audio.duration) * 100 || 0);
    };

    audio.addEventListener("timeupdate", updateProgress);
    return () => audio.removeEventListener("timeupdate", updateProgress);
  }, []);

  // 시크바 드래그 시 실행
  const handleSeek = (e) => {
    const audio = audioRef.current;
    const value = e.target.value;

    audio.currentTime = (audio.duration * value) / 100;
    setProgress(value);
  };

  // 다음 / 이전 곡
  const nextMusic = () => {
    const idx = playlist.findIndex((t) => t.file === current?.file);
    const next = (idx + 1) % playlist.length;
    playMusic(playlist[next]);
  };

  const prevMusic = () => {
    const idx = playlist.findIndex((t) => t.file === current?.file);
    const prev = idx === 0 ? playlist.length - 1 : idx - 1;
    playMusic(playlist[prev]);
  };

  return (
    <div className="app-container">
      <div className="player">
        <h2 className="title">
          {current ? `재생 중: ${current.title}` : "노래 선택해주세요"}
        </h2>

        {/* 시크바 */}
        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          className="seekbar"
          onChange={handleSeek}
        />

        {/* 컨트롤러 */}
        <div className="controls">
          <button onClick={prevMusic}>⏮</button>
          <button onClick={togglePlay}>{isPlaying ? "⏸" : "▶"}</button>
          <button onClick={nextMusic}>⏭</button>
        </div>

        {/* 플레이리스트 */}
        <ul className="playlist">
          {playlist.map((track) => (
            <li
              key={track.file}
              className={current?.file === track.file ? "active" : ""}
              onClick={() => playMusic(track)}
            >
              {track.title}
            </li>
          ))}
        </ul>

        <audio ref={audioRef}></audio>
      </div>
    </div>
  );
}

export default App;
