const SAVE_KEY = 'sofi_lau_2026_vn_v2';

const SPRITE_SHEETS = {
  rulos: 'assets/sprites_rulos.png',
  liso:  'assets/sprites_liso.png'
};

const LISO_MONTHS = new Set(['ABRIL 2026', 'MAYO 2026', 'JUNIO 2026']);

const PLACES = {
  ig:        'linear-gradient(180deg, #40264d, #1f1429)',
  busStop:   'linear-gradient(180deg, #2d3e50, #18222c)',
  bus:       'linear-gradient(180deg, #3b4d5e, #24303b)',
  classroom: 'linear-gradient(180deg, #5e5446, #383129)',
  rooms:     'linear-gradient(180deg, #1b2238, #0f1321)',
  patio:     'linear-gradient(180deg, #5b4a3e, #362b23)',
  park:      'linear-gradient(180deg, #4c8c64, #285239)',
  cafe:      'linear-gradient(180deg, #6e4730, #3d2518)',
  living:    'linear-gradient(180deg, #33294a, #1b1529)',
  field:     'linear-gradient(180deg, #6aa84f, #386626)',
  party:     'linear-gradient(180deg, #522949, #291324)'
};

const SCENES = [
  // ENERO 2026
  { month: 'ENERO 2026', bgType: 'place', place: 'ig', prop: '📱 Historia IG: ¡Feliz cumple Sofi!', speaker: 'Lau', lau: 'neutral', sofi: 'happy', anim: 'anim-bounce',
    thought: '¿Le mando feliz cumpleaños?',
    text: 'Lau ve una historia en Instagram por el cumpleaños de Sofi, se anima y le manda un mensaje.' },
  { month: 'ENERO 2026', bgType: 'place', place: 'ig', prop: '💬 ¡Gracias, Lau!', speaker: 'Sofi', lau: 'happy', sofi: 'happy', anim: 'anim-bounce',
    text: 'Sofi responde muy alegre agradeciéndole.' },

  // FEBRERO 2026
  { month: 'FEBRERO 2026', bgType: 'tumbleweed', speaker: 'Narrador', lau: 'neutral', sofi: 'neutral',
    text: 'Febrero... pasa la rueda de vaquero como si no hubiera pasado nada.' },

  // MARZO 2026 (20 de marzo)
  { month: 'MARZO 2026', bgType: 'place', place: 'busStop', rain: true, prop: '🌧 20 de marzo · Parada', speaker: 'Narrador', lau: 'neutral', sofi: 'neutral',
    text: 'Vuelta a la universidad. Todavía no se hablan hasta el 20 de marzo, un día lluvioso en la parada del colectivo.' },
  { month: 'MARZO 2026', bgType: 'place', place: 'busStop', rain: true, prop: '👟 ¡Patada amistosa!', speaker: 'Sofi', lau: 'shock', sofi: 'happy', anim: 'anim-shake',
    text: 'Sofi le pega una patada a Lau haciéndose la graciosa para invitarlo a hablar.' },
  { month: 'MARZO 2026', bgType: 'place', place: 'bus', prop: '🥔 Papas vs. Huevo', speaker: 'Lau', lau: 'happy', sofi: 'happy', anim: 'anim-flash',
    text: 'Lau sonríe, suben al colectivo y charlan de papas. ¡CÓMO NO TE VA A GUSTAR EL HUEVO! · Sofi: Tiene textura rara (se ríen).' },

  // ABRIL 2026 (pelo liso)
  { month: 'ABRIL 2026', bgType: 'place', place: 'bus', prop: '🎧 Auriculares', speaker: 'Sofi', lau: 'neutral', sofi: 'neutral',
    text: 'En el colectivo: "¿No te molesta si me pongo los auriculares, no?"' },
  { month: 'ABRIL 2026', bgType: 'place', place: 'bus', prop: '🧩 Respuesta sincera', speaker: 'Lau', lau: 'neutral', sofi: 'shock', anim: 'anim-shake',
    thought: '¡ME ACABA DE DECIR AUTISTA!',
    text: 'No te preocupes, yo también soy un poco autista.' },
  { month: 'ABRIL 2026', bgType: 'place', place: 'classroom', prop: '✨ Qué rico perfume', speaker: 'Sofi', lau: 'blush', sofi: 'happy', anim: 'anim-bounce',
    text: 'En el aula llena de gente estudiando: "¡Qué rico perfume que tenés!" · Lau: "Gracias..." (ruborizado).' },

  // MAYO 2026 (pelo liso)
  { month: 'MAYO 2026', bgType: 'card', title: 'MAYO 2026', subtitle: 'Y después de 84 años se empezaron a hablar por WhatsApp...', speaker: 'Narrador', lau: 'happy', sofi: 'happy',
    text: 'Ambos acostados en sus habitaciones hablando por celular.' },
  { month: 'MAYO 2026', bgType: 'place', place: 'rooms', prop: '🌭 ¡Un pancho! (Hotdog)', speaker: 'Lau', lau: 'happy', sofi: 'shock', anim: 'anim-bounce',
    thought: 'Me dice la idea y no me invita...',
    text: 'Lau tira la idea del pancho y Sofi se queda decepcionada.' },
  { month: 'MAYO 2026', bgType: 'place', place: 'patio', prop: '🥟 18 de mayo · Tequeños', speaker: 'Narrador', lau: 'happy', sofi: 'happy',
    text: 'Tras Valoración Aduanera, Sofi rinde su oral y espera 2 horas a Lau. Mesa afuera y tequeños.' },

  // JUNIO 2026 (pelo liso)
  { month: 'JUNIO 2026', bgType: 'place', place: 'park', prop: '🍫 Brownies + Mate', speaker: 'Narrador', lau: 'happy', sofi: 'happy',
    text: 'Caminata por el parque: primera vez que Lau prueba los dotes culinarios de Sofi.' },
  { month: 'JUNIO 2026', bgType: 'place', place: 'park', prop: '☕ Invitación a merendar', speaker: 'Lau', lau: 'happy', sofi: 'happy',
    thought: 'Por fin me lo dice... ¡SÍII!',
    text: 'Antes de los brackets, Lau la invita a merendar.' },
  { month: 'JUNIO 2026', bgType: 'place', place: 'cafe', prop: '🥐 20 de junio · Casa Chinchín', speaker: 'Narrador', lau: 'happy', sofi: 'happy',
    text: 'Café frío, medialuna con jamón y queso, y sánduche.' },
  { month: 'JUNIO 2026', bgType: 'place', place: 'cafe', prop: '🍬 30 de junio · 2 Bon o Bon', speaker: 'Sofi', lau: 'shock', sofi: 'blush', anim: 'anim-flash',
    text: '"No te voy a comer el culo, Lautaro." · Lau: "¡NONONO, no fue a propósito!" · Sofi le da un beso.' },

  // JULIO 2026 (rulos)
  { month: 'JULIO 2026', bgType: 'place', place: 'living', prop: '📺 Arcane + Armario', speaker: 'Sofi', lau: 'shock', sofi: 'happy', anim: 'anim-shake',
    text: 'Mirando Arcane abren la puerta: Lau se esconde, hace ruido y zafan entre risas.' },
  { month: 'JULIO 2026', bgType: 'place', place: 'park', prop: '🐧 Yerbera pingüino', speaker: 'Narrador', lau: 'shock', sofi: 'happy', anim: 'anim-bounce',
    text: 'Bajo un árbol grande, Sofi le regala una yerbera en lata con un pingüino pintado.' },

  // AGOSTO 2026 (rulos)
  { month: 'AGOSTO 2026', bgType: 'place', place: 'field', prop: '📸 Día de campo + Mudanza', speaker: 'Narrador', lau: 'neutral', sofi: 'happy',
    text: 'Foto grupal con los amigos de Sofi y mudanza con Lau medio enfermo ayudando.' },

  // SEPTIEMBRE 2026 (rulos)
  { month: 'SEPTIEMBRE 2026', bgType: 'place', place: 'park', prop: '🍦 17 de sept · ¡Se cayó el helado!', speaker: 'Sofi', lau: 'shock', sofi: 'happy', anim: 'anim-drop',
    text: 'Golosinas, carta, pancho y... ¡se le cae el helado a Lau! "¡Pero qué choto que sos!"' },
  { month: 'SEPTIEMBRE 2026', bgType: 'place', place: 'park', prop: '💞 4 abrazos + ¿Novios?', speaker: 'Lau', lau: 'blush', sofi: 'happy', anim: 'anim-hug4',
    text: 'Cuatro abrazos, "Te amo... ¿querés ser mi novia?" · Sofi: "NO... mentira, SÍ."' },

  // OCTUBRE 2026 (rulos)
  { month: 'OCTUBRE 2026', bgType: 'place', place: 'party', prop: '🩺 Cirujano y paciente', speaker: 'Narrador', lau: 'neutral', sofi: 'happy',
    text: 'Cumpleaños de disfraces: Lau de doctor cirujano con bata azul y Sofi de paciente recién operada.' },
  { month: 'OCTUBRE 2026', bgType: 'place', place: 'living', prop: '💐 17 de oct · 1er mes', speaker: 'Narrador', lau: 'happy', sofi: 'happy', anim: 'anim-bounce',
    text: 'Lirios, billetera, remera, Kinder, alfajor y merienda con caja de alfajores + carta.' },
  { month: 'OCTUBRE 2026', bgType: 'place', place: 'party', prop: '🌻 31 de oct · Plants vs. Zombies', speaker: 'Narrador', lau: 'happy', sofi: 'happy',
    text: 'Lau de zombie con balde en la cabeza y Sofi de girasol.' },

  // NOVIEMBRE 2026 (rulos)
  { month: 'NOVIEMBRE 2026', bgType: 'place', place: 'cafe', prop: '⚽ 17 de nov · Camiseta de River', speaker: 'Narrador', lau: 'happy', sofi: 'happy', anim: 'anim-bounce',
    text: '2 meses: camiseta de River + carta + café.' },

  // DICIEMBRE 2026 (rulos)
  { month: 'DICIEMBRE 2026', bgType: 'place', place: 'living', prop: '🎉 1 de dic · ¡Contrato y recibida!', speaker: 'Narrador', lau: 'happy', sofi: 'happy', anim: 'anim-bounce',
    text: 'Lau firma contrato y Sofi se recibe de Técnica en Comercio Internacional.' },
  { month: 'DICIEMBRE 2026', bgType: 'place', place: 'cafe', prop: '🧩 17 de dic · Sanji + Cookies NY', speaker: 'Narrador', lau: 'happy', sofi: 'happy',
    text: '3 meses: Lego de Sanji, gomitas, carta, emprendimiento de cookies NY + café/jugo y arranque laboral.' },
  { month: 'DICIEMBRE 2026', bgType: 'card', title: 'CONTINUARÁ...', subtitle: '25 de diciembre: perfume, collar y osito cocinero.', photo: 'assets/recuerdo-paseo.jpg', speaker: 'Lau & Sofi', lau: 'happy', sofi: 'happy',
    text: 'Gracias por este 2026. Lo que viene recién empieza.' }
];

