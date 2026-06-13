const $ = (selector) => document.querySelector(selector);

const state = {
  user: { name: "Host Auralis", host: true },
  activeTab: "Jogadores",
  activeShopTab: "Loja",
  currentPlayerIndex: 0,
  currencies: { gold: 1250, crystal: 42, key: 3, megaKey: 1, pa: 5 },
  redeemedCodes: [],
  rooms: {
    private: [
      { name: "Auralis Online", code: "AUR-204", desc: "Campanha privada com economia, clas e lore viva." },
      { name: "Cronicas de Novera", code: "NOV-118", desc: "Sala fechada para mesa semanal." }
    ],
    global: [
      { name: "Arena Global", code: "GLB-001", desc: "Competicoes abertas e ranking publico." },
      { name: "Bestiario Vivo", code: "GLB-404", desc: "Eventos de caca e votacoes da comunidade." },
      { name: "Portao dos Clas", code: "GLB-777", desc: "Recrutamento, campanhas e recompensas." }
    ]
  },
  players: [
    createPlayer("Kael Thorn", "Draconato", "Guardiao", 18, 72, { Vida: 145, Energia: 80, Mana: 34, Forca: 27, Defesa: 31, Inteligencia: 12, Resistencia: 18 }),
    createPlayer("Mira Sol", "Elfa", "Arcanista", 16, 58, { Vida: 82, Energia: 66, Mana: 120, Forca: 9, Defesa: 15, Inteligencia: 35, Resistencia: 21 }),
    createPlayer("Rurik Vale", "Anao", "Ferreiro Runico", 14, 44, { Vida: 132, Energia: 74, Mana: 42, Forca: 24, Defesa: 28, Inteligencia: 18, Resistencia: 25 })
  ],
  races: [
    { name: "Draconato", stats: { Vida: 20, Forca: 4, Defesa: 2 }, perk: "Sopro elemental" },
    { name: "Elfa", stats: { Mana: 25, Inteligencia: 4, Resistencia: 2 }, perk: "Afinidade arcana" },
    { name: "Anao", stats: { Vida: 18, Defesa: 4, Resistencia: 3 }, perk: "Forja ancestral" }
  ],
  classes: [
    { name: "Guardiao", stats: { Vida: 15, Defesa: 5 }, skill: "Protecao ativa" },
    { name: "Arcanista", stats: { Mana: 30, Inteligencia: 5 }, skill: "Rajada mistica" },
    { name: "Ladino", stats: { Energia: 20, Forca: 3 }, skill: "Ataque oportunista" }
  ],
  items: [
    { name: "Lamina Solar", type: "Equipamento", rank: "A", rarity: "Epico", cost: 850, currency: "gold", level: 12, stock: 3, shape: "portrait" },
    { name: "Pacto Sombrio", type: "Maldicao", rank: "S", rarity: "Lendario", cost: 30, currency: "crystal", level: 18, stock: 1, shape: "square" },
    { name: "Familiar de Brasa", type: "Pet", rank: "B", rarity: "Raro", cost: 420, currency: "gold", level: 8, stock: 5, shape: "landscape" }
  ],
  orders: [
    { name: "Anel da Mare", type: "Utilizavel", status: "Pendente" },
    { name: "Cajado de Vidro", type: "Magia", status: "Aprovado" },
    { name: "Marca do Eclipse", type: "Maldicao", status: "Reprovado" }
  ],
  recipes: [
    { result: "Armadura Solar", cost: "600 Ouro", ingredients: "Lamina Solar, Essencia de Brasa" },
    { result: "Chave Ressonante", cost: "8 Cristal", ingredients: "Cristal, Nucleo Antigo" }
  ],
  missions: [
    { name: "Ruinas da Lua Oca", status: "Aberta", limit: 5, desc: "Explore o templo soterrado e recupere o cristal lunar.", rewards: "1o: 900 Ouro, 2o: 500 Ouro, 3o: 250 Ouro", joined: [] },
    { name: "Escolta ao Porto Cinzento", status: "Concluida", limit: 4, desc: "Proteja a caravana ate o litoral.", rewards: "Top 10 recebem XP e ouro", joined: ["Mira Sol"] }
  ],
  promoCodes: [
    { code: "LUA-OCA-2026", reward: "25 Cristal", type: "crystal", amount: 25, active: true },
    { code: "BAU-SEMANAL", reward: "1 Chave", type: "key", amount: 1, active: true }
  ],
  eventLog: ["Roleta pronta para uso.", "Votacao ativa: proximo chefe mundial."],
  lore: [
    { title: "A queda de Auralis", cat: "Lore", desc: "Historia central da campanha." },
    { title: "Mapa do Norte", cat: "Mapa", desc: "Rotas, regioes perigosas e pontos de viagem." },
    { title: "Bestiario: Nhaldrin", cat: "Bestiario", desc: "Criatura rara com fraquezas e recompensas." }
  ],
  dailyCollected: false,
  champion: "A definir"
};

const tabs = ["Jogadores", "Loja", "Missoes", "Clas", "Eventos", "Ranking", "Promo", "Daily", "Recompensas", "Lore", "Competicao", "Perfil", "Configuracoes"];
const shopTabs = ["Loja", "Encomendas", "Parcerias", "Craft"];
const stats = ["Vida", "Energia", "Mana", "Forca", "Defesa", "Inteligencia", "Resistencia"];

