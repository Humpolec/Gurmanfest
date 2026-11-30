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
  if (location.hash != '') {
    let cil = document.querySelector(location.hash);
    if (cil) cil.scrollIntoView();
  }
}).catch(function () {
  seznam.innerHTML = '<ul>' + chybaDat() + '</ul>';
});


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
    if (maFotku('stage-' + scena.id)) {
      html += '<img class="foto" src="images/stage-' + scena.id + '.jpg" alt="" onerror="this.remove()">';
    }
    html += '<span class="tile-text"><strong>Ilustrační záběr</strong><span>Budoucí fotografie scény</span></span>';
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