const state = { idx: 0, speed: 22, typing: false, timer: null };
const $ = (id) => document.getElementById(id);

function showToast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => t.classList.add('hidden'), 2200);
}

function switchScreen(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  $(id).classList.add('active');
}

function mapExpr(mood) {
  if (mood === 'shock') return 'expr-shock';
  if (mood === 'blush') return 'expr-blush';
  if (mood === 'happy') return 'expr-happy';
  return 'expr-neutral';
}

function renderSprites(sc) {
  const sofiSheet = LISO_MONTHS.has(sc.month) ? SPRITE_SHEETS.liso : SPRITE_SHEETS.rulos;
  const lauSheet  = SPRITE_SHEETS.rulos;

  const lauEl = $('sprite-lau');
  const sofiEl = $('sprite-sofi');

  lauEl.innerHTML = `<div class="sprite-lau-wrap"><div class="sprite-sheet row-bottom ${mapExpr(sc.lau)}" style="background-image:url('${lauSheet}')"></div></div>`;
  sofiEl.innerHTML = `<div class="sprite-sheet row-top ${mapExpr(sc.sofi)}" style="background-image:url('${sofiSheet}')"></div>`;

  lauEl.className  = `sprite-slot ${sc.speaker === 'Lau' ? 'active' : 'dimmed'} ${sc.speaker === 'Lau' && sc.anim ? sc.anim : ''}`;
  sofiEl.className = `sprite-slot ${sc.speaker === 'Sofi' ? 'active' : 'dimmed'} ${sc.speaker === 'Sofi' && sc.anim ? sc.anim : ''}`;
}