function createPlayer(name, race, playerClass, level, xp, playerStats) {
  return {
    name,
    race,
    class: playerClass,
    level,
    xp,
    story: "Personagem ativo da campanha.",
    photo: "",
    clan: "Sol Negro",
    inventory: [],
    stats: playerStats
  };
}

function show(viewId) {
  ["loginView", "lobbyView", "roomView"].forEach((id) => $("#" + id).classList.toggle("hidden", id !== viewId));
}

function setUser() {
  state.user.name = $("#displayName").value.trim() || "Jogador";
  state.user.host = $("#hostToggle").checked;
  $("#userName").textContent = state.user.name;
  $("#userRole").textContent = state.user.host ? "Host" : "Jogador";
  $("#userAvatar").textContent = state.user.name.slice(0, 1).toUpperCase();
}

function renderLobbyRooms() {
  renderRoomCards("#privateRooms", state.rooms.private);
  renderRoomCards("#globalRooms", state.rooms.global);
}

function renderRoomCards(target, rooms) {
  const root = $(target);
  const template = $("#roomCardTemplate");
  root.innerHTML = "";
  rooms.forEach((room) => {
    const node = template.content.cloneNode(true);
    node.querySelector("h3").textContent = room.name;
    node.querySelector("p").textContent = `${room.desc} Codigo ${room.code}`;
    node.querySelector("button").addEventListener("click", () => enterRoom(room));
    root.appendChild(node);
  });
}

function enterRoom(room) {
  $("#roomTitle").textContent = room.name;
  $("#roomMeta").textContent = `Codigo ${room.code}`;
  state.activeTab = "Jogadores";
  show("roomView");
  updateCurrencies();
  renderTabs();
  renderActiveTab();
  openCharacterEntry();
}

function renderTabs() {
  const nav = $("#mainTabs");
  nav.innerHTML = "";
  tabs.filter((tab) => state.user.host || tab !== "Configuracoes").forEach((tab) => {
    const button = document.createElement("button");
    button.className = "tab-button";
    button.type = "button";
    button.textContent = tab;
    button.classList.toggle("active", state.activeTab === tab);
    button.addEventListener("click", () => {
      state.activeTab = tab;
      renderTabs();
      renderActiveTab();
    });
    nav.appendChild(button);
  });
}

function renderActiveTab() {
  $("#activeTitle").textContent = state.activeTab;
  $("#activeContext").textContent = state.user.host ? "Painel do Host" : "Sala do Jogador";
  const renderers = {
    Jogadores: renderPlayers,
    Loja: renderShop,
    Missoes: renderMissions,
    Clas: renderClans,
    Eventos: renderEvents,
    Ranking: renderRanking,
    Promo: renderPromo,
    Daily: renderDaily,
    Recompensas: renderRewards,
    Lore: renderLore,
    Competicao: renderCompetition,
    Perfil: renderProfile,
    Configuracoes: renderSettings
  };
  $("#content").innerHTML = renderers[state.activeTab]();
  bindDynamicEvents();
}

function renderPlayers() {
  const rows = state.players.map((player, index) => `
    <tr>
      <td><strong>${player.name}</strong><span class="muted">${player.race} / ${player.class}</span></td>
      <td>Nivel ${player.level}<div class="level-bar"><span style="width:${player.xp}%"></span></div><span class="muted">${player.xp}% XP</span></td>
      ${stats.map((stat) => `<td>${state.user.host ? `<input class="mini-input stat-input" data-player="${index}" data-stat="${stat}" type="number" value="${player.stats[stat]}">` : player.stats[stat]}</td>`).join("")}
      <td>${state.user.host ? `<button class="secondary-button" data-action="edit-player" data-player="${index}" type="button">Editar</button>` : `<button class="secondary-button" data-action="view-player" data-player="${index}" type="button">Ver ficha</button>`}</td>
    </tr>
  `).join("");

  return `
    <section class="content-panel">
      <div class="panel-head">
        <div><h2>Lista de jogadores</h2><p class="muted">O Host pode editar status, nivel, experiencia, raca e classe.</p></div>
        <span class="tag">${state.players.length} jogadores</span>
      </div>
      <div class="cards-grid">
        <div class="stat-card"><span>Maior nivel</span><strong>${Math.max(...state.players.map((p) => p.level))}</strong></div>
        <div class="stat-card"><span>Missoes concluidas</span><strong>47</strong></div>
        <div class="stat-card"><span>Status medio</span><strong>${averageStats()}</strong></div>
      </div>
      <table class="player-table">
        <thead><tr><th>Jogador</th><th>Nivel / XP</th>${stats.map((s) => `<th>${s}</th>`).join("")}<th>Acoes</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </section>
  `;
}

function renderShop() {
  const subtabs = shopTabs.map((tab) => `<button class="subtab ${state.activeShopTab === tab ? "active" : ""}" data-shop-tab="${tab}" type="button">${tab}</button>`).join("");
  const body = { Loja: renderShopItems, Encomendas: renderOrders, Parcerias: renderPartners, Craft: renderCraft }[state.activeShopTab]();
  return `
    <section class="content-panel">
      <div class="panel-head">
        <div><h2>Loja da sala</h2><p class="muted">Itens com custo, raridade, estoque, dependencias e efeitos desbloqueaveis.</p></div>
        ${state.user.host ? '<button class="small-button" data-action="new-item" type="button">Novo item</button>' : ""}
      </div>
      <div class="subtabs">${subtabs}</div>
      ${body}
    </section>
  `;
}

