export function format(s) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m + ':' + (r < 10 ? '0' + r : r);
}

export function to12(x) {
  const p = x.split(':');
  let h = parseInt(p[0], 10);
  const mm = parseInt(p[1], 10);
  const ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12;
  if (h === 0) h = 12;
  const mmStr = mm < 10 ? '0' + mm : '' + mm;
  return h + ':' + mmStr + ' ' + ap;
}

export function log(msg) {
  console.log(msg);
}