function renderScene() {
  const sc = SCENES[state.idx];
  localStorage.setItem(SAVE_KEY, String(state.idx));
  $('btn-continue').disabled = false;

  $('date-badge').textContent = sc.month;
  $('speaker-name').textContent = sc.speaker;

  const layer = $('scene-layer');
  if (sc.bgType === 'tumbleweed') {
    layer.innerHTML = '<div class="bg-card"><h1>FEBRERO 2026</h1><div class="tumbleweed"></div></div>';
  } else if (sc.bgType === 'card') {
    layer.innerHTML = `
      <div class="bg-card">
        <h1>${sc.title}</h1>
        <p>${sc.subtitle}</p>
        <img class="ending-photo" src="${sc.photo || 'assets/recuerdo-paseo.jpg'}" alt="Final" onerror="this.style.display='none'" />
      </div>`;
  } else {
    const bgStyle = PLACES[sc.place] || PLACES.park;
    layer.innerHTML = `<div class="bg-place ${sc.rain ? 'bg-rain' : ''}" style="background:${bgStyle}"></div>`;
  }

  const propLayer = $('prop-layer');
  propLayer.innerHTML = sc.prop ? `<div class="prop-badge">${sc.prop}</div>` : '';

  renderSprites(sc);

  const tb = $('thought-bubble');
  if (sc.thought) { tb.textContent = `💭 ${sc.thought}`; tb.classList.remove('hidden'); }
  else { tb.classList.add('hidden'); }

  clearInterval(state.timer);
  state.typing = true;
  const out = $('dialogue-text');
  out.textContent = '';
  let i = 0;
  state.timer = setInterval(() => {
    out.textContent += sc.text[i] || '';
    i += 1;
    if (i >= sc.text.length) {
      clearInterval(state.timer);
      state.typing = false;
    }
  }, state.speed);
}