function renderShopItems() {
  return `<div class="cards-grid">${state.items.map((item, index) => `
    <article class="item-card" data-shape="${item.shape}">
      <div class="item-image"></div>
      <h3>${item.name}</h3>
      <p class="muted">${item.type} com efeitos por nivel ou PA. Pode ter dependencia e encantamento.</p>
      <div class="item-meta">
        <span class="tag">Rank ${item.rank}</span><span class="tag">${item.rarity}</span><span class="tag">${formatCost(item)}</span><span class="tag">Nivel ${item.level}</span><span class="tag">Estoque ${item.stock}</span>
      </div>
      <button class="small-button" data-action="buy-item" data-index="${index}" type="button">Comprar</button>
    </article>
  `).join("")}</div>`;
}

function renderOrders() {
  return `
    <div class="split">
      <div class="detail-panel content-panel">
        <h3>Sugestoes dos jogadores</h3>
        <ul class="simple-list">${state.orders.map((order, index) => `
          <li><span>${order.name} - ${order.type}</span><strong class="${order.status === "Aprovado" ? "success" : order.status === "Reprovado" ? "danger" : ""}">${order.status}</strong>${state.user.host ? `<button class="secondary-button" data-action="review-order" data-index="${index}" type="button">Revisar</button>` : ""}</li>
        `).join("")}</ul>
      </div>
      <form class="detail-panel content-panel">
        <h3>Sugerir item</h3>
        <label>Nome<input id="orderName" value="Botas do Salto Curto"></label>
        <label>Tipo<select id="orderType"><option>Item</option><option>Utilizavel</option><option>Pet</option><option>Equipamento</option><option>Magia</option><option>Maldicao</option><option>Encantamento</option></select></label>
        <label class="full">Descricao<textarea id="orderDesc">Permite reposicionamento rapido em combate.</textarea></label>
        <button class="small-button" data-action="send-order" type="button">Enviar encomenda</button>
      </form>
    </div>
  `;
}

function renderPartners() {
  return `<div class="cards-grid">
    ${["Oficina de Rurik", "Oraculo de Mira", "Guarda de Kael"].map((name) => `<article class="item-card"><h3>${name}</h3><p class="muted">Loja de NPC relacionada ao jogador.</p><span class="tag">Parceria ativa</span><button class="small-button" data-action="open-partner" type="button">Abrir loja</button></article>`).join("")}
  </div>`;
}

function renderCraft() {
  return `
    <div class="split">
      <form class="detail-panel content-panel">
        <h3>Receita criada pelo Host</h3>
        <div class="form-grid">
          <label>Resultado<input id="recipeResult" value="Armadura Solar"></label>
          <label>Custo<select id="recipeCurrency"><option>Ouro</option><option>Cristal</option></select></label>
          <label>Valor<input id="recipeValue" type="number" value="600"></label>
          <label>Itens exigidos<input id="recipeItems" value="Lamina Solar, Essencia de Brasa"></label>
        </div>
        <button class="small-button" data-action="save-recipe" type="button">Salvar receita</button>
      </form>
      <div class="detail-panel content-panel"><h3>Receitas ativas</h3><ul class="simple-list">${state.recipes.map((recipe) => `<li><span>${recipe.result}</span><strong>${recipe.cost}</strong></li>`).join("")}</ul></div>
    </div>
  `;
}

function renderMissions() {
  return `
    <div class="split">
      <section class="content-panel">
        <div class="panel-head"><h2>Missoes</h2>${state.user.host ? '<button class="small-button" data-action="new-mission" type="button">Nova missao</button>' : ""}</div>
        ${state.missions.map((mission, index) => `
          <article class="mission-card"><div class="mission-cover"></div><div>
            <span class="tag">${mission.status}</span><h3>${mission.name}</h3><p class="muted">${mission.desc}</p>
            <p>Limite de participantes: <strong>${mission.limit}</strong> | Inscritos: <strong>${mission.joined.length}</strong></p>
            <p class="muted">${mission.rewards}</p>
            <div class="panel-actions"><button data-action="join-mission" data-index="${index}" type="button">Entrar</button><button data-action="show-classification" type="button">Ver classificacao</button>${state.user.host ? `<button data-action="finish-mission" data-index="${index}" type="button">Finalizar</button>` : ""}</div>
          </div></article>
        `).join("")}
      </section>
      <aside class="content-panel"><h2>Classificacao final</h2><ol class="rank-list"><li><span>1. Mira Sol</span><strong>900 Ouro</strong></li><li><span>2. Kael Thorn</span><strong>500 Ouro</strong></li><li><span>3. Rurik Vale</span><strong>250 Ouro</strong></li></ol></aside>
    </div>
  `;
}

function renderClans() {
  return `
    <div class="dashboard-grid">
      <section class="content-panel">
        <div class="panel-head"><h2>Clas</h2><span class="tag">Custo: 750 Ouro</span><button class="small-button" data-action="create-clan" type="button">Criar cla</button></div>
        <div class="cards-grid">${["Sol Negro", "Ordem Vitrea", "Martelo Antigo"].map((clan) => `<article class="item-card"><h3>${clan}</h3><p class="muted">Lider e membros com ranking interno.</p><span class="tag">Campanha exclusiva</span><button class="small-button" data-action="clan-campaign" type="button">Campanha</button></article>`).join("")}</div>
      </section>
      <aside class="content-panel"><h2>Ranking interno</h2><ul class="rank-list"><li><span>Lider</span><strong>Kael Thorn</strong></li><li><span>Membro</span><strong>Mira Sol</strong></li><li><span>Membro</span><strong>Rurik Vale</strong>${state.user.host ? '<button class="secondary-button" data-action="kick-member" type="button">Expulsar</button>' : ""}</li></ul></aside>
    </div>
  `;
}

