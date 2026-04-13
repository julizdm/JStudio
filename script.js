const btnCadastrar = document.getElementById("btnCadastrar");
const btnAgendar = document.getElementById("btnAgendar");
const btnCadastrarServico = document.getElementById("btnCadastrarServico");
const btnSalvarHorario = document.getElementById("btnSalvarHorario");
const btnSalvarMeta = document.getElementById("btnSalvarMeta");
const btnSalvarNomeStudio = document.getElementById("btnSalvarNomeStudio");

const listaClientes = document.getElementById("listaClientes");
const listaAgendamentos = document.getElementById("listaAgendamentos");
const listaServicos = document.getElementById("listaServicos");
const listaProximosAgendamentos = document.getElementById("listaProximosAgendamentos");

const selectCliente = document.getElementById("clienteAgendamento");
const selectServico = document.getElementById("servicoAgendamento");
const selectHorario = document.getElementById("horario");

const totalClientesEl = document.getElementById("totalClientes");
const agendamentosSemanaEl = document.getElementById("agendamentosSemana");
const faturamentoSemanalEl = document.getElementById("faturamentoSemanal");
const lucroSemanalEl = document.getElementById("lucroSemanal");
const statusAgendaEl = document.getElementById("statusAgenda");
const heroStatusChip = document.getElementById("heroStatusChip");

const graficoCircularAgenda = document.getElementById("graficoCircularAgenda");
const porcentagemAgendaEl = document.getElementById("porcentagemAgenda");
const textoAgendaEl = document.getElementById("textoAgenda");

const graficoCircularFaturamento = document.getElementById("graficoCircularFaturamento");
const porcentagemMetaEl = document.getElementById("porcentagemMeta");
const textoMetaEl = document.getElementById("textoMeta");
const metaSemanalInput = document.getElementById("metaSemanalInput");
const metaSemanalResumo = document.getElementById("metaSemanalResumo");
const faltanteMeta = document.getElementById("faltanteMeta");
const ticketMedio = document.getElementById("ticketMedio");

const resumoHorarios = document.getElementById("resumoHorarios");
const agendaVisual = document.getElementById("agendaVisual");
const dataAgendaVisual = document.getElementById("dataAgendaVisual");
const semanaDashboard = document.getElementById("semanaDashboard");

const financeEntradas = document.getElementById("financeEntradas");
const financeCustos = document.getElementById("financeCustos");
const financeLucro = document.getElementById("financeLucro");
const financeQtd = document.getElementById("financeQtd");
const financeSemanaTexto = document.getElementById("financeSemanaTexto");
const financeMeta = document.getElementById("financeMeta");
const financeResultadoMeta = document.getElementById("financeResultadoMeta");

const nomeStudioTopo = document.getElementById("nomeStudioTopo");
const nomeStudioHero = document.getElementById("nomeStudioHero");
const nomeStudioInput = document.getElementById("nomeStudioInput");

const navButtons = document.querySelectorAll(".nav-btn");
const tabContents = document.querySelectorAll(".tab-content");

const fabNovoAgendamento = document.getElementById("fabNovoAgendamento");
const fabMenu = document.getElementById("fabMenu");
const atalhoAgenda = document.getElementById("atalhoAgenda");
const atalhoNovoCliente = document.getElementById("atalhoNovoCliente");
const atalhoNovoServico = document.getElementById("atalhoNovoServico");
const atalhoNovoAgendamento = document.getElementById("atalhoNovoAgendamento");

let clientes = JSON.parse(localStorage.getItem("clientes")) || [];
let servicos = JSON.parse(localStorage.getItem("servicos")) || [];
let agendamentos = JSON.parse(localStorage.getItem("agendamentos")) || [];
let metaSemanal = Number(localStorage.getItem("metaSemanal")) || 0;
let nomeStudio = localStorage.getItem("nomeStudio") || "Jam Studio";

let configuracaoHorarios = JSON.parse(localStorage.getItem("configuracaoHorarios")) || {
  horaInicio: "",
  horaFim: "",
  intervalo: ""
};

init();

