/* SCENY */
let seznam = document.getElementById('sceny-seznam');

/* PLACEHOLDER – barvy misto fotek */
let barvySceny = {
  hlavni: 'grad-concert',
  degustacni: 'grad-wine'
};

let cislaSlovy = ['nula', 'jedna', 'dvě', 'tři', 'čtyři', 'pět'];


/* NACTENI */
nactiData().then(function (data) {
  vypisPerex(data);
  vypisSceny(data);
  ukazScenu();
}).catch(function () {
  seznam.innerHTML = '<ul>' + chybaDat() + '</ul>';
});


/* KOTVA SCENY – az po vykresleni dat, take pri zmene hashe */
let casZvyrazneni;
function ukazScenu() {
  clearTimeout(casZvyrazneni);
  seznam.querySelectorAll('.scena-cil').forEach(function (karta) {
    karta.classList.remove('scena-cil');
  });
  let cil = document.getElementById(location.hash.slice(1));
  if (!cil || !cil.classList.contains('scena') || !seznam.contains(cil)) return;
  cil.classList.add('scena-cil');
  cil.scrollIntoView({ block: 'start' });
  casZvyrazneni = setTimeout(function () {
    cil.classList.remove('scena-cil');
  }, 2400);
}
window.addEventListener('hashchange', ukazScenu);

/* PEREX */
function vypisPerex(data) {
  let sceny = cislaSlovy[data.sceny.length] || data.sceny.length;
  let dny = cislaSlovy[data.dny.length] || data.dny.length;
  sceny = sceny.charAt(0).toUpperCase() + sceny.slice(1);
  document.getElementById('perex').textContent =
    sceny + ' scény, ' + dny + ' festivalové dny a zážitky pro milovníky hudby i gastronomie.';
}


/* SCENY */
function vypisSceny(data) {
  let html = '';

  for (let i = 0; i < data.sceny.length; i++) {
    let scena = data.sceny[i];

    let koncerty = 0;
    let degustace = 0;
    for (let j = 0; j < data.program.length; j++) {
      if (data.program[j].scenaId != scena.id) continue;
      if (data.program[j].typ == 'koncert') {
        koncerty++;
      } else {
        degustace++;
      }
    }

    html += '<article class="scena" id="' + scena.id + '">';
    html += '<div class="scena-foto ' + barvySceny[scena.id] + '">';
    html += fotka(scena.nazev);
    html += '</div>';
    html += '<div class="scena-text">';
    html += '<h2>' + scena.nazev + '</h2>';
    html += '<p>' + scena.umisteni + '</p>';
    html += '<p>' + scena.popis + '</p>';
    html += '<p><strong>' + (koncerty + degustace) + ' programových položek</strong>';
    if (koncerty > 0 && degustace > 0) {
      html += ' (' + koncerty + ' koncertů, ' + degustace + ' degustací)';
    }
    html += '</p>';
    html += '<a href="program.html?scena=' + scena.id + '" class="btn btn-red btn-small">Program scény</a>';
    html += '</div>';
    html += '</article>';
  }

  seznam.innerHTML = html;
}
