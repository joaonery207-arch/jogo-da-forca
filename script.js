"use strict";

/* =========================================================
   JOGO DA FORCA - PT-BR
   ========================================================= */

/* ---------- Banco de palavras: 10 categorias x 30 = 300 ---------- */
const BANCO = {
  "Animais": ["Elefante", "Girafa", "Cachorro", "Gato", "Leão", "Tartaruga", "Jacaré", "Borboleta", "Golfinho", "Macaco", "Coruja", "Cavalo", "Pinguim", "Tubarão", "Formiga", "Zebra", "Coelho", "Baleia", "Papagaio", "Camelo", "Águia", "Hipopótamo", "Rinoceronte", "Canguru", "Esquilo", "Morcego", "Camaleão", "Escorpião", "Aranha", "Lagosta"],
  "Tecnologia": ["Computador", "Internet", "Teclado", "Programa", "Algoritmo", "Celular", "Satélite", "Roteador", "Software", "Notebook", "Impressora", "Aplicativo", "Servidor", "Robô", "Bluetooth", "Monitor", "Processador", "Memória", "Navegador", "Senha", "Arquivo", "Download", "Antivírus", "Câmera", "Fone", "Joystick", "Tablet", "Drone", "Pixel", "Rede"],
  "Frutas": ["Banana", "Abacaxi", "Morango", "Laranja", "Melancia", "Maçã", "Uva", "Manga", "Goiaba", "Mamão", "Limão", "Cereja", "Caju", "Pêssego", "Acerola", "Abacate", "Amora", "Framboesa", "Kiwi", "Lichia", "Pera", "Tangerina", "Jabuticaba", "Maracujá", "Coco", "Figo", "Ameixa", "Graviola", "Cupuaçu", "Pitanga"],
  "Países": ["Brasil", "Argentina", "Portugal", "Japão", "Canadá", "Alemanha", "México", "Egito", "Austrália", "Itália", "Espanha", "Colômbia", "Noruega", "Chile", "Angola", "França", "Peru", "Uruguai", "Paraguai", "Suécia", "Grécia", "Turquia", "Índia", "China", "Rússia", "Suíça", "Holanda", "Bélgica", "Moçambique", "Venezuela"],
  "Profissões": ["Médico", "Professor", "Engenheiro", "Advogado", "Bombeiro", "Padeiro", "Dentista", "Arquiteto", "Jornalista", "Motorista", "Cozinheiro", "Pedreiro", "Veterinário", "Piloto", "Eletricista", "Enfermeiro", "Pintor", "Carteiro", "Fotógrafo", "Cantor", "Escritor", "Mecânico", "Policial", "Atleta", "Garçom", "Farmacêutico", "Psicólogo", "Jardineiro", "Costureira", "Programador"],
  "Esportes": ["Futebol", "Basquete", "Natação", "Voleibol", "Tênis", "Atletismo", "Ciclismo", "Boxe", "Judô", "Handebol", "Surfe", "Ginástica", "Esgrima", "Rúgbi", "Capoeira", "Golfe", "Remo", "Skate", "Karatê", "Maratona", "Triatlo", "Beisebol", "Hóquei", "Patinação", "Escalada", "Vôlei", "Badminton", "Corrida", "Equitação", "Críquete"],
  "Alimentos": ["Feijoada", "Macarrão", "Chocolate", "Pipoca", "Hambúrguer", "Tapioca", "Brigadeiro", "Lasanha", "Pizza", "Coxinha", "Omelete", "Panqueca", "Sorvete", "Farofa", "Pãozinho", "Arroz", "Feijão", "Queijo", "Presunto", "Iogurte", "Manteiga", "Biscoito", "Salada", "Sanduíche", "Pastel", "Bolo", "Mandioca", "Churrasco", "Espaguete", "Empada"],
  "Objetos": ["Cadeira", "Janela", "Espelho", "Relógio", "Mochila", "Tesoura", "Lâmpada", "Geladeira", "Travesseiro", "Chaveiro", "Vassoura", "Óculos", "Panela", "Escada", "Cortina", "Tapete", "Sofá", "Garrafa", "Caneta", "Lápis", "Caderno", "Carteira", "Violão", "Martelo", "Chave", "Bússola", "Telefone", "Ventilador", "Colher", "Almofada"],
  "Filmes e desenhos": ["Frozen", "Shrek", "Matrix", "Titanic", "Avatar", "Zootopia", "Moana", "Aladdin", "Pinóquio", "Ratatouille", "Madagascar", "Bambi", "Rocky", "Mulan", "Divertidamente", "Cinderela", "Dumbo", "Tarzan", "Hércules", "Encanto", "Valente", "Enrolados", "Carros", "Gladiador", "Interestelar", "Vingadores", "Batman", "Superman", "Pocahontas", "Minions"],
  "Natureza": ["Montanha", "Cachoeira", "Floresta", "Vulcão", "Oceano", "Deserto", "Relâmpago", "Pântano", "Geleira", "Cascata", "Tempestade", "Planície", "Savana", "Cordilheira", "Rio", "Lago", "Ilha", "Praia", "Cânion", "Caverna", "Furacão", "Terremoto", "Penhasco", "Nascente", "Vale", "Colina", "Orquídea", "Samambaia", "Cacto", "Nuvem"]
};

