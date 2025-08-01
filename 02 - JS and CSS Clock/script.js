const hourElement = document.getElementsByClassName("hour-hand");
const minElement = document.getElementsByClassName("min-hand");
const secElement = document.getElementsByClassName("second-hand");
setInterval(() => {
  const hour = new Date().getHours();
  const min = new Date().getMinutes();
  const sec = new Date().getSeconds();
  const secDeg = 6 * sec + 90;
  const minDeg = 6 * (min + sec / 60) + 90;
  const hrDeg = 30 * (hour + min / 60 + sec / 3600) + 90;
  secElement[0].style.transform = `rotate(${secDeg}deg)`;
  minElement[0].style.transform = `rotate(${minDeg}deg)`;
  hourElement[0].style.transform = `rotate(${hrDeg}deg)`;
}, 1000);
