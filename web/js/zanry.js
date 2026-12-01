/* Spolecne obecne hudebni kategorie (puvodni zanry v JSON zachovavame). */
const HUDEBNI_KATEGORIE = [
  { id: 'pop', nazev: 'Pop' },
  { id: 'rock', nazev: 'Rock a alternativa' },
  { id: 'rap', nazev: 'Rap a hip-hop' },
  { id: 'folk', nazev: 'Folk a tradicni hudba' },
  { id: 'jazz', nazev: 'Jazz, soul, blues a R&B' },
  { id: 'tanecni', nazev: 'Funk, tanecni a elektronicka hudba' }
];

/* Jedno zanrove oznaceni muze patrit do vice sirokych kategorii. */
function kategorieZanru(oznaceni) {
  const s = String(oznaceni || '').toLocaleLowerCase('cs');
  const skupiny = [];
  if (/pop|indie/.test(s)) skupiny.push('pop');
  if (/rock|punk|alternativ|ska/.test(s)) skupiny.push('rock');
  if (/rap|hip.hop|trap/.test(s)) skupiny.push('rap');
  if (/folk|folklor|bluegrass|akust|tradic/.test(s)) skupiny.push('folk');
  if (/jazz|soul|blues|r&b|piano|swing|instrument/.test(s)) skupiny.push('jazz');
  if (/funk|electro|elektron|tane[cč]n|swing|ska/.test(s)) skupiny.push('tanecni');
  return [...new Set(skupiny)];
}
