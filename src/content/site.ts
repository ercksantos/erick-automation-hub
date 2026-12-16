// Todo o texto do site mora aqui. As regras de copy vêm do repo erickai-conteudo
// (marca/03-tom-de-voz, 04-provas e 06-nunca-dizer): sem número que não foi liberado,
// sem promessa de resultado, sem travessão, sem nome de cliente.

import { EMPRESA } from "@/lib/empresa";

export const SITE = {
  marca: "Erick.AI",
  pessoa: "Erick Santos",
  whatsapp: { numero: "555391631843", exibicao: "(53) 99163-1843" },
  email: EMPRESA.email,
  instagram: { url: "https://instagram.com/ericksantos.ai", handle: "@ericksantos.ai" },
  linkedin: "https://linkedin.com/in/erickps-dev/",
  github: "https://github.com/ercksantos",
  // fluxo "Site Erick.AI · Contato" no n8n próprio
  webhookContato: "https://n8n.erickai.com.br/webhook/contato-site",
  // /teste-gratis continua no ar, mas sem link no site enquanto não houver crédito de LLM
  testeGratisVisivel: false,
};

export const waLink = (msg = "Olá, Erick! Vi seu site e quero conversar sobre um projeto.") =>
  `https://wa.me/${SITE.whatsapp.numero}?text=${encodeURIComponent(msg)}`;

export const NAV = [
  { id: "servicos", label: "Serviços" },
  { id: "por-dentro", label: "Por dentro" },
  { id: "projetos", label: "Projetos" },
  { id: "como-trabalho", label: "Como trabalho" },
  { id: "contato", label: "Contato" },
];

/* ---------- as seções como nós do fluxo da página ---------- */
// Cada seção tem um selo com número e nome, e um nó no fio da lateral.
export const SECOES = [
  { id: "servicos", nome: "serviços" },
  { id: "por-dentro", nome: "por dentro" },
  { id: "premio", nome: "prêmio" },
  { id: "frase", nome: "princípio" },
  { id: "projetos", nome: "projetos" },
  { id: "taveli", nome: "em construção" },
  { id: "como-trabalho", nome: "como trabalho" },
  { id: "sobre", nome: "sobre" },
  { id: "contato", nome: "contato" },
];

/* ---------- hero: o fluxo rodando ---------- */
// A pergunta que o título responde, digitada como num chat com a IA
export const HERO_PERGUNTA = "o que você faz pela minha empresa?";

// Nós do canvas: x e y são o centro do nó em fração do canvas (fluxo da esquerda para a direita)
export type NoFluxo = { id: string; nome: string; tipo: string; x: number; y: number; ia?: boolean };
export const HERO_NOS: NoFluxo[] = [
  { id: "whatsapp", nome: "WhatsApp", tipo: "gatilho", x: 0.11, y: 0.47 },
  { id: "agente", nome: "Agente de IA", tipo: "entende o pedido", x: 0.37, y: 0.47, ia: true },
  { id: "agenda", nome: "Agenda", tipo: "horários livres", x: 0.63, y: 0.19 },
  { id: "base", nome: "Informações", tipo: "dados da empresa", x: 0.63, y: 0.47 },
  { id: "equipe", nome: "Equipe", tipo: "pessoa assume", x: 0.63, y: 0.75 },
  { id: "crm", nome: "CRM", tipo: "lead e etapa", x: 0.89, y: 0.47 },
];
export const HERO_FIOS: [string, string][] = [
  ["whatsapp", "agente"],
  ["agente", "agenda"],
  ["agente", "base"],
  ["agente", "equipe"],
  ["agenda", "crm"],
  ["base", "crm"],
  ["equipe", "crm"],
];

