/* Funcionamento do site: configurações, carrosséis, mapa e balão de atendimento */
/* =========================================================
   DADOS DO CONSULTÓRIO — troque aqui e todo o site atualiza
   ========================================================= */
const CONFIG = {
  telefone: "(11) 96159-3211",           // número exibido no site
  whatsapp: "5511961593211",             // 55 + DDD + número, só dígitos
  mensagemWhatsapp: "Olá! Vim pelo site e gostaria de agendar um horário.",
  instagram: "podologa.rosanamartins",            // só o @, sem o símbolo
  facebook: "podologa.rosana.martins",              // final do link do Facebook
  tiktok: "podologa.rosanamartins",      // só o @, sem o símbolo
  endereco: "Av. Brig. Faria Lima, 2381, Sala 10, Centro, São Bernardo do Campo - SP",
  // busca usada no Google Maps: nome do perfil no Google + endereço, para o alfinete cair no consultório
  buscaMaps: "Podóloga - Rosana Martins, Av. Brg. Faria Lima, 2381, São Bernardo do Campo - SP",
  // opcional e mais preciso: no Google Maps abra o perfil > Compartilhar > Incorporar um mapa,
  // copie só o endereço que está dentro de src="..." e cole aqui
  mapaEmbed: `<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.78461611644!2d-46.55313732374171!3d-23.719384367418474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce414d485c2293%3A0xed6f3b33705970cb!2sPod%C3%B3loga%20-%20Rosana%20Martins!5e0!3m2!1spt-BR!2sbr!4v1796576546535!5m2!1spt-BR!2sbr" width="400" height="300" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`
};

/* =========================================================
   FOTOS DA CLÍNICA — adicione as fotos aqui
   src: arquivo da foto (ex.: "imagens/clinica/recepcao.jpg") | legenda: texto abaixo
   Enquanto a lista estiver vazia, aparecem os espaços reservados.
   ========================================================= */
const FOTOS = [
  { src: "imagens/clinica/espera.jpg", legenda: "Espaço de espera e atendimento" },
  { src: "imagens/clinica/atendimento.jpg", legenda: "Sala de atendimento" },
  { src: "imagens/clinica/recepcao.jpg", legenda: "Recepção" },
  { src: "imagens/clinica/visao-geral.jpg", legenda: "Visão geral do consultório" },
  { src: "imagens/clinica/higienizacao.jpg", legenda: "Área de higienização" },
];
const ESPACOS_FOTOS = ["Recepção", "Sala de atendimento", "Cadeira de podologia", "Esterilização dos instrumentais", "Fachada do prédio"];

/* =========================================================
   AVALIAÇÕES DO GOOGLE — copie aqui as avaliações reais
   (Google Maps > perfil do consultório > Avaliações)
   nome: como aparece no Google | nota: 1 a 5 | quando: ex. "há 2 meses"
   ========================================================= */
const AVALIACOES = [
  // { nome: "Nome da paciente", nota: 5, quando: "há 1 mês", texto: "Texto da avaliação, igual ao Google." },
  { nome: "Leticia Souza", nota: 5, quando: "há 1 mês", texto: "Rosana é perfeita, trabalho dela é incrível,  perfeccionista, detalhista e quase não sente a mão dela quando vai executar serviço. Perfeita demais❤️❤️" },
  { nome: "Gabriela Rodrigues", nota: 5, quando: "há 3 meses", texto: "Melhor podólogo que eu já conheci! Faz um trabalho excepecional! Super simpática, profissional, ambiente sempre limpo e acochegante! Recomendo de olhos fechados!!! Salvou minha unha kkkkk 🩷🩷" },
  { nome: "Patricia LDB", nota: 5, quando: "há 5 meses", texto: "Super indico, ótima profissional trabalha muito, simpática o local e super limpo e confortável." },
  { nome: "Dra Flaviane Rodrigues", nota: 5, quando: "há 5 meses", texto: "Ótima profissional, presta um excelente atendimento!" },
  { nome: "Evelin Q. M. O.", nota: 5, quando: "há 10 meses", texto: "A Rô é incrível! Ela cuida das unhas do filho desde os 4 meses. Ele tinha a unha muito encravada, e ela com todo profissionalismo, carinho e cuidado cuidou e cuida sempre que necessário das unhas dele. So tenho a agradecer! Sucesso Rô voe alto!" },
];

/* =========================================================
   FORMAÇÃO, EXPERIÊNCIA E HISTÓRIA — troque os textos entre [colchetes]
   (o que estiver entre colchetes aparece destacado no site até ser trocado)
   ========================================================= */