function renderEvents() {
  return `
    <section class="content-panel">
      <div class="panel-head"><h2>Eventos</h2>${state.user.host ? '<button class="small-button" data-action="create-event" type="button">Criar evento</button>' : ""}</div>
      <div class="cards-grid">
        <article class="item-card"><h3>Roleta</h3><p class="muted">Premios: itens, ouro, cristal ou status.</p><button class="small-button" data-action="spin-wheel" type="button">Girar</button></article>
        <article class="item-card"><h3>Bau</h3><p class="muted">Aberto com Chave.</p><button class="small-button" data-action="open-chest" type="button">Abrir Bau</button></article>
        <article class="item-card"><h3>Mega Bau</h3><p class="muted">Aberto com Mega Chave.</p><button class="small-button" data-action="open-mega" type="button">Abrir Mega</button></article>
        <article class="item-card"><h3>Votacao</h3><p class="muted">Tema: proximo chefe mundial.</p><button class="small-button" data-action="vote" type="button">Votar</button></article>
      </div>
      <div class="activity-box">${state.eventLog.map((log) => `<p>${log}</p>`).join("")}</div>
    </section>
  `;
}

function renderRanking() {
  const rows = [...state.players].sort((a, b) => b.level - a.level).map((player, index) => `<li><span>${index + 1}. ${player.name} - Nivel ${player.level}</span><strong>Status total ${totalStats(player)}</strong></li>`).join("");
  return `<section class="content-panel"><div class="panel-head"><h2>Ranking</h2><span class="tag">Nivel, missoes e status</span></div><ul class="rank-list">${rows}</ul></section>`;
}

function renderPromo() {
  return `
    <section class="content-panel split">
      <div><h2>Codigos promocionais</h2><p class="muted">Resgate codigos criados pelo Host para receber moedas, chaves ou itens.</p><div class="join-row"><input id="promoInput" value="LUA-OCA-2026"><button data-action="redeem" type="button">Resgatar</button></div></div>
      <div><h3>Codigos ativos</h3><ul class="simple-list">${state.promoCodes.map((promo) => `<li><span>${promo.code}</span><strong>${promo.reward}</strong></li>`).join("")}</ul></div>
    </section>
  `;
}

function renderDaily() {
  return `<section class="content-panel"><div class="panel-head"><h2>Daily</h2><span class="tag">${state.dailyCollected ? "Coletado hoje" : "Disponivel"}</span></div><div class="cards-grid"><article class="stat-card"><span>Hoje</span><strong>150 Ouro</strong><button class="small-button" data-action="collect-daily" type="button">${state.dailyCollected ? "Coletado" : "Coletar"}</button></article><article class="stat-card"><span>Amanha</span><strong>5 Cristal</strong></article><article class="stat-card"><span>Dia 7</span><strong>Mega Chave</strong></article></div></section>`;
}

function renderRewards() {
  return `<section class="content-panel"><div class="panel-head"><h2>Cacadas a jogadores</h2>${state.user.host ? '<button class="small-button" data-action="new-bounty" type="button">Nova recompensa</button>' : ""}</div><div class="cards-grid"><article class="item-card"><h3>Alvo: Kael Thorn</h3><p class="muted">Vencedor definido pelo Host.</p><span class="tag">1000 Ouro</span></article><article class="item-card"><h3>Alvo: Mira Sol</h3><p class="muted">Contrato arcano de captura.</p><span class="tag">35 Cristal</span></article><article class="item-card"><h3>Alvo livre</h3><p class="muted">Duelo semanal entre clas.</p><span class="tag">500 Ouro</span></article></div></section>`;
}

function renderLore() {
  const cats = ["Lore", "Mapa", "Cenario", "NPC Info", "Bestiario", "Outros"];
  return `<section class="content-panel"><div class="panel-head"><h2>Biblioteca da campanha</h2>${state.user.host ? '<button class="small-button" data-action="new-lore" type="button">Novo registro</button>' : ""}</div><div class="subtabs">${cats.map((cat) => `<button class="subtab" data-action="filter-lore" type="button">${cat}</button>`).join("")}</div><div class="cards-grid">${state.lore.map((entry) => `<article class="item-card"><div class="lore-cover"></div><h3>${entry.title}</h3><p class="muted">${entry.desc}</p><span class="tag">${entry.cat}</span></article>`).join("")}</div></section>`;
}

function renderCompetition() {
  const phases = ["Grupos", "Oitavas", "Quartas", "Semifinal", "Final", "Campeao"];
  return `<div class="dashboard-grid"><section class="content-panel"><div class="panel-head"><h2>Competicao</h2><span class="tag">Estilo Copa do Mundo</span></div><div class="cards-grid">${phases.map((phase, index) => `<article class="stat-card"><span>${phase}</span><strong>${phase === "Campeao" ? state.champion : index < 3 ? "Em aberto" : "Bloqueado"}</strong>${state.user.host && phase === "Campeao" ? '<button class="small-button" data-action="set-champion" type="button">Definir campeao</button>' : ""}</article>`).join("")}</div></section><aside class="content-panel"><h2>Recompensas</h2><ul class="rank-list"><li><span>1o lugar</span><strong>2000 Ouro</strong></li><li><span>2o lugar</span><strong>800 Ouro</strong></li><li><span>3o lugar</span><strong>20 Cristal</strong></li></ul></aside></div>`;
}

