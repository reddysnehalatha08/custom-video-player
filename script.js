const video = document.getElementById("video");
const playPauseBtn = document.getElementById("playPause");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const speed = document.getElementById("speed");
const fullscreen = document.getElementById("fullscreen");


playPauseBtn.addEventListener("click", () => {
  if (video.paused) {
    video.play();
    playPauseBtn.textContent = "⏸";
  } else {
    video.pause();
    playPauseBtn.textContent = "▶";
  }
});


video.addEventListener("timeupdate", () => {
  const percent = (video.currentTime / video.duration) * 100;
  progress.value = percent;
});


progress.addEventListener("input", () => {
  video.currentTime = (progress.value / 100) * video.duration;
});



volume.addEventListener("input", () => {
  video.volume = volume.value;
});



speed.addEventListener("change", () => {
  video.playbackRate = speed.value;
});



fullscreen.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    video.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
});




const forward = document.getElementById("forward");
const backward = document.getElementById("backward");

forward.addEventListener("click", () => {
  video.currentTime += 10; 
});

backward.addEventListener("click", () => {
  video.currentTime -= 10; 
});



const seekIndicator = document.getElementById("seekIndicator");

function showSeek(text) {
  seekIndicator.textContent = text;
  seekIndicator.classList.add("show");

  setTimeout(() => {
    seekIndicator.classList.remove("show");
  }, 600);
}

forward.addEventListener("click", () => {
  video.currentTime += 10;
  showSeek("+10s");
});

backward.addEventListener("click", () => {
  video.currentTime -= 10;
  showSeek("-10s");
});