const HISTORIA = [
  "A Rosana atua na podologia há [X] anos. [Conte aqui como ela começou na profissão e o que a motivou.]",
  "[Conte como surgiu o consultório próprio e o que ela mais gosta no atendimento às pacientes.]",
];
const FORMACAO = [
  { curso: "[Curso de formação em Podologia]", instituicao: "[Nome da escola]", ano: "[ano]" },
  { curso: "[Curso de especialização ou atualização]", instituicao: "[Instituição]", ano: "[ano]" },
  { curso: "[Outro curso, ex.: órteses, laserterapia]", instituicao: "[Instituição]", ano: "[ano]" },
];
const EXPERIENCIA = [
  { periodo: "[ano] – hoje", titulo: "Consultório Rosana Martins Podologia", texto: "Atendimento em consultório próprio em São Bernardo do Campo." },
  { periodo: "[ano] – [ano]", titulo: "[Onde trabalhou]", texto: "[O que fazia lá]" },
  { periodo: "[ano] – [ano]", titulo: "[Onde trabalhou]", texto: "[O que fazia lá]" },
];

const q = (s) => document.querySelectorAll(s);
const enderecoUrl = encodeURIComponent(CONFIG.buscaMaps);
q(".js-wpp").forEach((a) => a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensagemWhatsapp)}`);
q(".js-maps").forEach((a) => a.href = `https://www.google.com/maps/search/?api=1&query=${enderecoUrl}`);
q(".js-rota").forEach((a) => a.href = `https://www.google.com/maps/dir/?api=1&destination=${enderecoUrl}`);
q(".js-tel").forEach((a) => a.href = `tel:+${CONFIG.whatsapp}`);
q(".js-tel-texto").forEach((el) => el.textContent = CONFIG.telefone);
q(".js-ig").forEach((a) => a.href = `https://www.instagram.com/${CONFIG.instagram}/`);
q(".js-ig-texto").forEach((el) => el.textContent = "@" + CONFIG.instagram);
q(".js-fb").forEach((a) => a.href = `https://www.facebook.com/${CONFIG.facebook}`);
q(".js-fb-texto").forEach((el) => el.textContent = "@" + CONFIG.facebook);
q(".js-tt").forEach((a) => a.href = `https://www.tiktok.com/@${CONFIG.tiktok}`);
q(".js-tt-texto").forEach((el) => el.textContent = "@" + CONFIG.tiktok);
document.getElementById("ano").textContent = new Date().getFullYear();

// ---------- monta as fotos ----------
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const camera = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="4"/></svg>';
document.getElementById("trilho-fotos").innerHTML = FOTOS.length
  ? FOTOS.map((f) => `<figure class="foto"><img src="${esc(f.src)}" alt="${esc(f.legenda)}" loading="lazy"><figcaption>${esc(f.legenda)}</figcaption></figure>`).join("")
  : ESPACOS_FOTOS.map((t) => `<figure class="foto"><div class="vazia">${camera}<span>Espaço para foto</span></div><figcaption>${esc(t)}</figcaption></figure>`).join("");

// ---------- monta formação, experiência e história ----------
// esc() protege o texto; marca() destaca o que ainda está entre [colchetes]
const marca = (t) => esc(t).replace(/\[([^\]]+)\]/g, '<mark class="preencher">[$1]</mark>');
document.getElementById("historia").innerHTML = HISTORIA.map((p) => `<p>${marca(p)}</p>`).join("");
document.getElementById("lista-formacao").innerHTML = FORMACAO.map((f) =>
  `<li><b>${marca(f.curso)}</b><span>${marca(f.instituicao)} · ${marca(f.ano)}</span></li>`).join("");
document.getElementById("lista-experiencia").innerHTML = EXPERIENCIA.map((e) =>
  `<li><span class="periodo">${marca(e.periodo)}</span><b>${marca(e.titulo)}</b><p>${marca(e.texto)}</p></li>`).join("");

// ---------- monta as avaliações ----------
const estrelas = (n) => "★".repeat(n) + "☆".repeat(5 - n);
document.getElementById("trilho-avaliacoes").innerHTML = AVALIACOES.length
  ? AVALIACOES.map((a) => `<article class="avaliacao"><span class="estrelas" aria-label="${a.nota} de 5 estrelas">${estrelas(a.nota)}</span>
      <blockquote>${esc(a.texto)}</blockquote>
      <div class="quem"><span class="ini">${esc(a.nome.trim()[0] || "?")}</span><span><b>${esc(a.nome)}</b>${esc(a.quando || "")} · Google</span></div></article>`).join("")
  : [1, 2, 3].map(() => `<article class="avaliacao modelo"><span class="estrelas">★★★★★</span>
      <div style="display:grid;gap:8px"><div class="linha-cinza"></div><div class="linha-cinza" style="width:85%"></div><div class="linha-cinza" style="width:60%"></div></div>
      <p>Espaço para uma avaliação do Google</p></article>`).join("");

