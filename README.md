# JioCinema Episode OUT Speed Controller (2x Default)

This script forces **JioCinema episodes** to play at **2x speed automatically** when executed inside the browser console (Edge/Chrome).  
Works only for **recorded episodes**.  
Does **not** work for **Live** Bigg Boss or sports streams.

---

## 🚀 Features
- Auto-sets playback speed to **2.0x OUT speed**
- Keyboard shortcuts for quick control
- Lightweight single-script usage

---

## 📌 How to Use
1. Open **Microsoft Edge** or **Google Chrome**
2. Go to **https://www.jiocinema.com**
3. Play any **Bigg Boss Kannada Episode** (not Live)
4. Press **F12** → open **Console**
5. Paste the code from `out-speed-2x.js`
6. Hit **Enter**

---

## ⌨️ Keyboard Shortcuts
- **D** → Increase speed by 0.25  
- **S** → Decrease speed by 0.25  
- **R** → Reset to **2.0x OUT speed**

---

## 📝 Script
Used inside `out-speed-2x.js`:

```javascript
(function() {
    const video = document.querySelector('video');
    if (!video) {
        console.log("Video not found");
        return;
    }

    // Default OUT speed → 2x
    video.playbackRate = 2.0;

    document.addEventListener('keydown', (e) => {
        if (e.key === 'd') video.playbackRate += 0.25;
        if (e.key === 's') video.playbackRate -= 0.25;
        if (e.key === 'r') video.playbackRate = 2.0;
        console.log("Speed:", video.playbackRate);
    });

    console.log("OUT Speed set: 2x");
})();