// Cada execução: a mensagem que chega, o que o agente usa para responder ("usa" e "passo"),
// a resposta e o que vai pro CRM. "ia" marca a resposta escrita pelo agente (ciano no log).
export const HERO_EXECUCOES = [
  {
    hora: "22:47",
    mensagem: "Vocês atendem sábado?",
    usa: "base",
    passo: "consulta as informações da empresa",
    saida: "Atendemos sim, das 8h às 12h. Quer marcar um horário?",
    ia: true,
    crm: "lead criado em Novo",
  },
  {
    hora: "23:05",
    mensagem: "Tem horário na quinta à tarde?",
    usa: "agenda",
    passo: "consulta a agenda",
    saida: "Tenho às 14h e às 16h. Qual fica melhor?",
    ia: true,
    crm: "lead movido para Agendamento",
  },
  {
    hora: "07:12",
    mensagem: "Preciso de um orçamento para três unidades",
    usa: "equipe",
    passo: "pede uma pessoa da equipe",
    saida: "conversa passada para a equipe, com o resumo",
    ia: false,
    crm: "lead movido para Qualificado",
  },
];

/* ---------- serviços: a corrente ---------- */
export type Servico = {
  id: string;
  verbo: string;
  nome: string;
  faz: string;
  resolve: string;
  naoFaz: string;
};

export const SERVICOS: Servico[] = [
  {
    id: "site",
    verbo: "Capta",
    nome: "Site e landing page",
    faz: "Página rápida que leva a pessoa direto para a conversa no WhatsApp e já registra de onde ela veio.",
    resolve: "Site bonito que não gera conversa e lead que chega sem origem.",
    naoFaz: "Não traz visita sozinho: alguém precisa chegar até ele, por anúncio, Instagram ou indicação.",
  },
  {
    id: "agente",
    verbo: "Atende",
    nome: "Agente de IA no WhatsApp",
    faz: "Responde, tira dúvida, qualifica e agenda no WhatsApp oficial da empresa. Consulta a agenda e as informações da empresa antes de responder.",
    resolve: "Cliente sem resposta fora do horário e equipe repetindo as mesmas respostas o dia inteiro.",
    naoFaz: "Não negocia como um vendedor e não inventa informação: responde só com o que a empresa definiu e chama uma pessoa quando precisa.",
  },
  {
    id: "crm",
    verbo: "Organiza",
    nome: "CRM sob medida",
    faz: "Funil, etapas, histórico e lembrete de follow-up, construídos do zero em cima do jeito que a sua equipe vende.",
    resolve: "Lead perdido entre planilha e conversa de WhatsApp, sem ninguém saber em que etapa cada cliente está.",
    naoFaz: "Não é um sistema pronto cheio de função que a sua equipe nunca vai usar.",
  },
  {
    id: "sistema",
    verbo: "Resolve",
    nome: "Sistema sob medida",
    faz: "Sistema interno para o processo que é só do seu negócio: cobrança, conferência, aprovação, estoque.",
    resolve: "Processo que hoje vive em planilha, e-mail e cobrança manual.",
    naoFaz: "Não é planilha com outro nome: tem regra, histórico e quem pode mexer em quê.",
  },
];

/* ---------- por dentro: demonstração ---------- */
export type Fala = { de: "cliente" | "agente" | "dia" | "sistema"; texto: string; hora?: string };

export const CONVERSA_DEMO: Fala[] = [
  { de: "dia", texto: "Hoje" },
  { de: "cliente", texto: "Boa noite! Vocês fazem limpeza de pele?", hora: "22:47" },
  { de: "agente", texto: "Boa noite! Fazemos sim. A sessão leva cerca de uma hora e começa com uma avaliação da pele.", hora: "22:47" },
  { de: "agente", texto: "Quer que eu veja um horário para você? Tenho sábado de manhã ou terça à tarde.", hora: "22:47" },
  { de: "cliente", texto: "Sábado de manhã!", hora: "22:48" },
  { de: "agente", texto: "Reservado: sábado, 9h. Na sexta eu te mando um lembrete por aqui.", hora: "22:48" },
  { de: "cliente", texto: "Perfeito, obrigada!", hora: "22:49" },
  { de: "sistema", texto: "Lead registrado no CRM: limpeza de pele, sábado de manhã." },
];

