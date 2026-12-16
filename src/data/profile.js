// Conteúdo do portfólio, tirado do currículo de 2026 e dos repositórios públicos do GitHub.

export const profile = {
  name: "Weslley Cosmo Barbosa",
  shortName: "Weslley Barbosa",
  role: "Desenvolvedor Full Stack",
  secondRole: "Professor de Tecnologia e IA",
  location: "Autazes - AM, Brasil",
  email: "weslleycosmobarbosa@gmail.com",
  github: "https://github.com/WeslleyBar",
  githubUser: "WeslleyBar",
  linkedin: "https://www.linkedin.com/in/weslley-cosmo-barbosa-a2aa4915b",
  headlineStack: ["React", "JavaScript", "Python", "C#", "APIs REST", "Git", "Docker"],
  summary: [
    "Sou desenvolvedor full stack e professor de tecnologia, mestre em Educação Básica e licenciado em Computação, com especialização em Desenvolvimento Web Full Stack pela Web Academy (UFAM/ICOMP).",
    "Atuo no desenvolvimento front-end do projeto Reserva+ e trabalho com React, JavaScript, Python, C#, APIs REST, testes, Docker e Git.",
    "Na docência, leciono no SENAC e no CETAM, e já lecionei no IFAM, com turmas de programação, banco de dados, redes, informática e Inteligência Artificial. Busco oportunidades como desenvolvedor ou como docente de tecnologia.",
  ],
  traits: [
    "Comunicação clara e didática",
    "Organização e trabalho em equipe",
    "Resolução de problemas",
    "Educação, tecnologia e gestão",
  ],
  languages: [
    { name: "Português", level: "Nativo" },
    { name: "Inglês", level: "Intermediário" },
    { name: "Espanhol", level: "Básico" },
  ],
};

export const stats = [
  { value: "Full Stack", label: "Especialização pela Web Academy (UFAM/ICOMP)" },
  { value: "Mestre", label: "em Educação Básica" },
  { value: "3", label: "aplicações web publicadas no Vercel" },
];

export const skills = [
  { group: "Front-end", icon: "layout", items: ["HTML5", "CSS3", "JavaScript", "ReactJS", "Next.js", "UX"] },
  { group: "Back-end e linguagens", icon: "server", items: ["Python", "C#", "APIs REST", "Node.js / Express"] },
  { group: "Dados", icon: "database", items: ["Banco de dados", "Análise de dados", "Power BI"] },
  { group: "DevOps e ferramentas", icon: "cloud", items: ["Git", "GitHub", "Docker", "Jenkins", "Nuvem", "Vercel"] },
  { group: "Qualidade e métodos", icon: "check", items: ["Testes de software", "Testes de API", "REST-assured", "Jest", "Metodologias ágeis"] },
  { group: "Inteligência Artificial", icon: "spark", items: ["IA: conceitos e práticas", "IA aplicada à educação"] },
];

export const projects = [
  {
    title: "Reserva+",
    tag: "Front-end · Em produção",
    description:
      "Aplicação web de organização financeira para pessoa física e MEI, com cadastro, login e controle de finanças e parcelas. Atuo na camada front-end: criação de telas e componentes, manutenção da interface e trabalho em equipe com versionamento no GitHub.",
    stack: ["HTML5", "CSS3", "JavaScript", "Componentes web", "Git / GitHub"],
    live: "https://hands-on-t7-05-reserva-plus-neon.vercel.app",
    featured: true,
  },
  {
    title: "WA Loja",
    tag: "Full Stack · Next.js",
    description:
      "Loja virtual feita na Web Academy com Next.js e TypeScript: catálogo de produtos consumido de uma API externa, página de produto, carrinho, favoritos, cadastro e login com formulários validados.",
    stack: ["Next.js", "TypeScript", "React Query", "React Hook Form", "Bootstrap"],
    live: "https://wa-loja.vercel.app",
    repo: "https://github.com/WeslleyBar/wa-loja-react-next-tp2f",
    featured: true,
  },
  {
    title: "WA Loja Testes",
    tag: "Testes · Next.js",
    description:
      "Versão da loja focada em qualidade de software, com testes automatizados de componentes usando Jest e Testing Library.",
    stack: ["Next.js", "TypeScript", "Jest", "Testing Library", "Bootstrap"],
    live: "https://wa-loja-testes.vercel.app",
    repo: "https://github.com/WeslleyBar/wa-loja-tests-tp2",
    featured: true,
  },
  {
    title: "Web Academy - UFAM/ICOMP",
    tag: "Full Stack · 2026",
    description:
      "Formação prática em desenvolvimento web full stack, com atividades hands-on de front-end, back-end, integração por APIs e banco de dados.",
    stack: ["Front-end", "Back-end", "APIs REST", "Banco de dados", "Git"],
    repo: "https://github.com/WeslleyBar/web-academy-ufam",
  },
  {
    title: "Laboratórios de DevOps, testes e IA",
    tag: "Hands-on",
    description:
      "Práticas com containers no Docker e pipelines no Jenkins, testes automatizados de API REST com REST-assured e laboratório de IA aplicada à educação.",
    stack: ["Docker", "Jenkins", "REST-assured", "Testes automatizados", "IA"],
  },
  {
    title: "Toti Diversidade",
    tag: "Front-end",
    description: "Experiência prática no desenvolvimento de interfaces web.",
    stack: ["HTML5", "CSS3", "JavaScript"],
  },
];

