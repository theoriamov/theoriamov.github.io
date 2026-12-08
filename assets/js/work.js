/* Página em inglês para clientes da Upwork/Fiverr (work.html).
   Usa os mesmos vídeos do site (projetos.js), sem WhatsApp, Instagram ou contatos. */
(() => {
  // 7 abas (08/12/2026; Automotive entrou em Brands & Ads): nenhuma aba com menos de 5 vídeos. Categoria antiga cai na aba nova pelo JUNTAR.
  const CATS = [
    { id: "all", nome: "All work" },
    { id: "reels", nome: "Reels & Social" },
    { id: "ai", nome: "AI Video Ads" },
    { id: "youtube", nome: "YouTube & Podcast Clips" },
    { id: "documentary", nome: "Documentary" },
    { id: "motion", nome: "Motion Graphics & Animation" },
    { id: "business", nome: "Brands & Ads" },
    { id: "food", nome: "Food & Restaurants" },
  ];
  const JUNTAR = { clips: "youtube", explainer: "motion", ugc: "reels", fashion: "reels", events: "reels", sports: "reels", realestate: "business", travel: "business", auto: "business" };
  const juntar = (c) => [].concat(c).map((x) => JUNTAR[x] || x).filter((x, n, a) => a.indexOf(x) === n);
  // categoria do site (pt) -> categoria da página em inglês
  const MAPA = { influencers: "reels", empresarial: "business", gastronomico: "food", youtube: "youtube", "motion-graphics": "motion", eventos: "reels", "video-com-ia": "ai",
    documentario: "documentary", "portifolio-eua": "reels" };
  const NOMES = { "Aniversário": "Birthday Event", "Infográfico": "Infographic", "Frelas Gastronomia": "Restaurant Projects", "Lótus Contabilidade": "Lotus Accounting", "Mesa do Tempo": "Mesa do Tempo (YouTube)",
    "Explainers e Motion": "Motion design", "Reels": "Before and after reel", "Documentários": "Documentary" };

  // Quantos vídeos de cada cliente aparecem (os primeiros da lista). "padrao" vale para quem não estiver aqui.
  const MAX_POR_CLIENTE = { padrao: 4, "Infográfico": 1, "Aniversário": 2,
    // Mesmo cenário em todos os vídeos: só 2 de cada, para não parecer repetido (07/12/2026)
    "Bluemetrix": 2, "Grupo Capital": 2, "Lótus Contabilidade": 2, "Frelas Gastronomia": 2, "7x7 Allan": 3, "Nerdsburguer": 4,
    // Os 2 "before and after" desta pasta são os mesmos dos destaques (before-after-reel-3 e -5)
    "portifolio-eua:Reels": 0,
    // YouTube: 5 no total (2 destaques do work-extras.js + 2 do 7x7 Allan + 1 da Mesa do Tempo)
    "youtube:7x7 Allan": 2, "youtube:Mesa do Tempo": 1 };

  // Vídeos do site em português que já aparecem nos destaques (work-extras.js): ficam de fora para não repetir
  const REPETIDOS = new Set([
    "assets/midia/video-com-ia/adocs-property-mailers/01-property-mailers.mp4",
    "yt:1bMs1gvvmUA",
    "assets/midia/portifolio-eua/reels/08-brightside-rowing.mp4",
    "assets/midia/documentario/documentarios/01-documentary-preview.mp4",
    "assets/midia/documentario/documentarios/02-dinossauros.mp4",
    "assets/midia/documentario/documentarios/03-nuremberg.mp4",
    "assets/midia/documentario/documentarios/04-jared.mp4",
    "assets/midia/documentario/documentarios/05-megalodon.mp4",
    "assets/midia/gastronomico/izakaya-gaijin/01-djo1fr3tsqk.mp4",
    "assets/midia/gastronomico/izakaya-gaijin/03-dimxj6ws9ev.mp4",
    "assets/midia/gastronomico/izakaya-gaijin/04-dhzmikhsrrc.mp4",
    "assets/midia/gastronomico/nerdsburguer/06-dwhe9kugo5k.mp4",
    "assets/midia/gastronomico/nerdsburguer/27-dpe7k7bcanf.mp4",
    "assets/midia/motion-graphics/explainers-e-motion/01-grandpa-max.mp4",
    "assets/midia/motion-graphics/explainers-e-motion/02-percepcao-do-relogio.mp4",
    "assets/midia/motion-graphics/explainers-e-motion/02-us-vs-mexico.mp4",
    "assets/midia/motion-graphics/explainers-e-motion/03-youtube-editing.mp4",
    "assets/midia/motion-graphics/explainers-e-motion/04-notion.mp4",
    "assets/midia/portifolio-eua/reels/01-video-de-apresentacao.mp4",
    "assets/midia/portifolio-eua/reels/02-knicks-mahjong.mp4",
    "assets/midia/portifolio-eua/reels/04-hearthustle-before-after.mp4",
    "assets/midia/portifolio-eua/reels/06-digital-asset-empire.mp4",
    "assets/midia/portifolio-eua/reels/07-mario-zuniga-vermelho.mp4",
    "assets/midia/portifolio-eua/youtube/02-youtube-cinematic.mp4",
    "assets/midia/video-com-ia/anuncios-cinematograficos-com-ia/04-navio-porta-conteineres.mp4",
    "assets/midia/video-com-ia/anuncios-cinematograficos-com-ia/05-agencia-de-viagens.mp4",
    "assets/midia/portifolio-eua/automotivo/01-silverado-win-this.mp4",
    "assets/midia/portifolio-eua/automotivo/02-silverado-the-sound.mp4",
    "assets/midia/portifolio-eua/reels/10-lyrical-liquidity.mp4",
    "assets/midia/portifolio-eua/reels/11-barbearia-design-de-corte.mp4",
    "assets/midia/portifolio-eua/reels/12-barbearia-degrade.mp4",
    "assets/midia/portifolio-eua/reels/13-salao-corte-passo-a-passo.mp4",
    "yt:GJ_xzg0lY8o",
    "assets/midia/portifolio-eua/reels/09-casa-de-ferias.mp4",
    "assets/midia/motion-graphics/explainers-e-motion/07-herbal-pitahaya.mp4",
    "assets/midia/documentario/documentarios/09-cabos-submarinos.mp4",
    "assets/midia/documentario/documentarios/10-antarctica-shortcut.mp4",
    "assets/midia/youtube/cortes-do-youtube/01-corte-financas.mp4",
    "assets/midia/youtube/cortes-do-youtube/02-podcast-bem-estar.mp4",
    "yt:BmCNkSZKHd8",
    "yt:YvmUsIe6v_o",
    "assets/midia/video-com-ia/anuncios-cinematograficos-com-ia/01-video-ai-portfolio.mp4",
    "assets/midia/video-com-ia/anuncios-cinematograficos-com-ia/02-zone-of-genius.mp4",
    "assets/midia/video-com-ia/anuncios-cinematograficos-com-ia/03-middleman.mp4",
    "assets/midia/documentario/documentarios/06-lake-tahoe.mp4",
    "assets/midia/documentario/documentarios/07-binance-hack.mp4",
    "assets/midia/documentario/documentarios/08-davis-vs-garcia.mp4",
    "assets/midia/motion-graphics/explainers-e-motion/05-psicologia-animada.mp4",
    "assets/midia/motion-graphics/explainers-e-motion/06-dove-derma.mp4",
    "assets/midia/video-com-ia/comercial-de-perfume/01-perfume.mp4",
    "assets/midia/video-com-ia/minotauro-energy/01-bebida-dos-campeoes.mp4",
    "assets/midia/video-com-ia/minotauro-energy/02-energetico-blender.mp4",
    // Frelas Gastronomia: 02 e 03 são o mesmo chef do 01; fica o 01 e o 04 (Safras do Cerrado)
    "assets/midia/motion-graphics/juspago/02-filme-02.mp4",   // retirado pelo Pedro em 08/12/2026
    "assets/midia/gastronomico/frelas-gastronomia/02-dhqpwrwrzwy.mp4",
    "assets/midia/gastronomico/frelas-gastronomia/03-df-a0pgsle4.mp4",
  ]);
  const ocultos = new Set([...(typeof OCULTOS !== "undefined" ? OCULTOS : []), ...REPETIDOS]);
  const itens = [];
  (typeof WORK_EXTRAS !== "undefined" ? WORK_EXTRAS : []).forEach((it) => itens.push({ ...it, cliente: it.titulo, cat: juntar(it.categoria), destaque: true }));
  (typeof PROJETOS !== "undefined" ? PROJETOS : []).forEach((p) => {
    const cat = juntar(MAPA[p.categoria] || "reels");
    p.itens.filter((it) => !ocultos.has(it.src) && !ocultos.has(`yt:${it.id}`))
      .slice(0, MAX_POR_CLIENTE[`${p.categoria}:${p.titulo}`] ?? MAX_POR_CLIENTE[p.titulo] ?? MAX_POR_CLIENTE.padrao)
      .forEach((it) => itens.push({ ...it, cliente: NOMES[p.titulo] || p.titulo, cat }));
  });

  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const thumb = (it) => (it.tipo === "youtube" ? `https://img.youtube.com/vi/${it.id}/hqdefault.jpg` : it.poster);
  const nomeCat = (id) => (CATS.find((c) => c.id === id) || {}).nome || "";

  let atual = "all", lista = [], pos = 0;

  const marcas = new Set(itens.map((i) => i.cliente)).size;
  $("#stats").innerHTML = `<div class="stat"><b>${itens.length}+</b><span>videos in this portfolio</span></div><div class="stat"><b>${marcas}</b><span>clients & projects</span></div><div class="stat"><b>2023</b><span>editing professionally since</span></div>`;

  const cats = (i) => [].concat(i.cat);   // um vídeo pode estar em mais de uma aba
  const usadas = new Set(itens.flatMap(cats));
  $("#tabs").innerHTML = CATS.filter((c) => c.id === "all" || usadas.has(c.id))
    .map((c) => `<button class="tab${c.id === atual ? " is-on" : ""}" data-cat="${c.id}">${c.nome}</button>`).join("");
  $("#tabs").addEventListener("click", (e) => {
    const b = e.target.closest(".tab"); if (!b) return;
    atual = b.dataset.cat;
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("is-on", t === b));
    render();
  });

  function render() {
    lista = itens.filter((i) => atual === "all" || cats(i).includes(atual));
    $("#grid").innerHTML = lista.map((it, n) => {
      const largo = it.tipo === "youtube" || !it.vertical;
      const titulo = it.tipo === "youtube" && !it.destaque && it.titulo ? it.titulo : it.cliente;
      return `<button class="card${largo ? " card--wide" : ""}" data-n="${n}">
        <img class="card__img" src="${esc(thumb(it))}" alt="${esc(titulo)}" loading="lazy">
        <span class="card__play"></span>
        <span class="card__info"><b>${esc(titulo)}</b><span>${esc(nomeCat(cats(it).includes(atual) ? atual : cats(it)[0]))}</span></span>
      </button>`;
    }).join("");
  }

  function frame(it) {
    if (it.tipo === "youtube")
      return `<div class="modal__frame"><iframe src="https://www.youtube.com/embed/${esc(it.id)}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen title="${esc(it.titulo || it.cliente)}"></iframe></div>`;
    return `<div class="modal__frame${it.vertical ? " modal__frame--v" : ""}"><video src="${esc(it.src)}" poster="${esc(it.poster)}" controls autoplay playsinline></video></div>`;
  }
  function abrir(n) {
    pos = (n + lista.length) % lista.length;
    $("#modal-body").innerHTML = frame(lista[pos]);
    $("#count").textContent = `${pos + 1} / ${lista.length}`;
    $("#modal").classList.add("is-open");
  }
  function fechar() { $("#modal").classList.remove("is-open"); $("#modal-body").innerHTML = ""; }

  $("#grid").addEventListener("click", (e) => { const c = e.target.closest(".card"); if (c) abrir(+c.dataset.n); });
  $("#prev").addEventListener("click", () => abrir(pos - 1));
  $("#next").addEventListener("click", () => abrir(pos + 1));
  $("#modal").addEventListener("click", (e) => { if (e.target.id === "modal" || e.target.closest(".modal__close")) fechar(); });
  document.addEventListener("keydown", (e) => {
    if (!$("#modal").classList.contains("is-open")) return;
    if (e.key === "Escape") fechar();
    if (e.key === "ArrowRight") abrir(pos + 1);
    if (e.key === "ArrowLeft") abrir(pos - 1);
  });

  render();
})();
