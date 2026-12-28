// Número com 55 + DDD, só dígitos. Exemplo: "5511900000000". Vazio = a página não mostra WhatsApp.
const WHATSAPP = "";
// Os exemplos da abertura. Para trocar um, mude aqui e a imagem em img/<id>.webp.
const EXEMPLOS = [
  { id: "confeitaria", ramo: "Confeitaria", nome: "Forminha", frase: "O cliente monta a caixa de docinhos e vê o preço na hora.", link: "https://forminha-six.vercel.app" },
  { id: "salao", ramo: "Salão", nome: "Madeixa", frase: "A cliente escolhe os serviços e vê o tempo, o preço e os dias livres.", link: "https://madeixa-nine.vercel.app" },
  { id: "barbearia", ramo: "Barbearia", nome: "Black Crown", frase: "O cliente vê os serviços, os planos e a equipe e pede um horário.", link: "https://barbearia-black-crown.vercel.app" },
  { id: "academia", ramo: "Academia", nome: "FORJA", frase: "O aluno vê a estrutura, as modalidades e os planos e chama no WhatsApp.", link: "https://forja-academia-beta.vercel.app" },
  { id: "restaurante", ramo: "Restaurante", nome: "Osteria Lume", frase: "O cliente abre o cardápio pelo QR Code da mesa e busca o prato.", link: "https://osteria-lume.vercel.app/pt" },
  { id: "loja", ramo: "Loja", nome: "Varal", frase: "O cliente escolhe as peças, e o pedido sai pronto para o WhatsApp.", link: "https://varal-nine.vercel.app" },
];
(function () {
  const $ = (s) => document.querySelector(s), n = EXEMPLOS.length, fones = $("#fones");
  const calmo = matchMedia("(prefers-reduced-motion: reduce)");
  let atual = 0;
  $("#ramos").innerHTML = EXEMPLOS.map((e, i) => `<button type="button" data-i="${i}">${e.ramo}</button>`).join("");
  fones.innerHTML = EXEMPLOS.map((e, i) => `<button type="button" class="fone" data-i="${i}"><img src="img/${e.id}.webp" width="780" height="1600" alt="" draggable="false"></button>`).join("");
  const lugar = (i, a) => ((i - a + 1 + n) % n) - 1; // -1 à esquerda, 0 no centro, 1 em diante à direita

  function mostrar(novo) {
    const passo = lugar(novo, atual);
    [...fones.children].forEach((f, i) => {
      const antes = lugar(i, atual), depois = lugar(i, novo), volta = passo && depois !== antes - passo;
      if (volta) { f.style.transition = "none"; f.style.setProperty("--lugar", depois); f.offsetWidth; f.style.transition = ""; if (!calmo.matches) f.animate([{ opacity: 0 }, {}], { duration: 260, easing: "ease-out" }); }
      f.style.setProperty("--lugar", depois); f.dataset.lugar = Math.min(depois, 3);
      f.setAttribute("aria-label", depois ? `Mostrar ${EXEMPLOS[i].nome}` : `Abrir o exemplo ${EXEMPLOS[i].nome}`);
      f.tabIndex = depois ? -1 : 0;
    });
    atual = novo; const e = EXEMPLOS[novo];
    document.documentElement.dataset.ramo = e.id;
    [...$("#ramos").children].forEach((b, i) => b.setAttribute("aria-pressed", i === novo));
    $("#legenda").innerHTML = `<p><strong>${e.nome}.</strong> ${e.frase}</p><a href="${e.link}" target="_blank" rel="noopener">Abrir o exemplo</a>`;
  }
  $("#ramos").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) mostrar(+b.dataset.i); });
  let inicio = null, deslizou = false;
  fones.addEventListener("pointerdown", (e) => { inicio = e.clientX; deslizou = false; });
  fones.addEventListener("pointercancel", () => { inicio = null; });
  fones.addEventListener("pointerup", (e) => { if (inicio === null) return; const d = e.clientX - inicio; inicio = null; if (Math.abs(d) > 36) { deslizou = true; mostrar((atual + (d < 0 ? 1 : n - 1)) % n); } });
  fones.addEventListener("click", (e) => {
    if (deslizou) { deslizou = false; return; }
    const f = e.target.closest(".fone"); if (!f) return;
    if (+f.dataset.i === atual) window.open(EXEMPLOS[atual].link, "_blank", "noopener"); else mostrar(+f.dataset.i);
  });
  mostrar(0);
  if (WHATSAPP) {
    const link = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Olá, Leandro! Vi seus exemplos e quero falar sobre um site.")}`;
    for (const b of [$("#acao"), $("#fimAcao")]) { b.href = link; b.target = "_blank"; b.rel = "noopener"; b.textContent = "Falar comigo no WhatsApp"; }
    $("#contatoTexto").textContent = "Me conte qual é o seu negócio e o que você precisa.";
  }
})();
