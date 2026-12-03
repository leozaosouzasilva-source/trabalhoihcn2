// Protótipo HackaRun 2026 – dados fictícios, nada é enviado para servidor.

const TIPOS = {
  competir: {
    sigla: "CP", rotulo: "Competidor", titulo: "Inscrição para competir",
    sub: "Para quem vai participar da competição.",
    rows: [["Data", "11–14 NOV"], ["Local", "Palmas – TO"],
           ["Equipe", "Formada por sorteio no credenciamento"],
           ["Inclui", "Desafio e comprovante de inscrição"]],
    outro: "assistir", outroVerbo: "acompanhar o evento", outroTexto: "“Inscrição para assistir”",
    botao: "Inscrever-se para competir", participacao: "Competir"
  },
  assistir: {
    sigla: "PB", rotulo: "Público", titulo: "Inscrição para assistir",
    sub: "Para quem vai acompanhar o evento como público.",
    rows: [["Data", "11–14 NOV"], ["Local", "Palmas – TO"],
           ["Equipe", "Sem equipe"],
           ["Inclui", "Entrada como público e comprovante de inscrição"]],
    outro: "competir", outroVerbo: "competir", outroTexto: "“Inscrição para competir”",
    botao: "Inscrever-se para assistir", participacao: "Assistir"
  }
};

const $ = (id) => document.getElementById(id);
const telas = ["lista", "detalhes", "form", "confirmacao", "minhas"];
let tipoAtual = "competir";
let historico = [];            // pilha simples para o botão Voltar
let telaAtual = "lista";
let tentouEnviar = false;
let inscricoes = [];

// ---------- navegação ----------
function ir(tela, { empilhar = true } = {}) {
  if (empilhar && telaAtual !== tela) historico.push(telaAtual);
  telas.forEach((t) => ($("tela-" + t).hidden = t !== tela));
  telaAtual = tela;
  $("voltar-texto").textContent = tela === "lista" ? "Voltar ao evento" : "Voltar";
  window.scrollTo({ top: 0 });
  const titulo = document.querySelector("#tela-" + tela + " h1");
  if (titulo) titulo.focus();          // leitor de tela anuncia a nova tela
}

function voltar() {
  if (historico.length) ir(historico.pop(), { empilhar: false });
  else ir("lista", { empilhar: false });
}

// ---------- detalhes ----------
function mostrarDetalhes(tipo) {
  tipoAtual = tipo;
  const d = TIPOS[tipo];
  $("det-sigla").textContent = d.sigla;
  $("det-rotulo").textContent = d.rotulo;
  $("t-detalhes").textContent = d.titulo;
  $("det-sub").textContent = d.sub;
  $("det-info").innerHTML = d.rows
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  $("det-outro-verbo").textContent = d.outroVerbo;
  $("det-outro").textContent = d.outroTexto;
  $("det-outro").dataset.tipo = d.outro;
  $("btn-inscrever").firstElementChild.textContent = d.botao;
  ir("detalhes");
}

// ---------- formulário ----------
function abrirFormulario() {
  tentouEnviar = false;
  $("form-resumo").textContent = "HackaRun 2026 · " + TIPOS[tipoAtual].participacao;
  limparErros();
  $("btn-enviar").firstElementChild.textContent = "Confirmar inscrição";
  ir("form");
}

const REGRAS = {
  nome: (v) => (v.trim().length < 3 ? "Digite seu nome completo (pelo menos 3 letras)." : ""),
  email: (v) => {
    if (!v.trim()) return "Digite seu e-mail institucional.";
    if (!v.includes("@")) return "Falta o @. Ex.: nome@faculdade.edu";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())) return "E-mail incompleto. Ex.: nome@faculdade.edu";
    return "";
  },
  turma: (v) => (!v ? "Escolha a sua turma." : "")
};

function limparErros() {
  Object.keys(REGRAS).forEach((campo) => marcar(campo, ""));
  $("erro-resumo").hidden = true;
}

