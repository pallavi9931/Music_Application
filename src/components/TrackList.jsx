import React from "react";


export default function TrackList({ tracks, currentIndex, onSelect }) {
return (
<div className="tracklist">
<h3>Tracks</h3>
<ul>
{tracks.map((t, i) => (
<li
key={t.id}
className={i === currentIndex ? "active" : ""}
onClick={() => onSelect(i)}
>
<div className="track-name">{t.title}</div>
<div className="track-artist">{t.artist}</div>
</li>
))}
</ul>
</div>
);
}