const TODAS = "Todas as categorias";
const MAX_ERROS = 6;
const PONTOS_PALAVRA = 100;
const BONUS_SEM_ERROS = 50;
const CHAVE = "forca.pro.v2";

/* ---------- DOM ---------- */
const $ = (id) => document.getElementById(id);
const viewHome = $("view-home");
const viewGame = $("view-game");
const elPalavra = $("palavra");
const elTeclado = $("teclado");
const elForca = $("forca");
const estagios = [...elForca.querySelectorAll(".stage")];
const modais = { config: $("modal-config"), ajuda: $("modal-ajuda"), stats: $("modal-stats"), resultado: $("modal-resultado") };

/* ---------- Estado ---------- */
const PADRAO = { partidas: 0, vitorias: 0, derrotas: 0, recorde: 0, sequencia: 0, som: true, categoria: TODAS };
let dados = Object.assign({}, PADRAO);
let pontos = 0;
let recentes = [];
let jogo = null;
let timer = null;

/* ---------- Persistência ---------- */
function carregar() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE));
    if (salvo && typeof salvo === "object") {
      for (const k of Object.keys(PADRAO)) {
        if (typeof salvo[k] === typeof PADRAO[k]) dados[k] = salvo[k];
      }
    }
  } catch (e) { /* usa padrão */ }
  if (dados.categoria !== TODAS && !BANCO[dados.categoria]) dados.categoria = TODAS;
}

function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(dados)); } catch (e) { /* indisponível */ }
}

/* ---------- Letras e acentuação ---------- */
function normalizar(t) {
  return t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
}
function ehLetra(c) { return /^[A-Z]$/.test(normalizar(c)); }

/* ---------- Sorteio sem repetição ---------- */
function escolherPalavra(cat) {
  const cats = cat === TODAS ? Object.keys(BANCO) : [cat];
  const pool = cats.flatMap((c) => BANCO[c].map((p) => ({ palavra: p, categoria: c })));
  let cand = pool.filter((i) => !recentes.includes(i.palavra));
  if (!cand.length) {
    const nomes = pool.map((i) => i.palavra);
    const ultima = recentes[recentes.length - 1];
    recentes = recentes.filter((p) => !nomes.includes(p));
    cand = pool.filter((i) => i.palavra !== ultima);
  }
  const escolhida = cand[Math.floor(Math.random() * cand.length)];
  recentes.push(escolhida.palavra);
  if (recentes.length > 200) recentes.shift();
  return escolhida;
}

