// constants
const playPauseElement = document.getElementsByClassName("player__button")[0];
const videoElement = document.getElementsByClassName("player__video")[0];
const progressBarElement =
  document.getElementsByClassName("progress__filled")[0];
const progressElement = document.getElementsByClassName("progress")[0];
const skip10Prev = document.querySelector(`.player__button[data-skip="-10"]`);
const skip25Fwd = document.querySelector(`.player__button[data-skip="25"]`);
const volumeSliderElement =
  document.getElementsByClassName("player__slider")[0];
const speedSliderElement = document.getElementsByClassName("player__slider")[1];

// Event Handlers

const volumeSliderHandler = (event) => {
  const sliderValue = event.target.value;
  videoElement.volume = sliderValue;
};
const speedSliderHandler = (event) => {
  const sliderValue = event.target.value;
  videoElement.playbackRate = sliderValue;
};

const skipPrevHandler = (event) => {
  videoElement.currentTime = videoElement.currentTime - 10;
};
const skipFwdHandler = (event) => {
  videoElement.currentTime = videoElement.currentTime + 25;
};

const updateButton = (event) => {
  playPauseElement.textContent = event.type === "pause" ? "►" : "❚ ❚";
};

const playPauseClickEventHandler = (event) => {
  const method = videoElement.paused ? "play" : "pause";
  videoElement[method]();
};

const handleProgressBar = (event) => {
  const videoDuration = videoElement.duration;
  const currentTime = videoElement.currentTime;
  const progressPercentage = (currentTime / videoDuration) * 100;
  progressBarElement.style.flexBasis = progressPercentage + "%";
};

const scrub = (event) => {
  const offsetX = event.offsetX;
  const offsetWidth = progressElement.offsetWidth;
  const scrubTime = (offsetX / offsetWidth) * videoElement.duration;
  videoElement.currentTime = scrubTime;
};

//EventListners
volumeSliderElement.addEventListener("change", volumeSliderHandler);
speedSliderElement.addEventListener("change", speedSliderHandler);
volumeSliderElement.addEventListener("mousemove", volumeSliderHandler);
speedSliderElement.addEventListener("mousemove", speedSliderHandler);

playPauseElement.addEventListener("click", playPauseClickEventHandler);
videoElement.addEventListener("play", updateButton);
videoElement.addEventListener("pause", updateButton);
videoElement.addEventListener("click", playPauseClickEventHandler);
videoElement.addEventListener("timeupdate", handleProgressBar);

skip10Prev.addEventListener("click", skipPrevHandler);
skip25Fwd.addEventListener("click", skipFwdHandler);

let mousedown = false;
progressElement.addEventListener("click", scrub);
progressElement.addEventListener("mousemove", (e) => mousedown && scrub(e));
progressElement.addEventListener("mousedown", () => (mousedown = true));
progressElement.addEventListener("mouseup", () => (mousedown = false));
