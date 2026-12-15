// ============================================================
// CONFIGURAÇÃO: troque pelos dados reais da Albmar
// WhatsApp: código do país + DDD + número, só dígitos (ex.: 5519999999999)
// ============================================================
const CONFIG = {
  whatsapp: "5500000000000",
  whatsappExibido: "(00) 00000-0000",
  telefone: "0000000000",
  telefoneExibido: "(00) 0000-0000",
  email: "contato@albmar.com.br"
};

// Links de contato
const waBase = "https://wa.me/" + CONFIG.whatsapp;
const wa = document.getElementById("wa-link");
wa.href = waBase;
wa.textContent = CONFIG.whatsappExibido;
wa.target = "_blank";
wa.rel = "noopener";

const tel = document.getElementById("tel-link");
tel.href = "tel:+55" + CONFIG.telefone;
tel.textContent = CONFIG.telefoneExibido;

const mail = document.getElementById("mail-link");
mail.href = "mailto:" + CONFIG.email;
mail.textContent = CONFIG.email;

document.getElementById("year").textContent = new Date().getFullYear();

// Menu mobile
const btn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");
btn.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  btn.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    nav.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
  }
});

// Formulário -> mensagem no WhatsApp
const form = document.getElementById("form");
const err = document.getElementById("form-error");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  const nome = (d.nome || "").trim();
  const bairro = (d.bairro || "").trim();
  const itens = (d.itens || "").trim();

  if (!nome || !bairro || !itens) {
    err.hidden = false;
    return;
  }
  err.hidden = true;

  const linhas = [
    "Olá, Albmar! Gostaria de um orçamento.",
    "",
    "Nome: " + nome,
    d.empresa && d.empresa.trim() ? "Empresa: " + d.empresa.trim() : null,
    "Tipo de negócio: " + d.tipo,
    "Entrega em: " + bairro,
    "",
    "Itens:",
    itens
  ].filter((l) => l !== null);

  window.open(waBase + "?text=" + encodeURIComponent(linhas.join("\n")), "_blank", "noopener");
});