/* ---------- Áudio (Web Audio API) ---------- */
let ctx = null;
function tocar(notas, atraso) {
  if (!dados.som) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    let t = ctx.currentTime + (atraso || 0);
    notas.forEach(([f, d, tipo, vol]) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = tipo || "sine";
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol || 0.1, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + d + 0.02);
      t += d * 0.85;
    });
  } catch (e) { /* áudio indisponível */ }
}
const somTecla = () => tocar([[420, 0.05, "square", 0.03]]);
const somAcerto = () => tocar([[660, 0.12], [880, 0.16]], 0.06);
const somErro = () => tocar([[220, 0.16, "sawtooth", 0.12], [150, 0.22, "sawtooth", 0.12]], 0.06);
const somVitoria = () => tocar([[523, 0.14], [659, 0.14], [784, 0.14], [1047, 0.32]]);
const somDerrota = () => tocar([[330, 0.22, "triangle"], [262, 0.22, "triangle"], [196, 0.22, "triangle"], [131, 0.5, "triangle"]]);

/* ---------- Interface geral ---------- */
let timerTela = null;
function mostrarTela(nome) {
  clearTimeout(timerTela);
  document.body.dataset.cena = nome === "home" ? "menu" : "jogo";
  const cortina = $("cortina");
  cortina.classList.add("on");
  timerTela = setTimeout(() => {
    viewHome.hidden = nome !== "home";
    viewGame.hidden = nome !== "game";
    window.scrollTo(0, 0);
    cortina.classList.remove("on");
  }, 300);
}

function abrir(nome) {
  modais[nome].hidden = false;
  const alvo = modais[nome].querySelector("button.btn, button");
  if (alvo) alvo.focus();
}
function fechar(nome) { modais[nome].hidden = true; }
function algumModalAberto() { return Object.values(modais).some((m) => !m.hidden); }

function atualizarStats(destaque) {
  const v = {
    "stat-partidas": dados.partidas, "stat-vitorias": dados.vitorias, "stat-derrotas": dados.derrotas,
    "stat-recorde": dados.recorde, "home-recorde": dados.recorde, "stat-sequencia": dados.sequencia,
    "g-pontos": pontos, "g-recorde": dados.recorde, "g-sequencia": dados.sequencia
  };
  for (const id in v) $(id).textContent = v[id];
  if (destaque) {
    const el = $(destaque);
    el.classList.remove("pulse");
    void el.offsetWidth;
    el.classList.add("pulse");
  }
}

function atualizarSom() {
  $("sw-som").setAttribute("aria-checked", String(dados.som));
  $("btn-som-rapido").innerHTML = '<svg class="ic"><use href="#' + (dados.som ? "i-sound" : "i-mute") + '"/></svg>';
}

function montarCategorias() {
  const box = $("categorias");
  box.innerHTML = "";
  [TODAS, ...Object.keys(BANCO)].forEach((nome) => {
    const total = nome === TODAS ? Object.values(BANCO).reduce((s, l) => s + l.length, 0) : BANCO[nome].length;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "cat";
    b.dataset.cat = nome;
    b.setAttribute("role", "radio");
    b.setAttribute("aria-checked", String(nome === dados.categoria));
    b.innerHTML = "<strong></strong><span>" + total + " palavras</span>";
    b.querySelector("strong").textContent = nome;
    b.addEventListener("click", () => {
      dados.categoria = nome;
      salvar();
      box.querySelectorAll(".cat").forEach((c) => c.setAttribute("aria-checked", String(c === b)));
    });
    box.appendChild(b);
  });
}

function montarTeclado() {
  elTeclado.innerHTML = "";
  elTeclado.classList.remove("fim");
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach((l) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tecla";
    b.textContent = l;
    b.dataset.letra = l;
    b.setAttribute("aria-label", "Letra " + l);
    b.addEventListener("click", () => tentar(l));
    elTeclado.appendChild(b);
  });
}

