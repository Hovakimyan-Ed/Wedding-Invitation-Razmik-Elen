if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);


const body = document.body;
const html = document.documentElement; 
const music = document.getElementById('bg-music');
const sealBtn = document.querySelector('.wax-seal');
const audioBtn = document.getElementById('audio-toggle');

let isPlaying = false; 

const iconPlaying = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
  </svg>
`;

const iconMuted = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
    <line x1="23" y1="9" x2="17" y2="15"></line>
    <line x1="17" y1="9" x2="23" y2="15"></line>
  </svg>
`;

sealBtn.addEventListener('click', function() {
  if (!body.classList.contains('opened')) {
    body.classList.add('opened');
    
    music.play().then(() => {
      isPlaying = true;
      audioBtn.innerHTML = iconPlaying;
    }).catch(error => {
      console.log("Audio playback was prevented by the browser:", error);
      isPlaying = false;
      audioBtn.innerHTML = iconMuted;
    });
    
    body.style.overflow = 'visible'; 
    html.style.overflow = 'visible'; 
  }
});

audioBtn.addEventListener('click', function() {
  if (isPlaying) {
    music.pause();
    audioBtn.innerHTML = iconMuted; 
  } else {
    music.play().then(() => {
      audioBtn.innerHTML = iconPlaying;
    }).catch(error => {
      console.log("Audio resume failed:", error);
    });
  }
  
  isPlaying = !isPlaying;
});


(function() {
  const bgImg = new Image();
  bgImg.src = 'background_image.jpg';

  function applyFit() {
    if (!bgImg.naturalWidth) return;
    const imageRatio = bgImg.naturalWidth / bgImg.naturalHeight;
    const viewportRatio = window.innerWidth / window.innerHeight;

    if (viewportRatio > imageRatio) {
      document.body.classList.add('letterbox');
    } else {
      document.body.classList.remove('letterbox');
    }
  }

  bgImg.onload = applyFit;
  window.addEventListener('resize', applyFit);
})();


const weddingDate = new Date("Oct 15, 2026 00:00:00").getTime();

const countdownInterval = setInterval(function() {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  if (distance < 0) {
    clearInterval(countdownInterval);
    document.getElementById("days").innerText = "00";
    document.getElementById("hours").innerText = "00";
    document.getElementById("minutes").innerText = "00";
    document.getElementById("seconds").innerText = "00";
    return;
  }

  const d = Math.floor(distance / (1000 * 60 * 60 * 24));
  const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = String(d).padStart(2, '0');
  document.getElementById("hours").innerText = String(h).padStart(2, '0');
  document.getElementById("minutes").innerText = String(m).padStart(2, '0');
  document.getElementById("seconds").innerText = String(s).padStart(2, '0');
  
}, 1000);