import React from "react";


function formatTime(t = 0) {
const sec = Math.floor(t % 60).toString().padStart(2, "0");
const min = Math.floor(t / 60).toString().padStart(2, "0");
return `${min}:${sec}`;
}


export default function ProgressBar({ currentTime, duration, onSeek }) {
const percent = duration ? (currentTime / duration) * 100 : 0;


function handleClick(e) {
const rect = e.currentTarget.getBoundingClientRect();
const x = e.clientX - rect.left;
const ratio = Math.max(0, Math.min(1, x / rect.width));
onSeek(ratio * duration);
}
return (
<div className="progress-wrapper">
<div className="time left">{formatTime(currentTime)}</div>
<div className="progress" onClick={handleClick} role="progressbar" aria-valuenow={percent}>
<div className="progress-filled" style={{ width: `${percent}%` }} />
</div>
<div className="time right">{formatTime(duration)}</div>
</div>
);
}