function desenharPalavra(revelarTudo, vitoria) {
  elPalavra.innerHTML = "";
  elPalavra.classList.toggle("win", !!vitoria);
  [...jogo.palavra].forEach((c) => {
    const s = document.createElement("span");
    s.className = "slot";
    if (jogo.acertos.has(normalizar(c))) {
      s.textContent = c;
      s.classList.add("reveal");
    } else if (revelarTudo) {
      s.textContent = c;
      s.classList.add("missed");
    }
    elPalavra.appendChild(s);
  });
}

function desenharForca() {
  const n = jogo.erradas.length;
  estagios.forEach((g, i) => g.classList.toggle("on", i < n));
  [...$("lives").children].forEach((p, i) => p.classList.toggle("lost", i < n));
  $("erros-restantes").textContent = MAX_ERROS - n;
  const lista = $("letras-erradas");
  lista.innerHTML = "";
  if (!n) lista.innerHTML = "<em>nenhuma</em>";
  jogo.erradas.forEach((l) => { const b = document.createElement("b"); b.textContent = l; lista.appendChild(b); });
}

function status(texto, tipo) {
  const el = $("mensagem");
  el.textContent = texto;
  el.className = "status" + (tipo ? " " + tipo : "");
}

/* ---------- Lógica da partida ---------- */
function novaRodada() {
  clearTimeout(timer);
  const sorteio = escolherPalavra(dados.categoria);
  jogo = { palavra: sorteio.palavra.toUpperCase(), acertos: new Set(), tentadas: new Set(), erradas: [], fim: false };

  $("categoria-atual").textContent = dados.categoria === TODAS ? sorteio.categoria : dados.categoria;
  document.body.dataset.cena = "jogo";
  elForca.classList.remove("lost", "won", "shake");
  montarTeclado();
  desenharPalavra(false);
  desenharForca();
  status("Escolha uma letra para começar.");
  atualizarStats();
}

function tentar(entrada) {
  if (!jogo || jogo.fim) return;
  const letra = normalizar(entrada);
  if (!/^[A-Z]$/.test(letra)) return;
  if (jogo.tentadas.has(letra)) { status("Você já tentou a letra " + letra + ".", "bad"); return; }
  jogo.tentadas.add(letra);

  const tecla = elTeclado.querySelector('[data-letra="' + letra + '"]');
  if (tecla) tecla.disabled = true;
  somTecla();

  const existe = [...jogo.palavra].some((c) => normalizar(c) === letra);
  if (existe) {
    jogo.acertos.add(letra);
    if (tecla) tecla.classList.add("certa");
    somAcerto();
    status("A letra " + letra + " está na palavra.", "ok");
    desenharPalavra(false);
    if ([...jogo.palavra].every((c) => jogo.acertos.has(normalizar(c)))) vencer();
  } else {
    jogo.erradas.push(letra);
    if (tecla) tecla.classList.add("errada");
    somErro();
    status("A letra " + letra + " não está na palavra.", "bad");
    desenharForca();
    elForca.classList.remove("shake");
    void elForca.getBoundingClientRect();
    elForca.classList.add("shake");
    if (jogo.erradas.length >= MAX_ERROS) perder();
  }
}

function encerrarTeclado() {
  jogo.fim = true;
  elTeclado.classList.add("fim");
  elTeclado.querySelectorAll(".tecla").forEach((t) => { t.disabled = true; });
}

function vencer() {
  encerrarTeclado();
  const perfeito = jogo.erradas.length === 0;
  const bonus = perfeito ? BONUS_SEM_ERROS : 0;
  const ganho = PONTOS_PALAVRA + bonus;
  pontos += ganho;
  dados.partidas += 1;
  dados.vitorias += 1;
  dados.sequencia += 1;
  if (pontos > dados.recorde) dados.recorde = pontos;
  salvar();
  document.body.dataset.cena = "vitoria";
  elForca.classList.add("won");
  desenharPalavra(false, true);
  atualizarStats("g-pontos");
  somVitoria();
  confete();

  timer = setTimeout(() => mostrarResultado(true, {
    titulo: "Parabéns!",
    texto: perfeito ? "Palavra descoberta sem nenhum erro." : "Você descobriu a palavra secreta.",
    linhas: [["Palavra", "+" + PONTOS_PALAVRA]]
      .concat(perfeito ? [["Bônus sem erros", "+" + bonus]] : [])
      .concat([["Pontos da partida", "+" + ganho], ["Pontuação da sessão", pontos], ["Sequência de vitórias", dados.sequencia]]),
    botao: "PRÓXIMA PALAVRA"
  }), 900);
}

