const round2 = (n) => Math.round(n * 100) / 100;

function kcalToKj(kcal) {
  return round2(kcal * 4.184);
}

function kjToKcal(kj) {
  return round2(kj / 4.184);
}

module.exports = { kcalToKj, kjToKcal };
