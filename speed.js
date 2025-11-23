// Paste this in Edge → Developer Tools → Console
// Works on JioCinema EPISODES (not Live)

(function() {
    const video = document.querySelector('video');
    if (!video) {
        console.log("Video not found");
        return;
    }

    // Change speed here
    video.playbackRate = 1.75; // set your speed (1.25, 1.5, 1.75, 2)

    // Optional: use keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'd') video.playbackRate += 0.25;  // speed up
        if (e.key === 's') video.playbackRate -= 0.25;  // slow down
        if (e.key === 'r') video.playbackRate = 1.0;    // reset
        console.log("Speed:", video.playbackRate);
    });

    console.log("Speed control loaded.");
})();