function perder() {
  encerrarTeclado();
  dados.partidas += 1;
  dados.derrotas += 1;
  dados.sequencia = 0;
  const final = pontos;
  salvar();
  document.body.dataset.cena = "derrota";
  elForca.classList.add("lost");
  desenharPalavra(true);
  atualizarStats("g-sequencia");
  somDerrota();

  timer = setTimeout(() => {
    mostrarResultado(false, {
      titulo: "Você perdeu",
      texto: "A palavra não foi descoberta. Era:",
      linhas: [["Pontos da partida", "0"], ["Pontuação da sessão", final], ["Recorde", dados.recorde], ["Derrotas", dados.derrotas]],
      botao: "TENTAR NOVAMENTE"
    });
    pontos = 0; // a sessão recomeça depois da derrota
    atualizarStats();
  }, 1100);
}

function mostrarResultado(vitoria, r) {
  modais.resultado.className = "modal " + (vitoria ? "is-win" : "is-lose");
  $("res-box").className = "modal-box result " + (vitoria ? "win" : "lose");
  $("res-icon").innerHTML = '<svg class="ic"><use href="#' + (vitoria ? "i-check" : "i-x") + '"/></svg>';
  $("res-titulo").textContent = r.titulo;
  $("res-texto").textContent = r.texto;
  $("res-palavra").textContent = jogo.palavra;
  const dl = $("res-linhas");
  dl.innerHTML = "";
  r.linhas.forEach(([k, v]) => {
    const d = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = k;
    dd.textContent = v;
    d.append(dt, dd);
    dl.appendChild(d);
  });
  $("res-principal").textContent = r.botao;
  abrir("resultado");
  $("res-principal").focus();
}

function confete() { // brasas douradas subindo
  const area = $("confete");
  const cores = ["#ffd79a", "#f6d08a", "#e0a84a", "#c98a34"];
  for (let i = 0; i < 50; i++) {
    const p = document.createElement("span");
    const t = 3 + Math.random() * 4;
    p.className = "peca";
    p.style.left = Math.random() * 100 + "vw";
    p.style.width = p.style.height = t + "px";
    p.style.background = cores[i % cores.length];
    p.style.boxShadow = "0 0 8px " + cores[i % cores.length];
    p.style.setProperty("--dx", (Math.random() - 0.5) * 160 + "px");
    p.style.animationDuration = 2.5 + Math.random() * 2 + "s";
    p.style.animationDelay = Math.random() * 0.6 + "s";
    area.appendChild(p);
    setTimeout(() => p.remove(), 5500);
  }
}

/* ---------- Fluxo ---------- */
function iniciarJogo() {
  pontos = 0;
  mostrarTela("game");
  novaRodada();
}

function irParaMenu() {
  clearTimeout(timer);
  Object.keys(modais).forEach(fechar);
  jogo = null;
  atualizarStats();
  mostrarTela("home");
}

function reiniciarPartida() {
  clearTimeout(timer);
  fechar("resultado");
  pontos = 0;
  dados.sequencia = 0;
  salvar();
  novaRodada();
}

function alternarSom() {
  dados.som = !dados.som;
  salvar();
  atualizarSom();
  if (dados.som) somAcerto();
}

function apagarEstatisticas() {
  dados = Object.assign({}, PADRAO, { som: dados.som, categoria: dados.categoria });
  pontos = 0;
  salvar();
  atualizarStats();
  $("reset-confirm").hidden = true;
}

