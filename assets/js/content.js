const WA = "https://wa.me/5511912418550";
const MSG_DIGITAL = "?text=Ol%C3%A1%2C%20PIVA%21%20Quero%20conversar%20sobre%20a%20presen%C3%A7a%20digital%20do%20meu%20neg%C3%B3cio.";
const MSG_PERF = "?text=Ol%C3%A1%2C%20PIVA%21%20Quero%20informa%C3%A7%C3%B5es%20sobre%20os%20servi%C3%A7os%20de%20Computer%20Performance.";

window.PIVA_CONTENT = {
  links: {
    whatsapp: WA + MSG_DIGITAL,
    whatsappPerf: WA + MSG_PERF,
    whatsappPlain: WA,
    email: "mailto:contato@pivasolutions.com.br",
    emailAddress: "contato@pivasolutions.com.br",
    instagram: "https://instagram.com/pivasolutionss"
  },

  hero: {
    eyebrow: "Soluções digitais para pequenos negócios",
    title: "Seu negócio já funciona.",
    titleAccent: "Sua presença digital também deveria.",
    lead: "Criamos sites e landing pages sob medida para o seu negócio — e sistemas e automações quando a sua operação precisar.",
    proof: ["Escopo claro antes de começar", "Feito sob medida", "Suporte durante o projeto"]
  },

  strip: ["Site", "Landing page", "Sistemas", "Automações"],

  problem: {
    title: "Seu negócio pode ser excelente.",
    titleAccent: "Mas se o digital não mostra isso, o cliente não sabe.",
    intro: "Muitos negócios dependem apenas de Instagram e WhatsApp, têm um site desatualizado ou ainda nem têm uma presença digital profissional.",
    pains: [
      "Seu negócio não aparece profissionalmente na internet.",
      "O cliente procura informações e não encontra.",
      "Seu site existe, mas está antigo, lento ou confuso.",
      "Você depende apenas de Instagram e WhatsApp.",
      "Sua presença digital não representa a qualidade do que você entrega."
    ],
    close: "Isso não é falta de qualidade no seu negócio.",
    closeAccent: "É falta de uma presença digital à altura dele."
  },

  solutions: {
    label: "Soluções",
    title: "Não encaixamos seu negócio em uma solução genérica.",
    offers: [
      { id: "sites", title: "Sites & Landing Pages", href: "criacao-de-sites/", tag: null, main: true,
        text: "Colocamos seu negócio no digital com uma presença profissional, responsiva e construída para facilitar contato, apresentação e conversão." },
      { id: "sistemas", title: "Sistemas Web", href: "desenvolvimento-de-sistemas/", tag: "Quando precisar",
        text: "Quando seu negócio precisa de mais do que um site, desenvolvemos soluções sob escopo para organizar processos e operações." },
      { id: "automacoes", title: "Automações", href: "automacoes/", tag: "Quando precisar",
        text: "Quando existem tarefas repetitivas ou processos manuais, avaliamos oportunidades de automação e integração entre ferramentas." }
    ],
    close: "Hoje pode ser um site. Amanhã, conforme seu negócio cresce, a PIVA pode evoluir a solução com sistemas e automações sob novo escopo."
  },

  audience: {
    label: "Para quem é",
    title: "Para quem é a",
    titleAccent: "PIVA?",
    items: [
      "Pequenos negócios que já funcionam no mundo físico, mas ainda não estão bem representados no digital.",
      "Profissionais autônomos que precisam apresentar seus serviços de forma profissional.",
      "Empresas com sites antigos, desatualizados ou que já não representam a marca.",
      "Negócios que dependem demais de Instagram e WhatsApp.",
      "Negócios que, conforme crescem, precisam de soluções digitais mais estruturadas."
    ]
  },

  process: {
    label: "Como trabalhamos",
    title: "Da necessidade à entrega — sem atalhos.",
    steps: [
      ["Diagnóstico", "Entendemos a necessidade por trás do pedido antes de propor a solução."],
      ["Escopo", "Definimos o que será desenvolvido, responsabilidades, prazo estimado e investimento antes do início."],
      ["Desenvolvimento", "Construção da solução com acompanhamento e pontos de validação."],
      ["Validação", "A solução é revisada em etapas, não só apresentada pronta no final."],
      ["Entrega", "Solução entregue, validada e acompanhada das orientações necessárias para uso."]
    ],
    note: "Condições de suporte, correções e continuidade são combinadas conforme o escopo de cada projeto."
  },

  perf: {
    label: "Serviço complementar",
    title: "Computer Performance",
    text: "Formatação, otimização e configuração para deixar o computador do seu negócio mais estável, organizado e preparado para o dia a dia.",
    trust: ["Somente softwares e licenças legítimas.", "Backup combinado antes de começar."],
    scope: "Atuação na parte lógica (software). Reparo e manutenção física de hardware não fazem parte do serviço."
  },

  why: {
    label: "Diferenciais",
    title: "Por que a PIVA",
    pillars: [
      ["Comunicação direta", "Menos burocracia entre problema, decisão e execução."],
      ["Solução proporcional ao problema", "A solução é definida a partir da necessidade real do negócio."],
      ["Evolução conforme a necessidade", "A PIVA pode ampliar a solução com novos projetos conforme a operação do cliente cresce."]
    ]
  },

  contact: {
    title: "Vamos conversar sobre o seu projeto.",
    text: "A PIVA fica em São Paulo e atende empresas de todo o Brasil por WhatsApp, e-mail ou telefone. Conte o que você quer resolver e como sua equipe trabalha hoje."
  },

  faq: [
    ["Preciso estar em São Paulo para contratar a PIVA?", "Não. Nosso atendimento é remoto em todo o Brasil. Você envia os materiais, revisa as entregas por etapas e aprova a versão final online. Se a equipe estiver em outro fuso horário, combinamos os horários de contato."],
    ["Preciso fornecer textos e fotos?", "Sim. As informações do seu negócio, como serviços, preços, contatos, fotos e materiais, vêm de você. A gente organiza, melhora a clareza e adapta para o site. Uma rodada de revisão textual está incluída e você aprova o conteúdo antes da publicação."],
    ["Domínio e hospedagem ficam no meu nome?", "Sim. O domínio e a hospedagem ficam no seu nome e são pagos diretamente por você aos fornecedores. A PIVA ajuda na escolha, configuração e publicação."],
    ["Eu recebo o código do meu site?", "Sim. Em sites e landing pages, o código-fonte está incluído por padrão e é entregue conforme as condições do projeto."],
    ["Quem faz alterações depois da entrega?", "A PIVA pode fazer. Você envia o pedido para {email}, a gente avalia e envia um orçamento. Depois da aprovação, a alteração é executada conforme o novo escopo."],
    ["Existe suporte depois da entrega?", "Se algo não funcionar como foi combinado no escopo, a PIVA avalia e corrige conforme as condições aplicáveis ao projeto. Novas alterações e evoluções são tratadas separadamente."],
    ["Eu preciso entender de tecnologia?", "Você não precisa entender de tecnologia. A gente cuida da parte técnica e trabalha com as informações que você conhece melhor: as do seu negócio."]
  ],

  coverage: "São Paulo, SP · Atendimento remoto em todo o Brasil",
  footerServices: "Sites • Landing Pages • Sistemas • Automações • Computer Performance",

  megaMenu: [
    { id: "solucoes", label: "Soluções", columns: [
      { heading: "Presença digital", items: [
        { title: "Criação de sites", text: "Sites institucionais e portfólios.", href: "criacao-de-sites/" },
        { title: "Landing pages", text: "Campanhas, inscrições e vendas.", href: "landing-pages/" },
        { title: "Sites para revendas", text: "Vitrine e estoque de veículos.", href: "sites-para-revendas/" }
      ]},
      { heading: "Operação", items: [
        { title: "Sistemas sob medida", text: "Cadastros, acessos e aprovações.", href: "desenvolvimento-de-sistemas/" },
        { title: "Automação de processos", text: "Tarefas repetitivas e integração de ferramentas.", href: "automacoes/" }
      ]},
      { heading: "Outras soluções", items: [
        { title: "Sites para barbearias", text: "Cortes, equipe e reservas.", href: "sites-para-barbearias/" },
        { title: "Sites para clínicas de estética", text: "Serviços, avaliações e agenda.", href: "sites-para-clinicas-de-estetica/" },
        { title: "Computer Performance", text: "Formatação, otimização e configuração — parte lógica (software).", href: "./#performance" }
      ]}
    ], proposedTexts: true },
    { id: "produtos", label: "Produtos", proposed: true, columns: [
      { heading: "Plataformas PIVA", items: [
        { title: "PIVA Motors", text: "Plataforma para concessionárias e lojas de veículos.", href: "produtos.html#piva-motors", badge: "Em desenvolvimento" },
        { title: "PIVA Agenda", text: "Agendamento online dentro do site do cliente.", href: "piva-agenda/", badge: "Em demonstração" }
      ]},
      { heading: "Catálogo", items: [
        { title: "Catálogo de produtos", text: "Todos os produtos PIVA em um só lugar.", href: "produtos.html#catalogo" }
      ]}
    ]},
    { id: "processo", label: "Como trabalhamos", href: "./#processo" },
    { id: "faq", label: "FAQ", href: "./#faq" }
  ],

  products: {
    page: {
      label: "Produtos",
      title: "Produtos PIVA",
      titleAccent: "Plataformas prontas para crescer com o seu segmento.",
      lead: "Além de projetos sob medida, a PIVA desenvolve plataformas para segmentos específicos.",
      proposed: true
    },
    catalog: [
      {
        id: "piva-motors",
        name: "PIVA Motors",
        segment: "Concessionárias e lojas de veículos",
        status: "Em desenvolvimento",
        summary: "Plataforma para concessionárias e lojas de veículos: site público com estoque pesquisável, administração operacional simples e, como add-on, um dashboard de inteligência comercial.",
        surfaces: [
          { name: "Site público", who: "Para o comprador", text: "Estoque pesquisável para o comprador encontrar o veículo.", included: "Incluído", shot: "pm-site" },
          { name: "Admin", who: "Para a equipe da loja", text: "Administração operacional simples do dia a dia da loja.", included: "Incluído", shot: "pm-admin" },
          { name: "Dashboard", who: "Para dono e gestão", text: "Inteligência comercial para acompanhar o negócio.", included: "Add-on", shot: "pm-dashboard" }
        ],
        principles: ["Cada loja tem seu ambiente isolado na plataforma.", "Segurança não é add-on: todas as lojas recebem a mesma base."],
        showcase: true,
        proposed: true
      },
      {
        id: "piva-agenda",
        url: "piva-agenda/",
        name: "PIVA Agenda",
        segment: "Negócios que atendem com hora marcada",
        status: "Em demonstração",
        summary: "O cliente agenda pelo site e recebe a confirmação por e-mail. A equipe gerencia horários, serviços, expediente e repasses no painel. A prévia usa dados fictícios.",
        proposed: true
      }
    ]
  },

  projects: {
    label: "Projetos",
    title: "Projetos feitos",
    titleAccent: "pela PIVA.",
    lead: "Sites, landing pages e plataformas: clique para visitar cada um.",
    items: [
      { id: "karen", name: "Karen Mathias", kind: "Portfólio", group: "clientes", status: "No ar",
        text: "Portfólio de social media, design e vídeos, com cases em carrossel e vídeos.",
        url: "https://karenmathias.com.br", host: "karenmathias.com.br" },
      { id: "rg", name: "RG Performance", kind: "Landing page", group: "clientes", status: "No ar",
        text: "Página de venda do programa de treino baseado nos métodos que Renan Guedes usa como jogador profissional.",
        url: "https://renanguedes.com.br", host: "renanguedes.com.br" },
      { id: "delicatto", name: "Espaço Delicatto", kind: "Site + agenda", group: "clientes", status: "Em homologação",
        text: "Depilação e cuidados com a pele em Itaquera (SP): serviços, valores e agendamento online.",
        url: "https://delicatto.pivasolutions.com.br", host: "delicatto.pivasolutions.com.br" },
      { id: "fabiano", name: "Fabiano", kind: "Página de evento", group: "clientes", status: "Em homologação",
        text: "Inscrição para um evento ao vivo sobre carreira no futebol, com quiz e painel de inscritos.",
        url: "https://fabiano.pivasolutions.com.br", host: "fabiano.pivasolutions.com.br" },
      { id: "fmil", name: "FMil Sports", kind: "Site institucional", group: "clientes", status: "Em homologação",
        text: "Agência de gerenciamento de carreira de atletas de futebol, com os atletas representados.",
        url: "https://fmil.pivasolutions.com.br", host: "fmil.pivasolutions.com.br" },
      { id: "dominari", phoneSrcset: "assets/projetos/dominari-phone.png 1x, assets/projetos/dominari-phone@2x.png 2x, assets/projetos/dominari-mob.jpg 3x", name: "Dominari Barber Club", kind: "Site + agenda", group: "clientes", status: "Em homologação",
        text: "Barbearia na Penha, em São Paulo. Escolha de serviços e barbeiro, com horários fictícios na demonstração.",
        url: "https://dominari.pivasolutions.com.br", host: "dominari.pivasolutions.com.br" },
      { id: "piva-motors", name: "PIVA Motors", kind: "Produto PIVA", group: "produtos", status: "Demonstração",
        text: "Plataforma para concessionárias e lojas de veículos: estoque pesquisável, administração e dashboard.",
        url: "https://piva-motors.pivasolutions.com.br", host: "piva-motors.pivasolutions.com.br", more: "produtos.html#piva-motors" },
      { id: "agenda", name: "PIVA Agenda", kind: "Produto PIVA", group: "produtos", status: "Demonstração",
        text: "Painel de agendamentos, serviços, equipe e repasses. A prévia mostra horários fictícios.",
        url: "https://agenda.pivasolutions.com.br/", host: "agenda.pivasolutions.com.br", more: "piva-agenda/" }
    ]
  }
};