function init() {
  definirDataPadraoAgenda();
  definirSemanaPadraoDashboard();
  aplicarNomeStudio();
  renderClientes();
  renderServicos();
  renderAgendamentos();
  atualizarSelectClientes();
  atualizarSelectServicos();
  atualizarHorarios();
  mostrarResumoHorarios();
  preencherConfiguracaoHorarios();
  renderAgendaVisual();
  atualizarDashboard();
  if (metaSemanalInput) metaSemanalInput.value = metaSemanal || "";
  if (nomeStudioInput) nomeStudioInput.value = nomeStudio;
  fecharFabMenu();
}

/* ------------------ ABAS ------------------ */

navButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const target = button.dataset.tab;
    abrirAba(target);
  });
});

function abrirAba(nomeAba) {
  navButtons.forEach(function (btn) {
    btn.classList.remove("active");
  });

  tabContents.forEach(function (tab) {
    tab.classList.remove("active");
  });

  const botao = document.querySelector(`.nav-btn[data-tab="${nomeAba}"]`);
  const tab = document.getElementById(nomeAba + "Tab");

  if (botao) botao.classList.add("active");
  if (tab) tab.classList.add("active");
}

/* ------------------ FAB ------------------ */

if (fabNovoAgendamento) {
  fabNovoAgendamento.addEventListener("click", function () {
    if (fabMenu.classList.contains("open")) {
      fecharFabMenu();
    } else {
      fabMenu.classList.add("open");
    }
  });
}

function fecharFabMenu() {
  if (fabMenu) fabMenu.classList.remove("open");
}

document.addEventListener("click", function (event) {
  const clicouNoFab = fabNovoAgendamento && fabNovoAgendamento.contains(event.target);
  const clicouNoMenu = fabMenu && fabMenu.contains(event.target);

  if (!clicouNoFab && !clicouNoMenu) {
    fecharFabMenu();
  }
});

if (atalhoAgenda) {
  atalhoAgenda.addEventListener("click", function () {
    abrirAba("agenda");
    fecharFabMenu();
  });
}

if (atalhoNovoCliente) {
  atalhoNovoCliente.addEventListener("click", function () {
    abrirAba("clientes");
    fecharFabMenu();
    setTimeout(function () {
      document.getElementById("nome")?.focus();
    }, 150);
  });
}

if (atalhoNovoServico) {
  atalhoNovoServico.addEventListener("click", function () {
    abrirAba("servicos");
    fecharFabMenu();
    setTimeout(function () {
      document.getElementById("nomeServico")?.focus();
    }, 150);
  });
}

if (atalhoNovoAgendamento) {
  atalhoNovoAgendamento.addEventListener("click", function () {
    abrirAba("agenda");
    fecharFabMenu();
    setTimeout(function () {
      document.getElementById("clienteAgendamento")?.focus();
    }, 150);
  });
}

/* ------------------ EVENTOS ------------------ */

if (semanaDashboard) {
  semanaDashboard.addEventListener("change", function () {
    atualizarDashboard();
  });
}

if (dataAgendaVisual) {
  dataAgendaVisual.addEventListener("change", function () {
    renderAgendaVisual();
  });
}

if (btnSalvarNomeStudio) {
  btnSalvarNomeStudio.addEventListener("click", function () {
    const novoNome = nomeStudioInput.value.trim();

    if (novoNome === "") {
      alert("Digite um nome para o estúdio.");
      return;
    }

    nomeStudio = novoNome;
    localStorage.setItem("nomeStudio", nomeStudio);
    aplicarNomeStudio();
  });
}

if (btnSalvarMeta) {
  btnSalvarMeta.addEventListener("click", function () {
    const valor = Number(metaSemanalInput.value);

    if (!valor || valor <= 0) {
      alert("Digite uma meta semanal válida.");
      return;
    }

    metaSemanal = valor;
    localStorage.setItem("metaSemanal", String(metaSemanal));
    atualizarDashboard();
  });
}

if (btnCadastrar) {
  btnCadastrar.addEventListener("click", function () {
    const nome = document.getElementById("nome").value.trim();
    const telefone = document.getElementById("telefone").value.trim();

    if (nome === "" || telefone === "") {
      alert("Preencha nome e telefone da cliente.");
      return;
    }

    clientes.push({
      id: Date.now(),
      nome: nome,
      telefone: telefone
    });

    salvarDados();
    limparCamposCliente();
    init();
  });
}

