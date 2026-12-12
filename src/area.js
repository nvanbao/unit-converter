const round2 = (n) => Math.round(n * 100) / 100;

function sqmToHectare(sqm) {
  return round2(sqm / 10000);
}

function hectareToSqm(ha) {
  return round2(ha * 10000);
}

function sqmToAcre(sqm) {
  return round2(sqm * 0.000247105);
}

function acreToSqm(acre) {
  return round2(acre * 4046.8564224);
}

module.exports = { sqmToHectare, hectareToSqm, sqmToAcre, acreToSqm };