function renderProfile() {
  const player = state.players[state.currentPlayerIndex];
  return `<div class="profile-layout"><aside class="content-panel profile-card"><div class="avatar-large">${player.name.slice(0, 1)}</div><h2>${player.name}</h2><p class="muted">Historia: ${player.story}</p><p><strong>Raca:</strong> ${player.race}</p><p><strong>Classe:</strong> ${player.class}</p><p><strong>Cla:</strong> ${player.clan}</p><p><strong>Recompensa ativa:</strong> 1000 Ouro</p><button class="small-button" data-action="edit-profile" data-player="${state.currentPlayerIndex}" type="button">Editar personagem</button></aside><section class="content-panel"><div class="panel-head"><h2>Ficha completa</h2><span class="tag">Inventario, NPCs e habilidades</span></div><div class="cards-grid"><article class="stat-card"><span>Inventario</span><strong>${player.inventory.length} itens</strong></article><article class="stat-card"><span>Missoes</span><strong>23 feitas</strong></article><article class="stat-card"><span>NPCs</span><strong>4 relacoes</strong></article></div><h3>Arvore de habilidades</h3><div class="skill-tree"><article class="skill-node unlocked"><strong>Postura Solar</strong><p class="muted">Passiva: +3 Defesa. Nivel 5.</p></article><article class="skill-node unlocked"><strong>Golpe Radiante</strong><p class="muted">Ativa: dano extra. Nivel 10.</p></article><article class="skill-node"><strong>Escudo do Dracone</strong><p class="muted">Passiva: +5 Resistencia. Custo 4 PA.</p></article></div></section></div>`;
}

function renderSettings() {
  return `<section class="content-panel"><div class="panel-head"><h2>Configuracoes do Host</h2><span class="tag">Apenas Host</span><button class="small-button" data-action="save-settings" type="button">Salvar</button></div><div class="form-grid"><label>Capa da sala<input id="roomCoverSetting" value="Auralis Cover"></label><label>Musica de fundo<input id="musicSetting" value="tema-auralis.mp3"></label><label>Custo para criar clas<input id="clanCostSetting" type="number" value="750"></label><label>Sistema de cores por nivel<input id="levelColorsSetting" value="1-10 verde, 11-20 azul, 21+ dourado"></label><label>Ranks<input id="rankSetting" value="E, D, C, B, A, S, SS"></label><label>Raridades<input id="raritySetting" value="Comum, Raro, Epico, Lendario, Mitico"></label><label class="full">Webhooks Discord<textarea id="webhookSetting">Missoes, Loja, Status, Clas, Ranking, Eventos e Recompensas configurados por URL.</textarea></label></div><h3>Racas e Classes</h3><div class="cards-grid"><article class="setting-card"><h3>Nova raca</h3><p class="muted">Cria status iniciais, vantagens, desvantagens e arvore racial.</p><button class="small-button" data-action="create-race" type="button">Criar raca</button></article><article class="setting-card"><h3>Nova classe</h3><p class="muted">Cria habilidades ativas/passivas e bonus de atributos.</p><button class="small-button" data-action="create-class" type="button">Criar classe</button></article><article class="setting-card"><h3>Codigos e inspecao</h3><p class="muted">Cria codigos promocionais e inspeciona jogadores.</p><div class="inline-actions"><button class="small-button" data-action="create-code" type="button">Criar codigo</button><button class="secondary-button" data-action="inspect" type="button">Inspecionar</button></div></article></div><div class="activity-box"><p>Racas: ${state.races.map((r) => r.name).join(", ")}</p><p>Classes: ${state.classes.map((c) => c.name).join(", ")}</p></div></section>`;
}

function bindDynamicEvents() {
  document.querySelectorAll("[data-shop-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeShopTab = button.dataset.shopTab;
      renderActiveTab();
    });
  });
  document.querySelectorAll(".stat-input").forEach((input) => {
    input.addEventListener("change", () => {
      const player = state.players[Number(input.dataset.player)];
      player.stats[input.dataset.stat] = Number(input.value);
      notify("Status atualizado pelo Host.");
      if (state.activeTab === "Ranking") renderActiveTab();
    });
  });
}

function updateCurrencies() {
  $("#goldValue").textContent = state.currencies.gold;
  $("#crystalValue").textContent = state.currencies.crystal;
  $("#keyValue").textContent = state.currencies.key;
  $("#megaKeyValue").textContent = state.currencies.megaKey;
  $("#paValue").textContent = state.currencies.pa;
}

function notify(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => toast.classList.add("hidden"), 2600);
}

function openModal(title, body) {
  $("#modalTitle").textContent = title;
  $("#modalBody").innerHTML = body;
  $("#modalRoot").classList.remove("hidden");
}

function closeModal() {
  $("#modalRoot").classList.add("hidden");
  $("#modalBody").innerHTML = "";
}