export type Rota = { id: string; nome: string; faz: string };
export const ROTAS: Rota[] = [
  { id: "agenda", nome: "Agenda", faz: "marca, remarca e confirma horários" },
  { id: "servicos", nome: "Serviços e valores", faz: "responde com o que a clínica definiu" },
  { id: "financeiro", nome: "Financeiro", faz: "envia recibo, link de pagamento e segunda via" },
  { id: "equipe", nome: "Pessoa da equipe", faz: "assume o que a IA não deve resolver" },
];

export const MENSAGENS_TESTE = [
  { texto: "Tem horário no sábado?", rota: "agenda", porque: "Pediu horário: o agente olha a agenda antes de responder." },
  { texto: "Quanto custa a limpeza de pele?", rota: "servicos", porque: "Pergunta sobre serviço: responde só com a tabela que a clínica cadastrou." },
  { texto: "Preciso remarcar para terça", rota: "agenda", porque: "Remarcação também é agenda: troca o horário sem ocupar a recepção." },
  { texto: "Já paguei, pode mandar o recibo?", rota: "financeiro", porque: "Assunto de pagamento: envia o recibo que já está no sistema." },
  { texto: "Fiquei com a pele vermelha depois da sessão", rota: "equipe", porque: "Assunto sensível: o agente não arrisca e chama alguém da equipe na hora." },
];

// O que roda por trás da conversa, passo a passo. "em" é o índice da fala de CONVERSA_DEMO
// que o passo antecede: o passo roda e só depois a mensagem aparece.
export type Passo = { id: string; icone: string; nome: string; tipo: string; detalhe: string; hora: string; em: number };
export const RASTRO: Passo[] = [
  { id: "gatilho", icone: "whatsapp", nome: "WhatsApp", tipo: "gatilho", detalhe: "mensagem nova de um contato que nunca falou com a clínica", hora: "22:47:02", em: 2 },
  { id: "agente", icone: "agente", nome: "Agente de IA", tipo: "entende", detalhe: "pergunta sobre um serviço: vai consultar a base antes de responder", hora: "22:47:03", em: 2 },
  { id: "base", icone: "base", nome: "Base de conhecimento", tipo: "consulta", detalhe: "limpeza de pele: cerca de 1 hora, começa com avaliação", hora: "22:47:04", em: 2 },
  { id: "agenda", icone: "agenda", nome: "Agenda", tipo: "ferramenta", detalhe: "horários livres: sábado de manhã e terça à tarde", hora: "22:47:06", em: 3 },
  { id: "reserva", icone: "agenda", nome: "Agenda", tipo: "ferramenta", detalhe: "reservado: sábado, 9h", hora: "22:48:12", em: 5 },
  { id: "crm", icone: "crm", nome: "CRM", tipo: "registro", detalhe: "lead criado com origem WhatsApp, etapa Agendado", hora: "22:48:13", em: 7 },
  { id: "lembrete", icone: "lembrete", nome: "Lembrete", tipo: "agendado", detalhe: "mensagem na sexta, véspera do horário", hora: "22:48:13", em: 7 },
];

/* ---------- frase ---------- */
export const FRASE_PERGUNTA = "por que tanto agente de IA responde errado?";
export const FRASE = "A IA não sabe o preço da sua consulta. Alguém precisa contar pra ela.";

export const DIFERENCIAIS = [
  { titulo: "Eu construo", texto: "Não revendo plataforma pronta. Monto o agente, o CRM ou o sistema do zero, em cima do processo da sua empresa." },
  { titulo: "Processo antes da ferramenta", texto: "IA e CRM só funcionam se o atendimento e o funil fazem sentido antes. É por aí que eu começo." },
  { titulo: "Você entende o que comprou", texto: "Mostro o que o sistema faz e o que ele não faz, por dentro. Sem mágica e sem caixa-preta." },
];

