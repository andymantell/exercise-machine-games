// A place as Google Maps gives it, to a latitude and longitude: the numbers a right-click copies, a plus code, or a long link.
const DIGITS = '23456789CFGHJMPQRVWX', HERE = '8CXM'; // the start of every plus code in Scilly, which short ones leave out

function plusCode(code) {
  let [head, tail] = code.toUpperCase().split('+'); if (head.length === 4) head = HERE + head;
  const d = [...head, ...tail].map((c) => DIGITS.indexOf(c)); let lat = -90, lon = -180, high = 20, wide = 20;
  for (let i = 0; i < 10; i += 2) { lat += d[i] * high; lon += d[i + 1] * wide; if (i < 8) { high /= 20; wide /= 20; } }
  for (const v of d.slice(10)) { high /= 5; wide /= 4; lat += Math.floor(v / 4) * high; lon += (v % 4) * wide; } // further figures: one of 5 rows by 4 columns each
  return [lat + high / 2, lon + wide / 2];
}

// Returns { lat, lon, rough: metres it may be out by }, or { error } in words for whoever typed it.
export function readPlace(text) {
  const s = text.trim(); if (!s) return { error: 'Paste the numbers, plus code or link first.' };
  let at, rough = 1, m; const N = '(-?\\d{1,3}\\.\\d+)';
  if (/^(https?:\/\/)?(maps\.app\.goo\.gl|goo\.gl)\//i.test(s)) return { error: 'This page cannot open a short link. In Google Maps, right-click the spot and click the numbers at the top to copy them.' };
  let url = s; try { url = decodeURIComponent(s); } catch { /* as it came */ }
  if ((m = new RegExp(`!3d${N}!4d${N}`).exec(url))) at = [+m[1], +m[2]];
  else if ((m = /(?:^|[\s/=])((?:[2-9CFGHJMPQRVWX]{4}){1,2}\+[2-9CFGHJMPQRVWX]{2,5})(?=$|[\s,/&])/i.exec(url))) { at = plusCode(m[1]); rough = m[1].split('+')[1].length > 2 ? 2 : 8; }
  else if ((m = /(\d+)°\s*(\d+)['′]\s*([\d.]+)["″]\s*([NS])[\s,]+(\d+)°\s*(\d+)['′]\s*([\d.]+)["″]\s*([EW])/i.exec(url))) at = [[1, /s/i.test(m[4])], [5, /w/i.test(m[8])]].map(([i, minus]) => (+m[i] + m[i + 1] / 60 + m[i + 2] / 3600) * (minus ? -1 : 1));
  else if ((m = new RegExp(`(?:^|[=/\\s(])${N},\\s*\\+?${N}`).exec(url))) at = [+m[1], +m[2]];
  else if ((m = new RegExp(`@${N},${N}`).exec(url))) { at = [+m[1], +m[2]]; rough = 100; } // only the middle of the map that was on show
  else return { error: 'That has no place in it. In Google Maps, right-click the spot and click the numbers at the top to copy them.' };
  const [lat, lon] = at; if (!(lat > 49.8 && lat < 50.05 && lon > -6.5 && lon < -6.15)) return { error: 'That place is not in Scilly.' };
  return { lat, lon, rough };
}