if (btnCadastrarServico) {
  btnCadastrarServico.addEventListener("click", function () {
    const nomeServico = document.getElementById("nomeServico").value.trim();
    const valorServico = document.getElementById("valorServico").value.trim();
    const custoServico = document.getElementById("custoServico").value.trim();

    if (nomeServico === "" || valorServico === "" || custoServico === "") {
      alert("Preencha nome, valor e custo do serviço.");
      return;
    }

    servicos.push({
      id: Date.now(),
      nome: nomeServico,
      valor: Number(valorServico),
      custo: Number(custoServico)
    });

    salvarDados();
    limparCamposServico();
    init();
  });
}

if (btnSalvarHorario) {
  btnSalvarHorario.addEventListener("click", function () {
    const horaInicio = document.getElementById("horaInicio").value;
    const horaFim = document.getElementById("horaFim").value;
    const intervalo = document.getElementById("intervaloAtendimento").value.trim();

    if (horaInicio === "" || horaFim === "" || intervalo === "") {
      alert("Preencha início, fim e intervalo.");
      return;
    }

    configuracaoHorarios = {
      horaInicio: horaInicio,
      horaFim: horaFim,
      intervalo: Number(intervalo)
    };

    localStorage.setItem("configuracaoHorarios", JSON.stringify(configuracaoHorarios));
    atualizarHorarios();
    mostrarResumoHorarios();
    renderAgendaVisual();
  });
}

if (btnAgendar) {
  btnAgendar.addEventListener("click", function () {
    const clienteIdTexto = selectCliente.value;
    const servicoIdTexto = selectServico.value;
    const data = document.getElementById("data").value;
    const horario = selectHorario.value;
    const valorTexto = document.getElementById("valorAgendamento").value.trim();
    const custoTexto = document.getElementById("custoAgendamento").value.trim();

    if (
      clienteIdTexto === "" ||
      servicoIdTexto === "" ||
      data === "" ||
      horario === "" ||
      valorTexto === "" ||
      custoTexto === ""
    ) {
      alert("Preencha todos os campos do agendamento.");
      return;
    }

    const clienteId = Number(clienteIdTexto);
    const servicoId = Number(servicoIdTexto);
    const valor = Number(valorTexto);
    const custo = Number(custoTexto);

    const cliente = clientes.find(function (item) {
      return item.id === clienteId;
    });

    const servico = servicos.find(function (item) {
      return item.id === servicoId;
    });

    const conflito = agendamentos.some(function (item) {
      return item.data === data && item.horario === horario;
    });

    if (conflito) {
      alert("Já existe um agendamento nesse dia e horário.");
      return;
    }

    agendamentos.push({
      id: Date.now(),
      clienteId: clienteId,
      clienteNome: cliente ? cliente.nome : "",
      servicoId: servicoId,
      servicoNome: servico ? servico.nome : "",
      data: data,
      horario: horario,
      valor: valor,
      custo: custo
    });

    salvarDados();
    limparCamposAgendamento();
    init();
  });
}

if (selectServico) {
  selectServico.addEventListener("change", function () {
    const servicoIdTexto = selectServico.value;

    if (servicoIdTexto === "") {
      document.getElementById("valorAgendamento").value = "";
      document.getElementById("custoAgendamento").value = "";
      return;
    }

    const servicoId = Number(servicoIdTexto);

    const servico = servicos.find(function (item) {
      return item.id === servicoId;
    });

    if (servico) {
      document.getElementById("valorAgendamento").value = servico.valor;
      document.getElementById("custoAgendamento").value = servico.custo;
    } else {
      document.getElementById("valorAgendamento").value = "";
      document.getElementById("custoAgendamento").value = "";
    }
  });
}

/* ------------------ STUDIO ------------------ */

function aplicarNomeStudio() {
  if (nomeStudioTopo) nomeStudioTopo.textContent = nomeStudio;
  if (nomeStudioHero) nomeStudioHero.textContent = nomeStudio;
  document.title = nomeStudio;
}

/* ------------------ DATAS ------------------ */

function definirDataPadraoAgenda() {
  if (dataAgendaVisual && dataAgendaVisual.value === "") {
    dataAgendaVisual.value = dataHojeISO();
  }
}