/* ---------- projetos ---------- */
export type Projeto = {
  slug: string;
  titulo: string;
  tipo: string;
  status?: string;
  resumo: string;
  itens: string[];
  ferramentas?: string[];
  thumb?: string;
  videos?: { rotulo: string; src: string }[];
  link?: { url: string; rotulo: string };
};

export const PROJETOS: Projeto[] = [
  {
    slug: "concessionaria",
    titulo: "Atendimento de concessionária",
    tipo: "Agente de IA e CRM",
    resumo: "Atende quem chama no WhatsApp a qualquer hora, entende qual carro interessa e agenda a visita ou o test drive.",
    itens: [
      "Responde na hora, inclusive de madrugada",
      "Qualifica o interessado antes de passar ao vendedor",
      "Agenda o test drive",
      "Retoma o contato com quem esfriou",
      "Tudo registrado no CRM, com o carro de interesse",
    ],
    ferramentas: ["n8n", "OpenAI", "WhatsApp API", "PostgreSQL"],
    thumb: "/media/concessionaria.webp",
    videos: [
      { rotulo: "Painel", src: "/media/concessionaria-painel.mp4" },
      { rotulo: "Conversa", src: "/media/concessionaria-conversa.mp4" },
    ],
  },
  {
    slug: "clinica",
    titulo: "Agenda de clínica",
    tipo: "Agente de IA",
    resumo: "Confirma consultas, remarca sem ocupar a recepção e oferece os horários que vagam para quem está esperando.",
    itens: [
      "Confirmação pelo WhatsApp",
      "Remarcação sem atendente",
      "Lembretes antes da consulta",
      "Lista de espera para horário vago",
      "Agenda sincronizada com o Google Agenda",
    ],
    ferramentas: ["n8n", "Google Agenda", "Twilio", "Node.js"],
    thumb: "/media/clinica.webp",
    videos: [{ rotulo: "Demonstração", src: "/media/clinica.mp4" }],
  },
  {
    slug: "contabilidade",
    titulo: "Documentos de contabilidade",
    tipo: "Sistema e WhatsApp",
    resumo: "Lê os documentos que chegam, classifica com IA e avisa cada cliente do escritório sobre o que está pendente.",
    itens: [
      "Leitura automática de notas",
      "Classificação fiscal com IA",
      "Envio de guias pelo WhatsApp",
      "Cobrança de quem está em atraso",
      "Relatório de pendências",
    ],
    ferramentas: ["n8n", "Python", "OCR", "API Gov.br"],
    thumb: "/media/contabilidade.webp",
    videos: [{ rotulo: "Demonstração", src: "/media/contabilidade.mp4" }],
  },
  {
    slug: "central-de-comprovacao",
    titulo: "Central de Comprovação",
    tipo: "Produto próprio",
    status: "Em construção",
    resumo: "Um sistema que avisa pelo WhatsApp quem tem despesa sem comprovante, recolhe a escolha (devolver ou descontar) e guarda um histórico que ninguém consegue apagar.",
    itens: [
      "Cobrança do comprovante pelo WhatsApp",
      "A pessoa escolhe entre devolver ou descontar",
      "Histórico que não pode ser editado",
      "Painel para quem confere as despesas",
    ],
  },
  {
    slug: "conferencia",
    titulo: "Conferência de notas e boletos",
    tipo: "Produto próprio",
    status: "Piloto em uso",
    resumo: "Um programa que cruza a nota fiscal, o título lançado no sistema e o boleto cobrado, e aponta o que não bate.",
    itens: [
      "Cruza nota, título e boleto",
      "Aponta divergência de valor e de vencimento",
      "Feito para quem confere muitas lojas por mês",
    ],
  },
  {
    slug: "conteudo",
    titulo: "Sistema de conteúdo",
    tipo: "Produto próprio",
    status: "No ar",
    resumo: "Os posts do meu Instagram saem de um sistema que eu construí: pauta, texto, arte, aprovação e publicação agendada.",
    itens: [
      "Pauta e roteiro a partir das regras da marca",
      "Arte renderizada em HTML",
      "Nada sai sem a minha aprovação",
      "Publicação agendada pela API oficial",
    ],
    link: { url: SITE.instagram.url, rotulo: `Ver no ${SITE.instagram.handle}` },
  },
];

