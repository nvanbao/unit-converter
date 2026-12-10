const round2 = (n) => Math.round(n * 100) / 100;

function kgToLb(kg) {
  return round2(kg * 2.20462);
}

function lbToKg(lb) {
  return round2(lb / 2.20462);
}

module.exports = { kgToLb, lbToKg };
