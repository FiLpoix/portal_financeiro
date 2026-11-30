// Finanças em Dia — scripts.js
const LIMITE_MESES = 60;
const LIMITE_DEPOSITOS = 1200; // evita repetição infinita (100 anos)

// ---------- Funções de apoio ----------
const moeda = function (valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
};

// Mostra uma mensagem na própria página, substituindo a anterior.
function mostrar(id, texto, classe) {
  const el = document.getElementById(id);
  el.innerText = texto;
  el.className = "resultado " + classe;
}

function erro(id, mensagem) {
  mostrar(id, mensagem, "ruim");
  return null;
}

// Lê e valida um campo numérico. Devolve o número ou null (já exibindo o erro).
// opc: { zero: aceita 0, neg: aceita negativos, max: limite, inteiro: só inteiros }
function lerNumero(id, rotulo, resId, opc) {
  const texto = document.getElementById(id).value.trim().replace(",", ".");
  if (texto === "") {
    return erro(resId, "Preencha o campo " + rotulo + ".");
  }
  const n = Number(texto);
  if (isNaN(n) || !isFinite(n)) {
    return erro(resId, "O campo " + rotulo + " deve conter um valor numérico.");
  }
  if (!opc.neg && n < 0) {
    return erro(resId, "O campo " + rotulo + " não aceita valores negativos.");
  }
  if (!opc.neg && !opc.zero && n === 0) {
    return erro(resId, "Informe um valor numérico maior que zero em " + rotulo + ".");
  }
  if (opc.max !== undefined && n > opc.max) {
    return erro(resId, "O campo " + rotulo + " deve ser no máximo " + opc.max + ".");
  }
  if (opc.inteiro && parseInt(texto, 10) !== n) {
    return erro(resId, "O campo " + rotulo + " exige um número inteiro.");
  }
  return n;
}

// Lê um campo Sim/Não. Devolve true, false ou null (erro).
function lerSimNao(id, rotulo, resId) {
  const v = document.getElementById(id).value;
  if (v === "") {
    return erro(resId, "Selecione uma opção em: " + rotulo + ".");
  }
  if (v !== "sim" && v !== "nao") {
    return erro(resId, "Opção inválida em: " + rotulo + ".");
  }
  return v === "sim";
}

function corDoSaldo(saldo) {
  if (saldo > 0) {
    return "bom";
  } else if (saldo === 0) {
    return "alerta";
  } else {
    return "ruim";
  }
}

// ---------- 1. Saldo e situação financeira ----------
function calcularSaldo() {
  const receita = lerNumero("receita", "receita mensal", "res1", {});
  if (receita === null) { return null; }
  const despesas = lerNumero("despesas", "despesas mensais", "res1", { zero: true });
  if (despesas === null) { return null; }
  return Math.round((receita - despesas) * 100) / 100;
}

function mostrarSaldo() {
  const saldo = calcularSaldo();
  if (saldo !== null) {
    mostrar("res1", "Saldo disponível: " + moeda(saldo) + ".", corDoSaldo(saldo));
  }
}

function classificarSituacao() {
  const saldo = calcularSaldo();
  if (saldo === null) { return; }
  let texto;
  if (saldo > 0) {
    texto = "Superávit: sobram " + moeda(saldo) + " por mês.";
  } else if (saldo === 0) {
    texto = "Equilíbrio: as receitas cobrem exatamente as despesas.";
  } else {
    texto = "Déficit: faltam " + moeda(Math.abs(saldo)) + " por mês.";
  }
  mostrar("res1", texto, corDoSaldo(saldo));
}

// ---------- 2. Capacidade de economia ----------
function verificarEconomia() {
  const saldo = lerNumero("saldoCap", "saldo mensal", "res2", { neg: true });
  if (saldo === null) { return; }
  const divida = lerSimNao("divida", "dívidas atrasadas", "res2");
  if (divida === null) { return; }
  const reserva = lerSimNao("reserva", "reserva financeira", "res2");
  if (reserva === null) { return; }
  const extra = lerSimNao("extra", "renda extra", "res2");
  if (extra === null) { return; }

  if (saldo > 0 && !divida && (reserva || extra)) {
    mostrar("res2", "Você está apto a assumir uma nova meta de economia.", "bom");
  } else {
    mostrar("res2", "Ainda não é o momento de assumir uma nova meta. Saldo positivo, nenhuma dívida atrasada e reserva ou renda extra são necessários.", "alerta");
  }
}