/* ---------- Taveli: produto próprio em desenvolvimento ---------- */
// Produto do Erick (não é da Yadah). Fontes: a LP em taveli.erickai.com.br e o PLAN.md em
// C:\projetos\parecer-descritivo. Sem números internos (evals, limites, preços) e sem data além
// do beta com as aulas de 2027. Atualizar "etapas" quando a tabela de Status do PLAN.md mudar.
export const TAVELI = {
  nome: "Taveli",
  url: "https://taveli.erickai.com.br",
  demo: "https://taveli.erickai.com.br/demo",
  status: "Em desenvolvimento · beta em 2027",
  titulo: ["Você observa.", "O Taveli lembra."],
  lede:
    "Um assistente para professoras de Educação Infantil. Ela manda um áudio no WhatsApp contando o que a criança fez, o Taveli anota na criança certa, organiza pelos campos de experiência da BNCC e, no fim do semestre, escreve o rascunho do parecer só com o que foi observado.",
  dor: "O difícil não é escrever o parecer. É lembrar, em julho, o que cada criança fez em março.",
  virada:
    "As ferramentas que existem começam pelo fim: um chat que escreve com o que a professora ainda lembra. O Taveli começa no primeiro dia de aula.",
  momentos: [
    { quando: "Durante a aula", texto: "Um áudio de 20 segundos no WhatsApp. O Taveli reconhece a criança e o campo da BNCC e confirma na hora." },
    { quando: "Nos momentos de calma", texto: "O mapa da turma mostra quem ficou sem registro, como convite para observar." },
    { quando: "No fim do semestre", texto: "O rascunho do parecer sai só do que foi registrado, em Word. Frase sem observação por trás vira aviso, não invenção." },
  ],
  privacidade:
    "A IA nunca vê o nome da criança: os nomes viram códigos antes de qualquer IA, e o áudio é apagado assim que vira texto.",
  origem:
    "Nasceu dentro de casa: minha mãe é professora de Educação Infantil em Pelotas, RS, e cada tela foi desenhada ao lado dela.",
  conversa: [
    { de: "prof", audio: "0:18", transcricao: "A Aurora hoje montou o quebra-cabeça sozinha e chamou a Lara pra ajudar.", hora: "10:01" },
    { de: "taveli", texto: "Anotado para Aurora e Lara.\nO eu, o outro e o nós", hora: "10:01" },
    { de: "prof", texto: "quem falta", hora: "10:02" },
    { de: "taveli", texto: "Esta semana a Lara ainda não tem registro em Corpo, gestos e movimentos.", hora: "10:02" },
  ] as { de: "prof" | "taveli"; texto?: string; audio?: string; transcricao?: string; hora: string }[],
  // mapa da turma: 0 = sem registro; 1 a 3 = quanto mais, mais forte
  campos: [
    { sigla: "EO", nome: "O eu, o outro e o nós" },
    { sigla: "CG", nome: "Corpo, gestos e movimentos" },
    { sigla: "TS", nome: "Traços, sons, cores e formas" },
    { sigla: "EF", nome: "Escuta, fala, pensamento e imaginação" },
    { sigla: "ET", nome: "Espaços, tempos, quantidades, relações e transformações" },
  ],
  mapa: [
    { crianca: "Aurora", registros: [3, 2, 2, 3, 1] },
    { crianca: "Davi", registros: [2, 3, 0, 2, 2] },
    { crianca: "Eloá", registros: [3, 1, 2, 2, 0] },
    { crianca: "Lara", registros: [3, 0, 1, 2, 2] },
    { crianca: "Miguel", registros: [1, 2, 3, 1, 2] },
  ],
  etapas: [
    { titulo: "Diário pelo WhatsApp", texto: "Áudio ou texto, transcrito num servidor meu, com cada observação na criança certa.", estado: "ok" },
    { titulo: "Mapa da turma", texto: "Cada criança e cada campo da BNCC numa grade só, para ver onde falta olhar.", estado: "ok" },
    { titulo: "Parecer em Word", texto: "Rascunho em quatro partes, com cada parágrafo ligado às observações que o sustentam.", estado: "ok" },
    { titulo: "Turma compartilhada", texto: "A colega registra pelo próprio WhatsApp e tudo cai na mesma turma.", estado: "ok" },
    { titulo: "Planejamento semanal", texto: "A semana da turma com cara de calendário, no mesmo lugar dos registros.", estado: "ok" },
    { titulo: "Beta com professoras", texto: "Página pública e demonstração no ar; o uso em sala começa com as aulas de 2027.", estado: "run" },
    { titulo: "Lançamento aberto", texto: "Para qualquer professora de Educação Infantil, depois do beta.", estado: "wait" },
  ] as { titulo: string; texto: string; estado: "ok" | "run" | "wait" }[],
};