export const experience = [
  {
    role: "Docente de Educação Profissional - TI",
    org: "SENAC AR/AM · CEI Senac Chapada · Carreta-escola em Autazes",
    period: "2026 - atual",
    type: "Docência",
    points: [
      "Docente do curso Operar Sistemas Operacionais Cliente, Aplicativos de Escritório e Periféricos (72h, Formação Inicial e Continuada).",
      "Docente do curso Inteligência Artificial: Conceitos e Práticas (24h), com uso prático de ferramentas de IA no trabalho.",
      "Docente do curso Técnicas Avançadas de Word e Excel (40h).",
      "Planejamento das aulas, aulas práticas, diário de classe e acompanhamento dos alunos.",
    ],
  },
  {
    role: "Desenvolvedor Web",
    org: "Prefeitura de Autazes - SEMED",
    type: "Dev",
    points: ["Desenvolvimento web para a Secretaria Municipal de Educação."],
  },
  {
    role: "Professor Formador / Analista de Sistemas",
    org: "Secretaria Municipal de Educação de Autazes - SEMED",
    type: "Dev · Docência",
    points: ["Formação tecnológica de profissionais da educação e análise de sistemas para a área educacional."],
  },
  {
    role: "Professor de Ensino Técnico",
    org: "CETAM - Centro de Educação Tecnológica do Amazonas",
    type: "Docência",
    points: [
      "Lógica de Programação, Fundamentos da Informática, Linguagem de Programação Python e Fundamentos de Banco de Dados.",
      "Também Relações Interpessoais e Ética no Trabalho e Eletricidade e Eletrônica Básica.",
    ],
  },
  {
    role: "Professor Temporário",
    org: "IFAM - Instituto Federal do Amazonas",
    type: "Docência",
    points: ["Docência na disciplina de Redes de Computadores."],
  },
  {
    role: "Professor de Qualificação Profissional",
    org: "CETAM",
    type: "Docência",
    points: ["Qualificação profissional e ensino de informática básica."],
  },
];

export const education = [
  { title: "Mestrado em Educação Básica", org: "Universidade Estácio de Sá", status: "Concluído" },
  { title: "Especialização em Desenvolvimento Web Full Stack (Web Academy)", org: "Universidade Federal do Amazonas - ICOMP", status: "Concluído em 2026" },
  { title: "Licenciatura em Computação", org: "Universidade do Estado do Amazonas - UEA", status: "Concluído" },
  { title: "Especialização Full Stack", org: "Dev Samurai", status: "Concluído" },
  { title: "Pós em Sistemas de Informação", org: "Faculdade Prisma", status: "Concluído" },
  { title: "Pós em Desenvolvimento de Sistemas com C#", org: "Faculdade Prisma", status: "Concluído" },
  { title: "Pós em Desenvolvimento de Aplicações Web", org: "Faculdade Prisma", status: "Concluído" },
  { title: "Pós em Produção e Gestão de Mídias Digitais Educacionais", org: "UEA", status: "Concluído" },
  { title: "Pós em Gestão da Educação Profissional e Tecnológica", org: "UEA", status: "Cursando" },
];

export const certifications = [
  {
    group: "Desenvolvimento",
    items: [
      "Front-end Web com ReactJS 1 e 2 · OCEAN",
      "Linguagem de Programação Python · CETAM",
      "Programação em Python · VIVAE",
      "Git - Repositório de Código · VIVAE",
      "Introdução à UX · OCEAN",
    ],
  },
  {
    group: "DevOps e qualidade",
    items: [
      "DevOps com Docker · OCEAN",
      "DevOps com Jenkins · OCEAN",
      "Computação em Nuvem (extensão) · Prisma",
      "Testes Automáticos e Teste de Software · Udemy",
      "Teste de API REST com REST-assured · Udemy",
    ],
  },
  {
    group: "Dados e gestão",
    items: ["Power BI · Hotmart", "Análise de Dados · VIVAE", "Metodologias Ágeis · VIVAE"],
  },
  {
    group: "IA e educação",
    items: [
      "Laboratório de IA aplicada à educação · OCEAN",
      "Tecnologias para a Mediação da Aprendizagem na Educação Inclusiva · UFPEL",
    ],
  },
];

export const publications = [
  {
    title:
      "O uso do Scratch no aperfeiçoamento em tecnologias para a mediação da aprendizagem no contexto da educação inclusiva",
    venue: "UFPEL",
  },
  {
    title:
      "A educação quilombola e a luta em prol do meio ambiente na comunidade Sagrado Coração de Jesus, Lago de Serpa, Itacoatiara - AM",
    venue: "Brazilian Journal of Development",
  },
];
