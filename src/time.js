const round2 = (n) => Math.round(n * 100) / 100;

function hoursToMinutes(h) {
  return h * 60;
}

function minutesToHours(m) {
  return round2(m / 60);
}

function minutesToSeconds(m) {
  return m * 60;
}

function secondsToMinutes(s) {
  return round2(s / 60);
}

module.exports = { hoursToMinutes, minutesToHours, minutesToSeconds, secondsToMinutes };