function openCharacterEntry() {
  const player = state.players[state.currentPlayerIndex];
  openModal("Entrada na sala", `<p class="muted">Escolha raca, classe, foto e historia. Os atributos iniciais serao aplicados ao personagem ativo.</p><div class="form-grid"><label>Nome do personagem<input id="entryName" value="${player.name}"></label><label>Foto do personagem<input id="entryPhoto" value="${player.photo}" placeholder="URL da imagem ou descricao"></label><label>Raca<select id="entryRace">${optionList(state.races, player.race)}</select></label><label>Classe<select id="entryClass">${optionList(state.classes, player.class)}</select></label><label class="full">Historia<textarea id="entryStory">${player.story}</textarea></label></div><div class="inline-actions"><button class="small-button" data-action="save-entry" type="button">Entrar na sala</button><button class="secondary-button" data-action="close-modal" type="button">Agora nao</button></div>`);
}

function openPlayerEditor(index) {
  const player = state.players[index];
  openModal("Editar personagem", `<div class="form-grid"><label>Nome<input id="editName" value="${player.name}"></label><label>Nivel<input id="editLevel" type="number" value="${player.level}"></label><label>XP %<input id="editXp" type="number" min="0" max="100" value="${player.xp}"></label><label>Raca<select id="editRace">${optionList(state.races, player.race)}</select></label><label>Classe<select id="editClass">${optionList(state.classes, player.class)}</select></label><label>Foto<input id="editPhoto" value="${player.photo}"></label><label class="full">Historia<textarea id="editStory">${player.story}</textarea></label>${stats.map((stat) => `<label>${stat}<input data-edit-stat="${stat}" type="number" value="${player.stats[stat]}"></label>`).join("")}</div><div class="inline-actions"><button class="small-button" data-action="save-player" data-player="${index}" type="button">Salvar personagem</button><button class="secondary-button" data-action="close-modal" type="button">Cancelar</button></div>`);
}

function optionList(items, selected) {
  return items.map((item) => `<option ${item.name === selected ? "selected" : ""}>${item.name}</option>`).join("");
}

function formatCost(item) {
  return `${item.cost} ${item.currency === "gold" ? "Ouro" : "Cristal"}`;
}

function totalStats(player) {
  return Object.values(player.stats).reduce((sum, value) => sum + Number(value || 0), 0);
}

function averageStats() {
  return Math.round(state.players.reduce((sum, player) => sum + totalStats(player), 0) / state.players.length);
}

function applyTemplateStats(player, raceName, className) {
  const base = { Vida: 80, Energia: 50, Mana: 30, Forca: 10, Defesa: 10, Inteligencia: 10, Resistencia: 10 };
  const race = state.races.find((item) => item.name === raceName);
  const playerClass = state.classes.find((item) => item.name === className);
  [race, playerClass].forEach((template) => {
    Object.entries(template?.stats || {}).forEach(([stat, value]) => {
      base[stat] = (base[stat] || 0) + Number(value);
    });
  });
  player.stats = base;
}

function reward(type, amount) {
  state.currencies[type] += amount;
  updateCurrencies();
}

