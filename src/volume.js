const round2 = (n) => Math.round(n * 100) / 100;

function litersToGallons(l) {
  return round2(l * 0.264172);
}

function gallonsToLiters(gal) {
  return round2(gal * 3.78541);
}

module.exports = { litersToGallons, gallonsToLiters };
