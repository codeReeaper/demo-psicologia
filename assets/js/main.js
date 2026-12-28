/* ============================================================
   DEMO — Victor Andrade · Psicologia e Psicanálise
   JavaScript da página:
   1. Menu mobile (abre/fecha)
   2. Animação leve de entrada ao rolar
   3. Formulário de agendamento → monta a mensagem e abre
      o WhatsApp (PLACEHOLDER: trocar o número abaixo)
   ============================================================ */

// PLACEHOLDER: trocar pelo WhatsApp real da profissional
// Formato: 55 + DDD + número, só dígitos. Ex.: 5521999999999
const WHATSAPP_NUMERO = "5500000000000";

/* ---------- 1. Menu mobile ---------- */
const menuBotao = document.getElementById("menuBotao");
const menu = document.getElementById("menu");

menuBotao.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  menuBotao.setAttribute("aria-expanded", aberto);
  menuBotao.textContent = aberto ? "✕" : "☰";
});

// Fecha o menu ao clicar em um link (navegação na mesma página)
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("aberto");
    menuBotao.setAttribute("aria-expanded", "false");
    menuBotao.textContent = "☰";
  });
});

/* ---------- 2. Animação de entrada ---------- */
// Elementos com .revelar aparecem suavemente quando entram na tela.
// Se o navegador não suportar ou o JS falhar, o CSS de
// prefers-reduced-motion mantém tudo visível.
const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".revelar").forEach((el) => observador.observe(el));

/* ---------- 3. Formulário → WhatsApp ---------- */
// Monta uma mensagem educada com nome + preferência + recado
// e abre o wa.me. Nada é salvo: é só um atalho para o WhatsApp.
const formulario = document.getElementById("formAgendamento");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nome = document.getElementById("campoNome").value.trim();
  const preferencia = formulario.querySelector(
    'input[name="preferencia"]:checked'
  ).value;
  const recado = document.getElementById("campoMensagem").value.trim();

  let mensagem = "Olá!";
  if (nome) mensagem += ` Meu nome é ${nome}.`;
  mensagem += " Gostaria de agendar uma primeira conversa.";
  if (preferencia === "online") mensagem += " Prefiro atendimento online.";
  if (preferencia === "presencial") mensagem += " Prefiro atendimento presencial.";
  if (preferencia === "ainda não sei") mensagem += " Ainda não sei se prefiro online ou presencial.";
  if (recado) mensagem += ` ${recado}`;

  const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, "_blank", "noopener");
});