// ---------- carrossel: setas, pontos e arraste ----------
document.querySelectorAll("[data-carrossel]").forEach((root) => {
  const trilho = root.querySelector(".trilho"), ant = root.querySelector("[data-ant]"), prox = root.querySelector("[data-prox]");
  const pontos = root.querySelector(".pontos");
  const paginas = () => Math.max(1, Math.round(trilho.scrollWidth / trilho.clientWidth));
  const atual = () => Math.round(trilho.scrollLeft / trilho.clientWidth);
  function desenhar() {
    const n = paginas(), i = Math.min(atual(), n - 1);
    if (pontos.childElementCount !== n) {
      pontos.innerHTML = Array.from({ length: n }, (_, k) => `<button type="button" aria-label="Página ${k + 1}"></button>`).join("");
      [...pontos.children].forEach((b, k) => b.addEventListener("click", () => trilho.scrollTo({ left: k * trilho.clientWidth })));
    }
    [...pontos.children].forEach((b, k) => b.setAttribute("aria-current", k === i));
    pontos.hidden = n < 2;
    ant.disabled = trilho.scrollLeft <= 2;
    prox.disabled = trilho.scrollLeft + trilho.clientWidth >= trilho.scrollWidth - 2;
  }
  ant.addEventListener("click", () => trilho.scrollBy({ left: -trilho.clientWidth }));
  prox.addEventListener("click", () => trilho.scrollBy({ left: trilho.clientWidth }));
  trilho.addEventListener("scroll", () => requestAnimationFrame(desenhar), { passive: true });
  window.addEventListener("resize", desenhar);
  desenhar();
});

// ---------- mapa do Google incorporado ----------
// Se a página estiver aberta dentro de outra (moldura/iframe), o Google Maps não carrega; nesse caso fica o mapa desenhado.
// Aberta normalmente, entra o mapa real, com o alfinete no consultório.
if (window.top === window.self) {
  const desenho = document.querySelector("a.mapa");
  const real = document.createElement("div");
  real.className = "mapa-real";
    // aceita tanto o link quanto o <iframe> inteiro copiado do Google (pega só o que está em src="...")
  const embed = (CONFIG.mapaEmbed.match(/src="([^"]+)"/) || [, CONFIG.mapaEmbed])[1].trim();
  const src = embed || `https://www.google.com/maps?q=${enderecoUrl}&z=17&output=embed`;
  real.innerHTML = `<iframe src="${src}" title="Mapa do consultório no Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
  desenho.replaceWith(real);
}

// ---------- balão de atendimento ----------
const balaoCard = document.getElementById("balao-card"), balaoBotao = document.getElementById("balao-botao");
let fechadoPelaPessoa = false;
function abrirBalao() { balaoCard.hidden = false; balaoBotao.setAttribute("aria-expanded", "true"); balaoBotao.setAttribute("aria-label", "Fechar atendimento"); }
function fecharBalao() { balaoCard.hidden = true; balaoBotao.setAttribute("aria-expanded", "false"); balaoBotao.setAttribute("aria-label", "Abrir atendimento"); }
balaoBotao.addEventListener("click", () => {
  if (balaoCard.hidden) abrirBalao(); else { fecharBalao(); fechadoPelaPessoa = true; }
});
document.getElementById("balao-min").addEventListener("click", () => { fecharBalao(); fechadoPelaPessoa = true; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") fecharBalao(); });
// fecha sozinho quando a seção de contatos aparece na tela (lá já estão todos os contatos)
let contatoNaTela = false;
new IntersectionObserver(([e]) => { contatoNaTela = e.isIntersecting; if (contatoNaTela) fecharBalao(); }, { threshold: 0.2 })
  .observe(document.getElementById("contato"));
// abre sozinho uma vez, alguns segundos depois de entrar no site
// abre sozinho só em telas maiores (computador); no celular começa fechado, só com o botão redondo
const telaGrande = window.matchMedia("(min-width: 768px)").matches;
if (telaGrande) setTimeout(() => { if (!fechadoPelaPessoa && !contatoNaTela) abrirBalao(); }, 2500);

// copiar telefone
const btnCopiar = document.getElementById("copiar");
btnCopiar.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(CONFIG.telefone);
    btnCopiar.textContent = "Copiado";
  } catch (e) {
    const r = document.createRange(); r.selectNodeContents(document.getElementById("telefone"));
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    btnCopiar.textContent = "Selecionado – use Ctrl+C";
  }
  setTimeout(() => btnCopiar.textContent = "Copiar número", 2500);
});

// menu do celular
const menu = document.getElementById("menu"), abrir = document.getElementById("abrir-menu");
abrir.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  abrir.setAttribute("aria-expanded", aberto);
  abrir.textContent = aberto ? "Fechar" : "Menu";
});
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  menu.classList.remove("aberto"); abrir.setAttribute("aria-expanded", false); abrir.textContent = "Menu";
}));

// destaca no menu a seção que está na tela
const links = [...menu.querySelectorAll("a")];
const obs = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => {
    if (e.isIntersecting) links.forEach((l) => l.classList.toggle("ativo", l.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach((s) => obs.observe(s));
