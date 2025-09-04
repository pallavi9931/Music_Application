import React, { useRef, useState, useEffect } from "react";
import Controls from "./Controls";
import ProgressBar from "./ProgressBar";
import TrackList from "./TrackList";

export default function Player({ tracks }) {
  const audioRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [loop, setLoop] = useState(false);

  const currentTrack = tracks[currentIndex];


  // Events: loadedmetadata, timeupdate, ended
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onLoaded = () => setDuration(audio.duration || 0);
    const onTime = () => setCurrentTime(audio.currentTime);
    const onEnded = () => {
      if (loop) {
        audio.currentTime = 0;
        audio.play();
      } else {
        nextTrack();
      }
    };
     audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("ended", onEnded);
    };
  }, [currentIndex, loop]);
   useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    // load new track and autoplay if player was playing
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = currentTrack.src;
    audio.load();
    if (isPlaying) {
      const p = audio.play();
      if (p && p.catch) p.catch(() => setIsPlaying(false));
    }
    setCurrentTime(0);
  }, [currentIndex]);
    function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }

  function prevTrack() {
    setCurrentIndex((i) => (i - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
  }

  function nextTrack() {
    setCurrentIndex((i) => (i + 1) % tracks.length);
    setIsPlaying(true);
  }

  function seekTo(time) {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = time;
    setCurrentTime(time);
  }
   function selectTrack(index) {
    setCurrentIndex(index);
    setIsPlaying(true);
  }

  return (
    <div className="player">
      <div className="player-left">
        {currentTrack.cover ? (
          <img className="cover" src={currentTrack.cover} alt={currentTrack.title} />
        ) : (
          <div className="cover placeholder">No cover</div>
        )}

        <div className="meta">
          <h2 className="title">{currentTrack.title}</h2>
          <p className="artist">{currentTrack.artist}</p>
        </div>

        <audio ref={audioRef} src={currentTrack.src} preload="metadata" />
      </div>

      <div className="player-center">
        <ProgressBar
          currentTime={currentTime}
          duration={duration}
          onSeek={(t) => seekTo(t)}
          />
           <Controls
          isPlaying={isPlaying}
          onPlayPause={togglePlay}
          onPrev={prevTrack}
          onNext={nextTrack}
          volume={volume}
          setVolume={setVolume}
          loop={loop}
          setLoop={setLoop}
        />
      </div>
 <div className="player-right">
        <TrackList tracks={tracks} currentIndex={currentIndex} onSelect={selectTrack} />
      </div>
    </div>
  );
}