function handleAction(action, button) {
  if (!action) return;
  if (action === "close-modal") return closeModal();
  const player = state.players[state.currentPlayerIndex];

  if (action === "save-entry") {
    player.name = $("#entryName").value || player.name;
    player.photo = $("#entryPhoto").value;
    player.race = $("#entryRace").value;
    player.class = $("#entryClass").value;
    player.story = $("#entryStory").value;
    applyTemplateStats(player, player.race, player.class);
    closeModal();
    renderActiveTab();
    return notify("Personagem entrou na sala com atributos iniciais.");
  }

  if (action === "edit-player" || action === "edit-profile") return openPlayerEditor(Number(button.dataset.player || state.currentPlayerIndex));
  if (action === "view-player") {
    state.currentPlayerIndex = Number(button.dataset.player);
    state.activeTab = "Perfil";
    renderTabs();
    renderActiveTab();
    return;
  }
  if (action === "save-player") {
    const edited = state.players[Number(button.dataset.player)];
    edited.name = $("#editName").value;
    edited.level = Number($("#editLevel").value);
    edited.xp = Number($("#editXp").value);
    edited.race = $("#editRace").value;
    edited.class = $("#editClass").value;
    edited.photo = $("#editPhoto").value;
    edited.story = $("#editStory").value;
    document.querySelectorAll("[data-edit-stat]").forEach((input) => edited.stats[input.dataset.editStat] = Number(input.value));
    closeModal();
    renderActiveTab();
    return notify("Personagem salvo pelo Host.");
  }

  if (action === "buy-item") {
    const item = state.items[Number(button.dataset.index)];
    if (item.stock <= 0) return notify("Item sem estoque.");
    if (state.currencies[item.currency] < item.cost) return notify("Moeda insuficiente.");
    state.currencies[item.currency] -= item.cost;
    item.stock -= 1;
    player.inventory.push(item.name);
    updateCurrencies();
    renderActiveTab();
    return notify(`${item.name} comprado e enviado ao inventario.`);
  }

  if (action === "new-item") return openModal("Novo item", `<div class="form-grid"><label>Nome<input id="newItemName" value="Cristal de Brasa"></label><label>Tipo<select id="newItemType"><option>Item</option><option>Utilizavel</option><option>Pet</option><option>Equipamento</option><option>Magia</option><option>Maldicao</option><option>Encantamento</option></select></label><label>Rank<input id="newItemRank" value="B"></label><label>Raridade<input id="newItemRarity" value="Raro"></label><label>Custo<input id="newItemCost" type="number" value="300"></label><label>Moeda<select id="newItemCurrency"><option value="gold">Ouro</option><option value="crystal">Cristal</option></select></label><label>Nivel minimo<input id="newItemLevel" type="number" value="5"></label><label>Estoque<input id="newItemStock" type="number" value="3"></label></div><div class="inline-actions"><button class="small-button" data-action="save-item" type="button">Salvar item</button></div>`);
  if (action === "save-item") {
    state.items.push({ name: $("#newItemName").value, type: $("#newItemType").value, rank: $("#newItemRank").value, rarity: $("#newItemRarity").value, cost: Number($("#newItemCost").value), currency: $("#newItemCurrency").value, level: Number($("#newItemLevel").value), stock: Number($("#newItemStock").value), shape: "square" });
    closeModal();
    renderActiveTab();
    return notify("Item criado na loja.");
  }

  if (action === "send-order") {
    state.orders.unshift({ name: $("#orderName").value, type: $("#orderType").value, status: "Pendente" });
    renderActiveTab();
    return notify("Encomenda enviada ao Host.");
  }
  if (action === "review-order") return openModal("Revisar encomenda", `<p class="muted">Aprovar ou reprovar sugestao do jogador.</p><div class="inline-actions"><button class="small-button" data-action="approve-order" data-index="${button.dataset.index}" type="button">Aprovar</button><button class="secondary-button" data-action="reject-order" data-index="${button.dataset.index}" type="button">Reprovar</button></div>`);
  if (action === "approve-order" || action === "reject-order") {
    state.orders[Number(button.dataset.index)].status = action === "approve-order" ? "Aprovado" : "Reprovado";
    closeModal();
    renderActiveTab();
    return notify("Encomenda revisada.");
  }

  if (action === "save-recipe") {
    state.recipes.unshift({ result: $("#recipeResult").value, cost: `${$("#recipeValue").value} ${$("#recipeCurrency").value}`, ingredients: $("#recipeItems").value });
    renderActiveTab();
    return notify("Receita de craft salva.");
  }
  if (action === "open-partner") return notify("Loja de NPC aberta para compra e parceria.");

  if (action === "new-mission") return openModal("Nova missao", `<div class="form-grid"><label>Nome<input id="missionName" value="Torre das Cinzas"></label><label>Limite<input id="missionLimit" type="number" value="5"></label><label class="full">Descricao<textarea id="missionDesc">Investigue a torre abandonada.</textarea></label></div><button class="small-button" data-action="save-mission" type="button">Salvar missao</button>`);
  if (action === "save-mission") {
    state.missions.unshift({ name: $("#missionName").value, status: "Aberta", limit: Number($("#missionLimit").value), desc: $("#missionDesc").value, rewards: "Host definira recompensas do 1o ao 10o lugar", joined: [] });
    closeModal();
    renderActiveTab();
    return notify("Missao criada.");
  }
  if (action === "join-mission") {
    const mission = state.missions[Number(button.dataset.index)];
    if (!mission.joined.includes(player.name) && mission.joined.length < mission.limit) mission.joined.push(player.name);
    renderActiveTab();
    return notify("Jogador entrou na missao.");
  }
  if (action === "finish-mission") {
    state.missions[Number(button.dataset.index)].status = "Concluida";
    renderActiveTab();
    return notify("Missao finalizada e classificacao salva.");
  }
  if (action === "show-classification") return notify("Classificacao final exibida ao lado.");

  if (action === "create-clan") {
    if (state.currencies.gold < 750) return notify("Ouro insuficiente para criar cla.");
    state.currencies.gold -= 750;
    updateCurrencies();
    return notify("Cla criado. O lider ja pode gerenciar membros.");
  }
  if (action === "kick-member") return notify("Membro expulso pelo lider/Host.");
  if (action === "clan-campaign") return notify("Campanha exclusiva de cla criada.");

  if (action === "create-event") return openModal("Criar evento", `<div class="form-grid"><label>Tipo<select id="eventType"><option>Roleta</option><option>Bau</option><option>Mega Bau</option><option>Votacao</option></select></label><label>Tema<input id="eventTheme" value="Festival Lunar"></label></div><button class="small-button" data-action="save-event" type="button">Salvar evento</button>`);
  if (action === "save-event") {
    state.eventLog.unshift(`${$("#eventType").value}: ${$("#eventTheme").value} criado pelo Host.`);
    closeModal();
    renderActiveTab();
    return notify("Evento criado.");
  }
  if (action === "spin-wheel") {
    const prizes = ["120 Ouro", "8 Cristal", "1 PA", "Lamina Solar", "+2 Vida"];
    const prize = prizes[Math.floor(Math.random() * prizes.length)];
    if (prize.includes("Ouro")) reward("gold", 120);
    if (prize.includes("Cristal")) reward("crystal", 8);
    if (prize.includes("PA")) reward("pa", 1);
    state.eventLog.unshift(`Roleta: ${player.name} ganhou ${prize}.`);
    renderActiveTab();
    return notify(`Roleta: ${prize}`);
  }
  if (action === "open-chest") {
    if (state.currencies.key <= 0) return notify("Voce nao tem Chave.");
    state.currencies.key -= 1;
    reward("gold", 200);
    state.eventLog.unshift("Bau aberto: +200 Ouro.");
    renderActiveTab();
    return notify("Bau aberto: +200 Ouro.");
  }
  if (action === "open-mega") {
    if (state.currencies.megaKey <= 0) return notify("Voce nao tem Mega Chave.");
    state.currencies.megaKey -= 1;
    reward("crystal", 20);
    state.eventLog.unshift("Mega Bau aberto: +20 Cristal.");
    renderActiveTab();
    return notify("Mega Bau aberto: +20 Cristal.");
  }
  if (action === "vote") {
    state.eventLog.unshift(`${player.name} votou em Dragao Lunar.`);
    renderActiveTab();
    return notify("Voto registrado.");
  }

  if (action === "redeem") {
    const code = $("#promoInput").value.trim().toUpperCase();
    const promo = state.promoCodes.find((item) => item.code === code && item.active);
    if (!promo) return notify("Codigo invalido ou inativo.");
    if (state.redeemedCodes.includes(code)) return notify("Codigo ja resgatado.");
    state.redeemedCodes.push(code);
    reward(promo.type, promo.amount);
    return notify(`Codigo resgatado: ${promo.reward}.`);
  }
  if (action === "collect-daily") {
    if (state.dailyCollected) return notify("Daily ja coletada hoje.");
    state.dailyCollected = true;
    reward("gold", 150);
    renderActiveTab();
    return notify("Daily coletada: +150 Ouro.");
  }
  if (action === "new-bounty") return notify("Recompensa de caca criada e aguardando vencedor.");
  if (action === "new-lore") {
    state.lore.unshift({ title: "Novo registro do Host", cat: "Outros", desc: "Conteudo de lore criado para a sala." });
    renderActiveTab();
    return notify("Registro de lore criado.");
  }
  if (action === "filter-lore") return notify(`Categoria ${button.textContent} selecionada.`);
  if (action === "set-champion") {
    state.champion = player.name;
    renderActiveTab();
    return notify("Campeao definido pelo Host.");
  }
  if (action === "save-settings") return notify("Configuracoes da sala salvas.");
  if (action === "create-race") return openModal("Criar raca", `<div class="form-grid"><label>Nome<input id="raceName" value="Celestial"></label><label>Vantagem<input id="racePerk" value="Luz protetora"></label><label>Status inicial<input id="raceStat" value="Mana"></label><label>Bonus<input id="raceBonus" type="number" value="10"></label></div><button class="small-button" data-action="save-race" type="button">Salvar raca</button>`);
  if (action === "save-race") {
    state.races.push({ name: $("#raceName").value, perk: $("#racePerk").value, stats: { [$("#raceStat").value]: Number($("#raceBonus").value) } });
    closeModal();
    renderActiveTab();
    return notify("Raca criada.");
  }
  if (action === "create-class") return openModal("Criar classe", `<div class="form-grid"><label>Nome<input id="className" value="Duelista"></label><label>Habilidade<input id="classSkill" value="Contra-ataque"></label><label>Status bonus<input id="classStat" value="Forca"></label><label>Bonus<input id="classBonus" type="number" value="5"></label></div><button class="small-button" data-action="save-class" type="button">Salvar classe</button>`);
  if (action === "save-class") {
    state.classes.push({ name: $("#className").value, skill: $("#classSkill").value, stats: { [$("#classStat").value]: Number($("#classBonus").value) } });
    closeModal();
    renderActiveTab();
    return notify("Classe criada.");
  }
  if (action === "create-code") return openModal("Criar codigo promocional", `<div class="form-grid"><label>Codigo<input id="newCode" value="NOVO-BONUS"></label><label>Tipo<select id="newCodeType"><option value="gold">Ouro</option><option value="crystal">Cristal</option><option value="key">Chave</option><option value="megaKey">Mega Chave</option><option value="pa">PA</option></select></label><label>Quantidade<input id="newCodeAmount" type="number" value="100"></label></div><button class="small-button" data-action="save-code" type="button">Salvar codigo</button>`);
  if (action === "save-code") {
    const typeLabel = { gold: "Ouro", crystal: "Cristal", key: "Chave", megaKey: "Mega Chave", pa: "PA" }[$("#newCodeType").value];
    state.promoCodes.push({ code: $("#newCode").value.trim().toUpperCase(), type: $("#newCodeType").value, amount: Number($("#newCodeAmount").value), reward: `${$("#newCodeAmount").value} ${typeLabel}`, active: true });
    closeModal();
    renderActiveTab();
    return notify("Codigo promocional criado.");
  }
  if (action === "inspect") return openPlayerEditor(state.currentPlayerIndex);
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button || button.dataset.shopTab || button.id === "createRoomBtn" || button.id === "joinRoomBtn" || button.id === "backToLobby") return;
  handleAction(button.dataset.action, button);
});

$("#loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  setUser();
  renderLobbyRooms();
  show("lobbyView");
});

$("#createRoomBtn").addEventListener("click", () => {
  enterRoom({ name: "Nova Sala do Host", code: "NEW-001", desc: "Sala criada agora." });
});

$("#joinRoomBtn").addEventListener("click", () => {
  const code = $("#roomCode").value.trim() || "AUR-204";
  enterRoom({ name: "Sala por Codigo", code, desc: "Entrada direta por codigo." });
});

$("#backToLobby").addEventListener("click", () => show("lobbyView"));

renderLobbyRooms();
updateCurrencies();