function marcar(campo, msg) {
  const input = $(campo), erro = $("erro-" + campo);
  input.closest(".campo").classList.toggle("invalido", !!msg);
  input.setAttribute("aria-invalid", msg ? "true" : "false");
  erro.textContent = msg ? "▲ " + msg : "";
  erro.hidden = !msg;
}

function validar() {
  const erros = [];
  for (const campo of Object.keys(REGRAS)) {
    const msg = REGRAS[campo]($(campo).value);
    marcar(campo, msg);
    if (msg) erros.push(campo);
  }
  return erros;
}

function enviar(e) {
  e.preventDefault();
  const erros = validar();
  if (erros.length) {
    // Os dados digitados continuam nos campos: nada é apagado.
    tentouEnviar = true;
    const n = erros.length;
    $("erro-resumo").innerHTML =
      `<strong>Inscrição ainda NÃO enviada.</strong><span>${n} ${n === 1 ? "campo precisa" : "campos precisam"} de correção.</span>`;
    $("erro-resumo").hidden = false;
    $("btn-enviar").firstElementChild.textContent = "Corrigir e enviar";
    $(erros[0]).focus();
    return;
  }
  concluir();
}

// Depois do primeiro erro, o aviso do campo some assim que a pessoa corrige
// (enquanto digita, e não ao sair do campo, para o botão não "pular" na hora do clique).
["nome", "email", "turma"].forEach((campo) => {
  const evento = campo === "turma" ? "change" : "input";
  $(campo).addEventListener(evento, () => { if (tentouEnviar) marcar(campo, REGRAS[campo]($(campo).value)); });
});

// ---------- confirmação ----------
function concluir() {
  const d = TIPOS[tipoAtual];
  const protocolo = "#HR-2026-" + String(Math.floor(Math.random() * 9000) + 1000) + " (fictício)";
  const nova = { participacao: d.participacao, evento: "HackaRun 2026", data: "11–14 NOV · Palmas – TO",
                 nome: $("nome").value.trim(), protocolo };
  inscricoes.push(nova);
  salvar();
  $("conf-info").innerHTML = [
    ["Participação", nova.participacao], ["Evento", nova.evento], ["Data e local", nova.data],
    ["Protocolo", nova.protocolo], ["Situação", "Inscrição confirmada"]
  ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  $("form").reset();
  historico = ["lista"];
  ir("confirmacao", { empilhar: false });
}

// ---------- minhas inscrições ----------
function mostrarMinhas() {
  const ul = $("lista-minhas");
  ul.innerHTML = inscricoes.map((i) =>
    `<li><strong>${i.evento} · ${i.participacao}</strong><span class="muted">${i.data}<br>${i.protocolo}</span></li>`).join("");
  $("vazio").hidden = inscricoes.length > 0;
  ir("minhas");
}

function salvar() { try { localStorage.setItem("hackarun-proto", JSON.stringify(inscricoes)); } catch (e) {} }
function carregar() { try { inscricoes = JSON.parse(localStorage.getItem("hackarun-proto")) || []; } catch (e) { inscricoes = []; } }

// ---------- eventos ----------
document.querySelectorAll("[data-tipo]").forEach((b) =>
  b.addEventListener("click", () => mostrarDetalhes(b.dataset.tipo)));
$("det-outro").addEventListener("click", (e) => mostrarDetalhes(e.currentTarget.dataset.tipo));
$("btn-inscrever").addEventListener("click", abrirFormulario);
$("form").addEventListener("submit", enviar);
$("btn-voltar").addEventListener("click", voltar);
$("btn-minhas").addEventListener("click", mostrarMinhas);
$("conf-minhas").addEventListener("click", mostrarMinhas);
$("conf-evento").addEventListener("click", () => { historico = []; ir("lista", { empilhar: false }); });
$("logo").addEventListener("click", (e) => { e.preventDefault(); historico = []; ir("lista", { empilhar: false }); });

carregar();