function advance() {
  const sc = SCENES[state.idx];
  if (state.typing) {
    clearInterval(state.timer);
    $('dialogue-text').textContent = sc.text;
    state.typing = false;
    return;
  }
  if (state.idx + 1 < SCENES.length) {
    state.idx += 1;
    renderScene();
  } else {
    showToast('Continuará... ♥');
  }
}

function openChapters() {
  const months = [...new Map(SCENES.map((s, i) => [s.month, i])).entries()];
  const list = $('chapter-list');
  list.innerHTML = '';
  months.forEach(([label, i]) => {
    const b = document.createElement('button');
    b.className = 'wood-btn';
    b.textContent = label;
    b.onclick = () => {
      state.idx = i;
      $('modal-chapters').classList.add('hidden');
      switchScreen('vn-screen');
      renderScene();
    };
    list.appendChild(b);
  });
  $('modal-chapters').classList.remove('hidden');
}

$('btn-new').onclick = () => { state.idx = 0; switchScreen('vn-screen'); renderScene(); };
$('btn-continue').onclick = () => {
  const saved = Number(localStorage.getItem(SAVE_KEY));
  state.idx = Number.isFinite(saved) ? Math.min(saved, SCENES.length - 1) : 0;
  switchScreen('vn-screen');
  renderScene();
};
$('btn-chapters').onclick = openChapters;
$('hud-chapters').onclick = openChapters;
$('btn-settings').onclick = () => $('modal-settings').classList.remove('hidden');
$('hud-menu').onclick = () => switchScreen('title-screen');
$('dialogue-box').onclick = advance;
$('dialogue-box').onkeydown = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); advance(); } };
$('speed-select').onchange = (e) => { state.speed = Number(e.target.value); };
document.querySelectorAll('[data-close]').forEach((b) => { b.onclick = () => $(b.dataset.close).classList.add('hidden'); });

$('btn-continue').disabled = localStorage.getItem(SAVE_KEY) === null;
