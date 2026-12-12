const round2 = (n) => Math.round(n * 100) / 100;

function barToPsi(bar) {
  return round2(bar * 14.5038);
}

function psiToBar(psi) {
  return round2(psi / 14.5038);
}

module.exports = { barToPsi, psiToBar };