/* ---------- Eventos ---------- */
function configurarEventos() {
  $("btn-jogar").addEventListener("click", iniciarJogo);
  $("btn-como-jogar").addEventListener("click", () => abrir("ajuda"));
  $("btn-stats").addEventListener("click", () => abrir("stats"));
  $("btn-config").addEventListener("click", () => { $("reset-confirm").hidden = true; abrir("config"); });
  $("btn-menu").addEventListener("click", irParaMenu);
  $("logo").addEventListener("click", (e) => { e.preventDefault(); irParaMenu(); });
  $("btn-reiniciar").addEventListener("click", reiniciarPartida);
  $("btn-som-rapido").addEventListener("click", alternarSom);
  $("sw-som").addEventListener("click", alternarSom);

  $("cfg-regras").addEventListener("click", () => { fechar("config"); abrir("ajuda"); });
  $("cfg-menu").addEventListener("click", irParaMenu);
  $("cfg-reset").addEventListener("click", () => { $("reset-confirm").hidden = false; });
  $("reset-nao").addEventListener("click", () => { $("reset-confirm").hidden = true; });
  $("reset-sim").addEventListener("click", apagarEstatisticas);

  $("res-principal").addEventListener("click", () => { fechar("resultado"); novaRodada(); });
  $("res-menu").addEventListener("click", irParaMenu);

  ["config", "ajuda", "stats"].forEach((nome) => {
    const m = modais[nome];
    m.addEventListener("click", (e) => { if (e.target === m) fechar(nome); });
    m.querySelectorAll("[data-fechar]").forEach((b) => b.addEventListener("click", () => fechar(nome)));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { fechar("config"); fechar("ajuda"); fechar("stats"); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (viewGame.hidden || algumModalAberto()) return;
    if (e.key.length === 1 && ehLetra(e.key)) {
      e.preventDefault();
      tentar(e.key);
    }
  });
}

/* ---------- Atmosfera: partículas e luz que segue o cursor ---------- */
function iniciarParticulas() {
  const cv = $("bg-canvas");
  const c = cv.getContext && cv.getContext("2d");
  if (!c) return;
  const reduz = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0, h = 0, ps = [];
  const novo = () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.5 + 0.4, vy: -(Math.random() * 0.15 + 0.03), vx: (Math.random() - 0.5) * 0.1, a: Math.random() * 0.5 + 0.1, f: Math.random() * 6.28 });
  function medir() {
    const d = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    cv.width = w * d; cv.height = h * d;
    c.setTransform(d, 0, 0, d, 0, 0);
    ps = Array.from({ length: Math.round(Math.min(70, (w * h) / 22000)) }, novo);
  }
  function quadro(t) {
    c.clearRect(0, 0, w, h);
    for (const p of ps) {
      p.x += p.vx + Math.sin(t / 3000 + p.f) * 0.05;
      p.y += p.vy;
      if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
      c.beginPath();
      c.fillStyle = "rgba(240,190,110," + (p.a * (0.6 + 0.4 * Math.sin(t / 900 + p.f))).toFixed(3) + ")";
      c.arc(p.x, p.y, p.r, 0, 6.283);
      c.fill();
    }
    if (!reduz) requestAnimationFrame(quadro);
  }
  medir();
  quadro(0);
  window.addEventListener("resize", medir);
}

function configurarLuz() {
  document.addEventListener("pointermove", (e) => {
    const el = e.target.closest && e.target.closest(".btn, .cat, .tecla");
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", e.clientX - r.left + "px");
    el.style.setProperty("--my", e.clientY - r.top + "px");
  });
}

/* ---------- Início ---------- */
function iniciar() {
  carregar();
  montarCategorias();
  atualizarSom();
  atualizarStats();
  configurarEventos();
  iniciarParticulas();
  configurarLuz();
}

document.addEventListener("DOMContentLoaded", iniciar);