/* ---------- como trabalho ---------- */
export const PASSOS = [
  {
    titulo: "Diagnóstico",
    texto: "Entendo como a sua empresa atende e vende hoje: quem responde, onde o lead esfria, onde a planilha trava. Só depois falo de ferramenta.",
  },
  {
    titulo: "Protótipo",
    texto: "Você vê uma versão funcionando, com o seu caso e o seu jeito de falar, antes de investir no projeto inteiro.",
  },
  {
    titulo: "Construção",
    texto: "Construo, ligo ao WhatsApp, ao CRM e ao que você já usa, e testo com conversas de verdade antes de abrir para os clientes.",
  },
  {
    titulo: "Acompanhamento",
    texto: "Com tudo no ar, acompanho as conversas, corrijo o que escapou e ajusto conforme o negócio muda.",
  },
];

/* ---------- sobre ---------- */
export const SEGMENTOS = [
  "clínicas",
  "faculdades e escolas",
  "escritórios de advocacia",
  "restaurantes",
  "corretoras de seguro",
  "agronegócio",
];

export const FERRAMENTAS = ["n8n", "WhatsApp API", "Claude", "OpenAI", "PostgreSQL", "Supabase", "React", "TypeScript", "Node.js"];

/* ---------- prêmio ---------- */
// Liberado pelo Erick em 2026-11-04 (erickai-conteudo/marca/04-provas.md). Foi em parceria,
// mas os agentes e as automações são dele: a frase diz exatamente isso. Sem citar o negócio
// inscrito, sem nomes ou fotos do júri e sem o logo do DataCrazy.
export const PREMIO = {
  evento: "Crazy AI Talents",
  organizador: "DataCrazy",
  edicao: "1ª edição, agosto de 2026",
  colocacao: "1º lugar",
  placa: "AI Builder",
  url: "https://aitalent.datacrazy.io/",
  feito: [
    "Quatro agentes no WhatsApp: atendimento, venda, pós-venda e um auditor que relê as conversas todo dia",
    "Base de conhecimento curada e auditável, para o agente não inventar resposta",
    "Cobrança e confirmação do pagamento direto na conversa",
  ],
  media: 2.9,
  criterios: [
    { nome: "Complexidade", peso: 20, nota: 3.0 },
    { nome: "Prompt e base de conhecimento", peso: 15, nota: 2.83 },
    { nome: "Criatividade", peso: 10, nota: 3.0 },
    { nome: "Eficiência de tokens", peso: 10, nota: 2.5 },
  ],
};
