// Número com 55 + DDD, só dígitos. Exemplo: "5511900000000". Vazio = a página não mostra WhatsApp.
const WHATSAPP = "";
// Cada exemplo pinta a página: "titulo" entra na segunda linha, e as cores e a letra ficam em css/site.css.
const EXEMPLOS = [
  { id: "confeitaria", ramo: "Confeitaria", titulo: "da sua confeitaria.", nome: "Forminha", frase: "O cliente monta a caixa de docinhos e vê o preço na hora.", link: "https://forminha-six.vercel.app" },
  { id: "salao", ramo: "Salão", titulo: "do seu salão.", nome: "Madeixa", frase: "A cliente escolhe os serviços e vê o tempo, o preço e os dias livres.", link: "https://madeixa-nine.vercel.app" },
  { id: "barbearia", ramo: "Barbearia", titulo: "da sua barbearia.", nome: "Black Crown", frase: "O cliente vê os serviços, os planos e a equipe e pede um horário.", link: "https://barbearia-black-crown.vercel.app" },
  { id: "academia", ramo: "Academia", titulo: "da sua academia.", nome: "FORJA", frase: "O aluno vê a estrutura, as modalidades e os planos e chama no WhatsApp.", link: "https://forja-academia-beta.vercel.app" },
  { id: "restaurante", ramo: "Restaurante", titulo: "do seu restaurante.", nome: "Osteria Lume", frase: "O cliente abre o cardápio pelo QR Code da mesa e busca o prato.", link: "https://osteria-lume.vercel.app/pt" },
  { id: "loja", ramo: "Loja", titulo: "da sua loja.", nome: "Varal", frase: "O cliente escolhe as peças, e o pedido sai pronto para o WhatsApp.", link: "https://varal-nine.vercel.app" },
];
{
  const $ = (s) => document.querySelector(s);
  const calmo = matchMedia("(prefers-reduced-motion: reduce)");
  $("#fotos").innerHTML = EXEMPLOS.map((e) => `<img data-id="${e.id}" src="img/foto-${e.id}.webp" alt="">`).join("");
  $("#fotosFim").innerHTML = EXEMPLOS.map((e) => `<img data-id="${e.id}" src="img/foto-${e.id}.webp" alt="" loading="lazy">`).join("");
  $("#fone").innerHTML = EXEMPLOS.map((e) => `<img data-id="${e.id}" src="img/${e.id}.webp" width="780" height="1600" alt="">`).join("");
  $("#ramos").innerHTML = EXEMPLOS.map((e, i) => `<button type="button" data-i="${i}">${e.ramo}</button>`).join("");
  const mostrar = (i, anima) => {
    const e = EXEMPLOS[i];
    document.documentElement.dataset.ramo = e.id;
    for (const f of document.querySelectorAll(".fotos img, #fone img")) f.classList.toggle("ativa", f.dataset.id === e.id);
    [...$("#ramos").children].forEach((b, n) => b.setAttribute("aria-pressed", n === i));
    $("#ramoTitulo").textContent = e.titulo;
    $("#legenda").innerHTML = `<strong>${e.nome}</strong> ${e.frase}`;
    for (const a of [$("#abrir"), $("#fone")]) a.href = e.link;
    $("#abrir").textContent = `Abrir ${e.nome}`;
    $("#fone").setAttribute("aria-label", `Abrir ${e.nome}`);
    if (anima && !calmo.matches) $("h1").animate([{ opacity: 0, transform: "translateY(8px)" }, {}], { duration: 260, easing: "ease-out" });
  };
  $("#ramos").addEventListener("click", (ev) => { const b = ev.target.closest("button"); if (b) mostrar(+b.dataset.i, true); });
  mostrar(0);
  const menu = (aberto) => { document.body.classList.toggle("menu-aberto", aberto); $("#abre").setAttribute("aria-expanded", aberto); $("#abre").setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu"); };
  $("#abre").addEventListener("click", () => menu(!document.body.classList.contains("menu-aberto")));
  $("#menu").addEventListener("click", (ev) => { if (ev.target.closest("a")) menu(false); });
  addEventListener("keydown", (ev) => { if (ev.key === "Escape") menu(false); });
  if (WHATSAPP) {
    const b = $("#fimAcao");
    b.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Olá, Leandro! Vi seus exemplos e quero falar sobre um site.")}`;
    b.target = "_blank"; b.rel = "noopener"; b.textContent = "Falar comigo no WhatsApp";
    $("#contatoTexto").textContent = "Me conte qual é o seu negócio e o que você precisa.";
  }
}

// Sobre a foto, o menu não tem fundo. Ao rolar, ganha fundo para continuar legível.
(() => {
  const topo = document.querySelector(".topo");
  const ver = () => topo.toggleAttribute("data-rolou", window.scrollY > 40);
  ver();
  window.addEventListener("scroll", ver, { passive: true });
})();
