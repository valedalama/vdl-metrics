// ===== VdL COMPANY metrics — ONE data file shared by three-ethics.html, tree.html and the Spot Check workbook (build-spotcheck.py). Edit here.
// The nine company metrics adopted by CircleLeadVdL 2026-12-30. The earlier set of 14 is in versions-2026-12-26/.
// level: null = not yet measured; else -100 (excellent) … 0 (on track) … +100 (out of control)
// realm: "ext" = canopy / outer ring (what the world sees) · "int" = roots / inner ring (conditions that produce results)
// roll: how circles' figures combine: "sum" (same unit) · "flow" (what passes between circles) · "rating" (ratings side by side, never averaged)
// parts: what each circle brings; gap:true = nothing measured yet, to be set up
// src: "co" = company set (Dec 30) · "hc" = proposal from the 2017 Holistic Context, not adopted
const ETHICS = [
  { k:"earth",  en:"Earth Care",  pt:"Cuidar da Terra",    color:"#3f6f2a" },
  { k:"people", en:"People Care", pt:"Cuidar das Pessoas", color:"#b5487a" },
  { k:"fair",   en:"Fair Share",  pt:"Partilha Justa",     color:"#c98a1b" },
];
const CIRCLES = [ {k:"casa", en:"Casa & Ama", pt:"Casa & Ama"}, {k:"garden", en:"Market Garden", pt:"Hortas"}, {k:"regen", en:"Regen", pt:"Regen"} ];
const ROLL = {
  sum:   {en:"Sum: same unit in every circle", pt:"Soma: a mesma unidade em todos os círculos"},
  flow:  {en:"Flow: what passes between circles", pt:"Fluxo: o que passa entre círculos"},
  rating:{en:"Rating: circles side by side, never averaged", pt:"Nível: círculos lado a lado, nunca em média"},
};
const IND = (() => { // helpers kept private so they can't clash with a page's own names
const b = (en, pt) => ({en, pt}), gap = (en, pt) => ({en, pt, gap:true});
const C = (code, ethic, realm, roll, name, short, metric, objective, example, parts) => ({
  code, ethic, realm, roll, name, short, metric, objective, example, parts, src:"co", level:null, owner:null,
  circle: CIRCLES.filter(c => parts[c.k]).map(c => c.en).join(" · ") });
const P = (code, ethic, realm, name, short, metric, objective, example) => ({
  code, ethic, realm, roll:null, name, short, metric, objective, example, parts:{}, src:"hc", level:null, owner:null, circle:"VdL?" });
return [
  // --- Earth Care
  C("C1","earth","ext","rating", b("Living Soil","Solo Vivo"), b("living soil","solo vivo"),
    b("Ground cover (%) and soil organic matter (%)","Cobertura do solo (%) e matéria orgânica do solo (%)"),
    b("Build living soil across the farm.","Construir solo vivo em toda a quinta."), -30, {
    garden: gap("Bed soil tests","Análises de solo dos canteiros"),
    regen: b("Organic matter, earthworms and ground cover, by land-use type","Matéria orgânica, minhocas e cobertura do solo, por tipo de uso") }),
  C("C2","earth","ext","flow", b("Closed Loop","Ciclo Fechado"), b("closed loop","ciclo fechado"),
    b("Organic waste in (kg), compost back to our own land (m³)","Resíduos orgânicos que entram (kg), composto que volta à nossa terra (m³)"),
    b("Close the nutrient loop, from plate to soil.","Fechar o ciclo de nutrientes, do prato para a terra."), -50, {
    casa: b("Kg of organic waste composted on the Quinta","Kg de resíduos orgânicos compostados na Quinta"),
    garden: gap("Compost received (m³)","Composto recebido (m³)"),
    regen: b("BRC output delivered (m³); inputs by source","Produção do BRC entregue (m³); consumos por origem") }),
  C("C3","earth","ext","sum", b("Water","Água"), b("water","água"),
    b("Water used (m³), by circle","Água usada (m³), por círculo"),
    b("Optimise the use of water in the ecosystem.","Otimizar o uso da água no ecossistema."), 40, {
    casa: b("Total m³ (from litres per guest and per cover)","Total em m³ (a partir de litros por hóspede e por coberto)"),
    garden: gap("Irrigation (m³)","Rega (m³)"),
    regen: b("Irrigation and BRC process water (m³), kept separate","Rega e água de processo do BRC (m³), em separado") }),
  P("EI1","earth","int", b("Regenerative Investments","Investimentos Regenerativos"), b("regen. investments","invest. regenerativos"),
    b("Count / € of projects in on-farm energy, soil & water","Nº / € de projetos em energia, solo e água"), b("Build the farm's capacity to regenerate.","Construir a capacidade regenerativa da quinta."), 30),
  // --- People Care
  C("C5","people","ext","rating", b("The People We Serve","As Pessoas que Servimos"), b("people we serve","quem servimos"),
    b("Guest satisfaction (NPS), Pick Up customers, requests fulfilled","Satisfação dos hóspedes (NPS), clientes Pick Up, pedidos satisfeitos"),
    b("Those we serve feel the regenerative rhythm and come back.","Quem servimos sente o ritmo regenerativo e volta."), -80, {
    casa: b("Net Promoter Score (NPS) and qualitative feedback","Net Promoter Score (NPS) e feedback qualitativo"),
    garden: b("WhatsApp customers (149 at end of 2026; target 200)","Clientes WhatsApp (149 no fim de 2026; meta 200)"),
    regen: b("Fulfilment rate of requests (%)","Taxa de satisfação de pedidos (%)") }),
  C("C6","people","ext","rating", b("Community & Learning","Comunidade e Aprendizagem"), b("community","comunidade"),
    b("Events open to the community; people trained","Eventos abertos à comunidade; pessoas formadas"),
    b("Share knowledge and foster connection to the land.","Partilhar conhecimento e promover a ligação à terra."), 30, {
    casa: b("Workshops or events open to the community (no.)","Workshops ou eventos abertos à comunidade (n.º)"),
    garden: gap("Visits, volunteers or training","Visitas, voluntários ou formação"),
    regen: b("Training completed (hours or sessions)","Formação concluída (horas ou sessões)") }),
  P("PX3","people","ext", b("Shared Knowledge Base","Base de Conhecimento Partilhada"), b("shared knowledge","conhecimento partilhado"),
    b("Growth of publicly shared lessons learned","Crescimento das lições partilhadas publicamente"), b("Share lessons learned freely.","Partilhar livremente as lições aprendidas."), 50),
  C("C4","people","int","rating", b("Team","Equipa"), b("team","equipa"),
    b("Well-being, turnover, planned vs actual hours, incidents","Bem-estar, rotatividade, horas planeadas vs reais, incidentes"),
    b("Cultivate an environment of growth and safety.","Cultivar um ambiente de crescimento e segurança."), -40, {
    casa: b("Satisfaction index (1–5) and staff turnover","Índice de satisfação (1–5) e rotatividade"),
    garden: gap("A team figure, to be chosen","Um indicador da equipa, a escolher"),
    regen: b("Actual vs planned hours; critical tasks; incidents and near misses","Horas reais vs planeadas; tarefas críticas; incidentes e quase-acidentes") }),
  // --- Fair Share
  C("C8","fair","ext","flow", b("Our Land to Our Table","Da Nossa Terra à Nossa Mesa"), b("land to table","da terra à mesa"),
    b("Own produce supplied to Ama: €, % of Ama's ingredients, kg delivered ÷ kg ordered","Produtos próprios fornecidos ao Ama: €, % dos ingredientes do Ama, kg entregues ÷ kg pedidos"),
    b("Feed Ama from our own land. Valued at what Ama would pay an outside supplier.","Abastecer o Ama a partir da nossa terra. Valorizado ao preço que o Ama pagaria a um fornecedor externo."), -30, {
    casa: b("% of ingredients from our own land; kg ordered and received","% de ingredientes da nossa terra; kg pedidos e recebidos"),
    garden: b("Supply to Ama (€2,000 in 2026; target to be recalculated)","Fornecimento ao Ama (2.000 € em 2026; meta a recalcular)"),
    regen: b("Vineyard output delivered to Casa & Ama (kg)","Produção da vinha entregue à Casa & Ama (kg)") }),
  C("C7","fair","int","sum", b("Operating Result","Resultado Operacional"), b("operating result","resultado operacional"),
    b("Outside receipts − all costs (€). Internal supply cancels out.","Recebimentos externos − todos os custos (€). O fornecimento interno anula-se."),
    b("Secure the project's financial autonomy, to reinvest.","Garantir a autonomia financeira do projeto, para reinvestir."), 50, {
    casa: b("Revenue and all costs, wages included (€)","Receita e todos os custos, salários incluídos (€)"),
    garden: b("Outside receipts − costs; supply to Ama on its own line (€)","Recebimentos externos − gastos; fornecimento ao Ama em linha própria (€)"),
    regen: b("Direct cost against budget (€): a cost centre","Custo direto face ao orçamento (€): centro de custo") }),
  C("C9","fair","int","rating", b("Resilience","Resiliência"), b("resilience","resiliência"),
    b("Trading days lost; open risk events","Dias de venda perdidos; eventos de risco em aberto"),
    b("Keep operating through shocks, and recover quickly.","Continuar a operar perante choques e recuperar depressa."), 10, {
    casa: gap("Days closed","Dias encerrados"),
    garden: b("Markets not held (18 in 2026)","Mercados não realizados (18 em 2026)"),
    regen: b("Risk event log: flood, drought, pests, equipment…","Registo de eventos de risco: cheias, seca, pragas, equipamento…") }),
];
})();
// Where the 26 December metrics went (old code → company metric, or kept in the circle)
const MOVED = [
  ["EX1","Proveniência Local","Local Sourcing","C8"],["EX2","Gestão de Resíduos","Waste Management","C2"],["EX3","Consumo de Água","Water Consumption","C3"],
  ["EX4","Energia Limpa","Clean Energy","circle:CasaOps"],["EX5","Profundidade e Cobertura do Solo","Topsoil Depth & Coverage","C1"],["EX6","Área sob Gestão Holística","Land under Holistic Management","yearly:C1"],
  ["EI1","Investimentos Regenerativos","Regenerative Investments","proposal"],["PX1","Impacto na Comunidade","Community Impact","C6"],["PX2","Experiência Slow Living","Slow Living Experience","C5"],
  ["PX3","Base de Conhecimento Partilhada","Shared Knowledge Base","proposal"],["PI1","Bem-estar da Equipa","Team Well-being","C4"],["PI2","Aprendizagem e Mentoria","Learning & Mentoring","C6"],
  ["FX1","Ocupação e Ticket Médio","Occupancy and Average Ticket","circle:CasaOps"],["FX2","Circularidade Económica","Economic Circularity","C8"],["FI1","Receita Total","Total Revenue","C7"],
  ["FI2","Margem de Contribuição","Contribution Margin","circle:CasaOps"],["FI3","Gratificações Coletivas","Collective Gratuities","circle:CasaOps"],["FI4","Lucro Operacional","Operating Profit","C7"],
];
// ===== end of data
if (typeof module !== "undefined") module.exports = { ETHICS, CIRCLES, ROLL, IND, MOVED };

// site copy only: example colours = the invented March ratings in sample.py
for (const i of IND) if (i.code in {"C1": null, "C2": -20, "C3": 45, "C4": 30, "C5": -30, "C6": -10, "C7": 20, "C8": -5, "C9": 10}) i.example = {"C1": null, "C2": -20, "C3": 45, "C4": 30, "C5": -30, "C6": -10, "C7": 20, "C8": -5, "C9": 10}[i.code];
