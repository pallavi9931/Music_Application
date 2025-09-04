import React from "react";


export default function Controls({
isPlaying,
onPlayPause,
onPrev,
onNext,
volume,
setVolume,
loop,
setLoop
}) {
const formatVol = Math.round(volume * 100);
return (
<div className="controls">
<div className="buttons">
<button onClick={onPrev} title="Previous">⏮</button>
<button onClick={onPlayPause} title={isPlaying ? "Pause" : "Play"}>
{isPlaying ? "⏸" : "▶️"}
</button>
<button onClick={onNext} title="Next">⏭</button>
<button
onClick={() => setLoop((l) => !l)}
className={loop ? "active" : ""}
title="Loop"
>
🔁
</button>
</div>


<div className="volume">
<label>Vol {formatVol}%</label>
<input
type="range"
min={0}
max={1}
step={0.01}
value={volume}
onChange={(e) => setVolume(Number(e.target.value))}
/>
</div>
</div>
);
}