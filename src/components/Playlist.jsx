export default function Playlist({
  tracks,
  currentIndex,
  setCurrentIndex,
  setIsPlaying,
}) {
  return (
    <ul className="playlist">
      {tracks.map((track, index) => (
        <li
          key={track.id}
          onClick={() => {
            setCurrentIndex(index);
            setIsPlaying(true);
          }}
          style={{
            fontWeight: index === currentIndex ? "bold" : "normal",
            cursor: "pointer",
          }}
        >
          {track.title}
        </li>
      ))}
    </ul>
  );
}