function definirSemanaPadraoDashboard() {
  if (semanaDashboard && semanaDashboard.value === "") {
    semanaDashboard.value = dataHojeISO();
  }
}

function dataHojeISO() {
  return converterDataParaISO(new Date());
}

function criarDataSomente(dataIso) {
  const partes = dataIso.split("-");
  return new Date(Number(partes[0]), Number(partes[1]) - 1, Number(partes[2]));
}

function criarDataHora(item) {
  const partesData = item.data.split("-");
  const partesHora = item.horario.split(":");

  return new Date(
    Number(partesData[0]),
    Number(partesData[1]) - 1,
    Number(partesData[2]),
    Number(partesHora[0]),
    Number(partesHora[1])
  );
}

function converterDataParaISO(data) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

function formatarData(data) {
  const partes = data.split("-");
  return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function pegarIntervaloSemana(dataBase) {
  const data = criarDataSomente(dataBase);
  const dia = data.getDay();
  const diferenca = dia === 0 ? -6 : 1 - dia;

  const inicio = new Date(data);
  inicio.setDate(inicio.getDate() + diferenca);
  inicio.setHours(0, 0, 0, 0);

  const fim = new Date(inicio);
  fim.setDate(fim.getDate() + 6);

  return {
    inicio: converterDataParaISO(inicio),
    fim: converterDataParaISO(fim)
  };
}

function pegarAgendamentosDaSemana(inicio, fim) {
  const inicioDate = criarDataSomente(inicio);
  const fimDate = criarDataSomente(fim);
  fimDate.setHours(23, 59, 59, 999);

  return agendamentos.filter(function (item) {
    const dataHora = criarDataHora(item);
    return dataHora >= inicioDate && dataHora <= fimDate;
  });
}

/* ------------------ RENDER ------------------ */

function renderClientes() {
  if (!listaClientes) return;
  listaClientes.innerHTML = "";

  if (clientes.length === 0) {
    listaClientes.innerHTML = "<li>Nenhuma cliente cadastrada ainda.</li>";
    return;
  }

  clientes
    .slice()
    .sort(function (a, b) {
      return a.nome.localeCompare(b.nome);
    })
    .forEach(function (cliente) {
      const item = document.createElement("li");
      item.innerHTML = `
        <strong>${cliente.nome}</strong><br>
        Telefone: ${cliente.telefone}<br>
        <button onclick="excluirCliente(${cliente.id})">Excluir</button>
      `;
      listaClientes.appendChild(item);
    });
}

function renderServicos() {
  if (!listaServicos) return;
  listaServicos.innerHTML = "";

  if (servicos.length === 0) {
    listaServicos.innerHTML = "<li>Nenhum serviço cadastrado ainda.</li>";
    return;
  }

  servicos
    .slice()
    .sort(function (a, b) {
      return a.nome.localeCompare(b.nome);
    })
    .forEach(function (servico) {
      const item = document.createElement("li");
      item.innerHTML = `
        <strong>${servico.nome}</strong><br>
        Valor padrão: ${formatarMoeda(servico.valor)}<br>
        Custo padrão: ${formatarMoeda(servico.custo)}<br>
        <button onclick="excluirServico(${servico.id})">Excluir</button>
      `;
      listaServicos.appendChild(item);
    });
}

function renderAgendamentos() {
  if (!listaAgendamentos) return;
  listaAgendamentos.innerHTML = "";

  if (agendamentos.length === 0) {
    listaAgendamentos.innerHTML = "<li>Nenhum agendamento ainda.</li>";
    return;
  }

  const ordenados = [...agendamentos].sort(function (a, b) {
    return criarDataHora(a) - criarDataHora(b);
  });

  ordenados.forEach(function (agendamento) {
    const item = document.createElement("li");
    item.innerHTML = `
      <strong>${agendamento.clienteNome}</strong><br>
      Serviço: ${agendamento.servicoNome}<br>
      Data: ${formatarData(agendamento.data)}<br>
      Horário: ${agendamento.horario}<br>
      Valor: ${formatarMoeda(agendamento.valor)}<br>
      Custo: ${formatarMoeda(agendamento.custo)}<br>
      Lucro: ${formatarMoeda(agendamento.valor - agendamento.custo)}<br>
      <button onclick="excluirAgendamento(${agendamento.id})">Excluir</button>
    `;
    listaAgendamentos.appendChild(item);
  });
}

function renderProximosAgendamentosSemana(inicio, fim) {
  if (!listaProximosAgendamentos) return;
  listaProximosAgendamentos.innerHTML = "";

  const filtrados = pegarAgendamentosDaSemana(inicio, fim)
    .sort(function (a, b) {
      return criarDataHora(a) - criarDataHora(b);
    })
    .slice(0, 5);

  if (filtrados.length === 0) {
    listaProximosAgendamentos.innerHTML = "<li>Nenhum atendimento nessa semana.</li>";
    return;
  }

  filtrados.forEach(function (agendamento) {
    const item = document.createElement("li");
    item.innerHTML = `
      <strong>${agendamento.clienteNome}</strong><br>
      ${formatarData(agendamento.data)} às ${agendamento.horario}<br>
      ${agendamento.servicoNome}
    `;
    listaProximosAgendamentos.appendChild(item);
  });
}

/* ------------------ SELECTS ------------------ */

function atualizarSelectClientes() {
  if (!selectCliente) return;

  selectCliente.innerHTML = '<option value="">Selecione a cliente</option>';

  clientes
    .slice()
    .sort(function (a, b) {
      return a.nome.localeCompare(b.nome);
    })
    .forEach(function (cliente) {
      const option = document.createElement("option");
      option.value = String(cliente.id);
      option.textContent = cliente.nome;
      selectCliente.appendChild(option);
    });
}

function atualizarSelectServicos() {
  if (!selectServico) return;

  selectServico.innerHTML = '<option value="">Selecione o serviço</option>';

  servicos
    .slice()
    .sort(function (a, b) {
      return a.nome.localeCompare(b.nome);
    })
    .forEach(function (servico) {
      const option = document.createElement("option");
      option.value = String(servico.id);
      option.textContent = servico.nome;
      selectServico.appendChild(option);
    });
}

function atualizarHorarios() {
  if (!selectHorario) return;

  selectHorario.innerHTML = '<option value="">Selecione o horário</option>';

  if (
    configuracaoHorarios.horaInicio === "" ||
    configuracaoHorarios.horaFim === "" ||
    configuracaoHorarios.intervalo === ""
  ) {
    return;
  }

  const horarios = gerarHorarios(
    configuracaoHorarios.horaInicio,
    configuracaoHorarios.horaFim,
    configuracaoHorarios.intervalo
  );

  horarios.forEach(function (horario) {
    const option = document.createElement("option");
    option.value = horario;
    option.textContent = horario;
    selectHorario.appendChild(option);
  });
}

function gerarHorarios(horaInicio, horaFim, intervalo) {
  const horarios = [];
  const partesInicio = horaInicio.split(":").map(Number);
  const partesFim = horaFim.split(":").map(Number);

  let totalInicial = partesInicio[0] * 60 + partesInicio[1];
  const totalFinal = partesFim[0] * 60 + partesFim[1];

  while (totalInicial <= totalFinal) {
    const horas = String(Math.floor(totalInicial / 60)).padStart(2, "0");
    const minutos = String(totalInicial % 60).padStart(2, "0");
    horarios.push(`${horas}:${minutos}`);
    totalInicial += Number(intervalo);
  }

  return horarios;
}

/* ------------------ AGENDA VISUAL ------------------ */

function renderAgendaVisual() {
  if (!agendaVisual) return;
  agendaVisual.innerHTML = "";

  if (
    configuracaoHorarios.horaInicio === "" ||
    configuracaoHorarios.horaFim === "" ||
    configuracaoHorarios.intervalo === ""
  ) {
    agendaVisual.innerHTML = "<div class='slot-card'><div class='slot-info'><div class='slot-status'>Configure os horários de atendimento para abrir a agenda visual.</div></div></div>";
    return;
  }

  const dataSelecionada = dataAgendaVisual.value || dataHojeISO();
  const horarios = gerarHorarios(
    configuracaoHorarios.horaInicio,
    configuracaoHorarios.horaFim,
    configuracaoHorarios.intervalo
  );

  horarios.forEach(function (horario) {
    const agendamento = agendamentos.find(function (item) {
      return item.data === dataSelecionada && item.horario === horario;
    });

    const card = document.createElement("div");

    if (agendamento) {
      card.className = "slot-card slot-ocupado";
      card.innerHTML = `
        <div class="slot-info">
          <div class="slot-hora">${horario}</div>
          <div class="slot-status">
            <span class="slot-badge badge-ocupado">Ocupado</span><br><br>
            <strong>${agendamento.clienteNome}</strong><br>
            ${agendamento.servicoNome}<br>
            Valor: ${formatarMoeda(agendamento.valor)}
          </div>
        </div>
        <button class="slot-btn" onclick="excluirAgendamento(${agendamento.id})">Excluir</button>
      `;
    } else {
      card.className = "slot-card slot-livre";
      card.innerHTML = `
        <div class="slot-info">
          <div class="slot-hora">${horario}</div>
          <div class="slot-status">
            <span class="slot-badge badge-livre">Livre</span><br><br>
            Horário disponível para agendamento
          </div>
        </div>
        <button class="slot-btn secundario" onclick="usarHorario('${dataSelecionada}', '${horario}')">Usar este horário</button>
      `;
    }

    agendaVisual.appendChild(card);
  });
}

function usarHorario(data, horario) {
  document.getElementById("data").value = data;
  selectHorario.value = horario;

  abrirAba("agenda");

  window.scrollTo({
    top: document.getElementById("data").offsetTop - 120,
    behavior: "smooth"
  });
}

/* ------------------ DASHBOARD ------------------ */

function atualizarDashboard() {
  if (!semanaDashboard) return;

  const semanaInfo = pegarIntervaloSemana(semanaDashboard.value || dataHojeISO());
  const semanaAtual = pegarAgendamentosDaSemana(semanaInfo.inicio, semanaInfo.fim);

  totalClientesEl.textContent = clientes.length;
  agendamentosSemanaEl.textContent = semanaAtual.length;

  let totalFaturamento = 0;
  let totalCustos = 0;

  semanaAtual.forEach(function (agendamento) {
    totalFaturamento += Number(agendamento.valor || 0);
    totalCustos += Number(agendamento.custo || 0);
  });

  const lucro = totalFaturamento - totalCustos;

  faturamentoSemanalEl.textContent = formatarMoeda(totalFaturamento);
  lucroSemanalEl.textContent = formatarMoeda(lucro);

  const status = calcularStatusAgenda(semanaAtual.length);
  statusAgendaEl.textContent = status;
  heroStatusChip.textContent = `Agenda ${status.toLowerCase()}`;

  atualizarGraficoAgenda(semanaAtual.length);
  atualizarGraficoMeta(totalFaturamento);
  renderProximosAgendamentosSemana(semanaInfo.inicio, semanaInfo.fim);

  metaSemanalResumo.textContent = formatarMoeda(metaSemanal || 0);
  const faltante = Math.max((metaSemanal || 0) - totalFaturamento, 0);
  faltanteMeta.textContent = formatarMoeda(faltante);
  ticketMedio.textContent = formatarMoeda(semanaAtual.length ? totalFaturamento / semanaAtual.length : 0);

  financeEntradas.textContent = formatarMoeda(totalFaturamento);
  financeCustos.textContent = formatarMoeda(totalCustos);
  financeLucro.textContent = formatarMoeda(lucro);
  financeQtd.textContent = semanaAtual.length;
  financeSemanaTexto.textContent = `${formatarData(semanaInfo.inicio)} até ${formatarData(semanaInfo.fim)}`;
  financeMeta.textContent = formatarMoeda(metaSemanal || 0);
  financeResultadoMeta.textContent = formatarMoeda(totalFaturamento - (metaSemanal || 0));
}

function atualizarGraficoAgenda(qtdSemana) {
  if (!graficoCircularAgenda) return;

  let porcentagem = Math.round((qtdSemana / 10) * 100);
  if (porcentagem > 100) porcentagem = 100;

  const graus = (porcentagem / 100) * 360;
  graficoCircularAgenda.style.background = `conic-gradient(#7f4c86 ${graus}deg, #e8d2e6 ${graus}deg)`;
  porcentagemAgendaEl.textContent = `${porcentagem}%`;

  if (porcentagem >= 80) {
    textoAgendaEl.textContent = "Agenda lotada";
  } else if (porcentagem >= 40) {
    textoAgendaEl.textContent = "Agenda moderada";
  } else {
    textoAgendaEl.textContent = "Agenda leve";
  }
}

function atualizarGraficoMeta(faturamentoSemana) {
  if (!graficoCircularFaturamento) return;

  if (!metaSemanal || metaSemanal <= 0) {
    graficoCircularFaturamento.style.background = "conic-gradient(#b989b5 0deg, #e8d2e6 0deg)";
    porcentagemMetaEl.textContent = "0%";
    textoMetaEl.textContent = "Meta ainda não definida";
    return;
  }

  let porcentagem = Math.round((faturamentoSemana / metaSemanal) * 100);
  if (porcentagem > 100) porcentagem = 100;

  const graus = (porcentagem / 100) * 360;
  graficoCircularFaturamento.style.background = `conic-gradient(#b989b5 ${graus}deg, #e8d2e6 ${graus}deg)`;
  porcentagemMetaEl.textContent = `${porcentagem}%`;

  if (porcentagem >= 100) {
    textoMetaEl.textContent = "Meta batida";
  } else {
    textoMetaEl.textContent = `${formatarMoeda(faturamentoSemana)} de ${formatarMoeda(metaSemanal)}`;
  }
}

/* ------------------ OUTROS ------------------ */

function mostrarResumoHorarios() {
  if (!resumoHorarios) return;

  if (
    configuracaoHorarios.horaInicio === "" ||
    configuracaoHorarios.horaFim === "" ||
    configuracaoHorarios.intervalo === ""
  ) {
    resumoHorarios.textContent = "Nenhum horário configurado ainda.";
    return;
  }

  resumoHorarios.textContent =
    `Atendimento das ${configuracaoHorarios.horaInicio} às ${configuracaoHorarios.horaFim}, com intervalo de ${configuracaoHorarios.intervalo} minutos.`;
}

function preencherConfiguracaoHorarios() {
  document.getElementById("horaInicio").value = configuracaoHorarios.horaInicio || "";
  document.getElementById("horaFim").value = configuracaoHorarios.horaFim || "";
  document.getElementById("intervaloAtendimento").value = configuracaoHorarios.intervalo || "";
}

function salvarDados() {
  localStorage.setItem("clientes", JSON.stringify(clientes));
  localStorage.setItem("servicos", JSON.stringify(servicos));
  localStorage.setItem("agendamentos", JSON.stringify(agendamentos));
}

function limparCamposCliente() {
  document.getElementById("nome").value = "";
  document.getElementById("telefone").value = "";
}

function limparCamposServico() {
  document.getElementById("nomeServico").value = "";
  document.getElementById("valorServico").value = "";
  document.getElementById("custoServico").value = "";
}

function limparCamposAgendamento() {
  selectCliente.value = "";
  selectServico.value = "";
  document.getElementById("data").value = "";
  selectHorario.value = "";
  document.getElementById("valorAgendamento").value = "";
  document.getElementById("custoAgendamento").value = "";
}

function formatarMoeda(valor) {
  return Number(valor).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function calcularStatusAgenda(qtd) {
  if (qtd >= 8) return "Lotada";
  if (qtd >= 4) return "Moderada";
  return "Leve";
}

function excluirCliente(id) {
  clientes = clientes.filter(function (cliente) {
    return cliente.id !== id;
  });

  agendamentos = agendamentos.filter(function (agendamento) {
    return agendamento.clienteId !== id;
  });

  salvarDados();
  init();
}

function excluirServico(id) {
  servicos = servicos.filter(function (servico) {
    return servico.id !== id;
  });

  agendamentos = agendamentos.filter(function (agendamento) {
    return agendamento.servicoId !== id;
  });

  salvarDados();
  init();
}

function excluirAgendamento(id) {
  agendamentos = agendamentos.filter(function (agendamento) {
    return agendamento.id !== id;
  });

  salvarDados();
  init();
}

window.excluirCliente = excluirCliente;
window.excluirServico = excluirServico;
window.excluirAgendamento = excluirAgendamento;
window.usarHorario = usarHorario;