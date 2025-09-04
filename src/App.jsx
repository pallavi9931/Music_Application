import React from "react";
import Player from "./components/Player";
import tracks from "./data/tracks";


export default function App() {
return (
<div className="app">
<header className="app-header">
<h1>My React Music Player</h1>
</header>


<main className="app-main">
<Player tracks={tracks} />
</main>


<footer className="app-footer">
<small>Made with ❤️</small>
</footer>
</div>
);
}