// ---------- 3. Modalidade de investimento (switch) ----------
function calcularRendimento() {
  const valor = lerNumero("valorInv", "valor investido", "res3", {});
  if (valor === null) { return; }
  const modalidade = document.getElementById("modalidade").value;
  let taxa;
  let nome;
  switch (modalidade) {
    case "poupanca": taxa = 0.5; nome = "Poupança"; break;
    case "cdb": taxa = 0.8; nome = "CDB"; break;
    case "lci": taxa = 0.7; nome = "LCI"; break;
    default:
      mostrar("res3", "Selecione uma modalidade de investimento válida.", "ruim");
      return;
  }
  const rendimento = valor * taxa / 100;
  mostrar("res3", nome + " (" + String(taxa).replace(".", ",") + "% ao mês): rendimento de " + moeda(rendimento) + " em um mês.", "bom");
}

// ---------- 4. Evolução do investimento (for) ----------
function simularEvolucao() {
  const inicial = lerNumero("inicial", "valor inicial", "res4", {});
  if (inicial === null) { return; }
  const taxa = lerNumero("taxa", "taxa mensal", "res4", { max: 100 });
  if (taxa === null) { return; }
  const meses = lerNumero("meses", "meses", "res4", { inteiro: true, max: LIMITE_MESES });
  if (meses === null) { return; }

  let saldo = inicial;
  let texto = "Simulação realizada com sucesso.\n";
  for (let m = 1; m <= meses; m++) {
    saldo = saldo * (1 + taxa / 100);
    texto += "Mês " + m + ": " + moeda(saldo) + "\n";
  }
  mostrar("res4", texto, "bom");
}

// ---------- 5. Meta financeira (while) ----------
function simularMeta() {
  const meta = lerNumero("meta", "meta", "res5", {});
  if (meta === null) { return; }
  const deposito = lerNumero("deposito", "depósito mensal", "res5", {});
  if (deposito === null) { return; }

  let acumulado = 0;
  let depositos = 0;
  while (acumulado < meta && depositos < LIMITE_DEPOSITOS) {
    acumulado += deposito;
    depositos++;
  }
  if (acumulado >= meta) {
    mostrar("res5", "Serão necessários " + depositos + " depósitos mensais de " + moeda(deposito) + " para atingir a meta.", "bom");
  } else {
    mostrar("res5", "A meta informada ainda não foi atingida após " + LIMITE_DEPOSITOS + " depósitos. Aumente o depósito mensal.", "alerta");
  }
}

// ---------- Funcionalidades adicionais ----------
function saudar() {
  const nome = document.getElementById("nome").value.trim();
  if (nome === "") {
    mostrar("msgNome", "Informe seu nome para receber a saudação.", "ruim");
  } else if (!isNaN(Number(nome))) {
    mostrar("msgNome", "O nome não pode conter apenas números.", "ruim");
  } else {
    document.getElementById("saudacao").innerText = "Olá, " + nome + "! Bem-vindo(a) ao Finanças em Dia.";
    mostrar("msgNome", "Saudação atualizada.", "bom");
  }
}

function alternarTema() {
  document.body.classList.toggle("escuro");
  const escuro = document.body.classList.contains("escuro");
  document.getElementById("btnTema").innerText = escuro ? "Tema claro" : "Tema escuro";
}

function alternarTabela() {
  const caixa = document.getElementById("tabelaBox");
  caixa.classList.toggle("oculto");
  const oculta = caixa.classList.contains("oculto");
  document.getElementById("btnSecao").innerText = oculta ? "Mostrar tabela" : "Ocultar tabela";
}

function limparSimulador(n) {
  document.getElementById("sim" + n).reset();
  mostrar("res" + n, "", "");
}

function limparTudo() {
  for (let n = 1; n <= 5; n++) {
    limparSimulador(n);
  }
}

// ---------- Eventos ----------
function ligar(id, funcao) {
  document.getElementById(id).addEventListener("click", funcao);
}

ligar("btnNome", saudar);
ligar("btnTema", alternarTema);
ligar("btnSecao", alternarTabela);
ligar("btnLimparTudo", limparTudo);
ligar("btnSaldo", mostrarSaldo);
ligar("btnSituacao", classificarSituacao);
ligar("btnEconomia", verificarEconomia);
ligar("btnRendimento", calcularRendimento);
ligar("btnEvolucao", simularEvolucao);
ligar("btnMeta", simularMeta);

// Um botão "Limpar" por simulador (funções anônimas)
for (let i = 1; i <= 5; i++) {
  ligar("limpar" + i, function () {
    limparSimulador(i);
  });
}

// Impede que Enter envie os formulários e recarregue a página
document.addEventListener("submit", function (evento) {
  evento.preventDefault();
});
