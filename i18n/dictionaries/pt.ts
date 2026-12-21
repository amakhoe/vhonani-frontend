import type { Dictionary } from "./en";

const pt: Dictionary = {
  meta: {
    title: "Vhonani Tech, Lda",
    description:
      "A Vhonani Tech, Lda desenvolve websites, aplicações móveis, soluções cloud e consultoria em TI para empresas em crescimento.",
  },
  logo: { homeLabel: "Página inicial da Vhonani Tech" },
  nav: {
    mainLabel: "Principal",
    home: "Início",
    projects: "Projetos",
    studio: "Estúdio",
    reachUs: "Contacte-nos",
    talk: "Vamos Conversar",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    language: "Idioma",
  },
  hero: {
    badge: "Marca e Narrativa Visual",
    titleLines: ["Damos forma a", "narrativas visuais,", "um pixel de cada vez."],
    subtitle: "Transformamos visão em realidade com dedicação, movimento e uma busca incessante pela beleza.",
    cta: "fale connosco",
  },
  about: {
    text: "A Vhonani Tech é uma empresa de tecnologia que ajuda negócios a crescer com *software* *inteligente,* *infraestrutura* *cloud* *fiável* e *automação* *prática.* Unimos o conhecimento do mercado local à experiência técnica para transformar desafios complexos em soluções simples e escaláveis — para que os nossos clientes se possam concentrar no que fazem de melhor.",
    more: "Saiba mais sobre a Vhonani Tech",
  },
  services: {
    eyebrow: "Os nossos serviços",
    title: "Tecnologia para *fazer o seu negócio avançar*",
    itemLabel: "Serviço",
    items: [
      {
        title: "Automação Empresarial",
        description: "Simplificamos processos e automatizamos tarefas para que a sua equipa se concentre no que faz o negócio avançar.",
        tags: ["Processos", "Eficiência"],
      },
      {
        title: "Desenvolvimento de Software",
        description: "Criamos aplicações à medida dos seus desafios, da ideia à implementação e evolução do produto.",
        tags: ["Aplicações", "Soluções à medida"],
      },
      {
        title: "Integração de Sistemas",
        description: "Conectamos ferramentas, dados e plataformas para que a informação circule e os seus sistemas trabalhem em conjunto.",
        tags: ["APIs", "Dados conectados"],
      },
      {
        title: "Produtos SaaS",
        description: "Desenvolvemos produtos na nuvem que acompanham o crescimento do seu negócio e simplificam o dia a dia.",
        tags: ["Nuvem", "Escalabilidade"],
      },
      {
        title: "Consultoria em Inteligência Artificial",
        description: "Identificamos oportunidades e definimos como aplicar inteligência artificial aos desafios reais da sua empresa.",
        tags: ["Estratégia", "Adoção de IA"],
      },
      {
        title: "Desenvolvimento de Agentes de IA",
        description: "Criamos agentes que usam as suas ferramentas e dados para executar tarefas, com supervisão nos pontos importantes.",
        tags: ["Agentes inteligentes", "Automação"],
      },
    ],
  },
  projects: {
    title: "Os nossos projetos",
    subtitle: "Produtos que concebemos e desenvolvemos para resolver problemas reais de empresas e instituições.",
    items: [
      {
        name: "Cresentia",
        category: "Plataforma digital",
        description: "Uma plataforma digital que ajuda empresas a organizar o seu trabalho e a crescer com confiança.",
        alt: "Capa do projeto Cresentia",
      },
      {
        name: "SIGREST",
        category: "Gestão de restaurantes",
        description: "Um sistema integrado para restaurantes: pedidos, mesas, stock e faturação num só lugar.",
        alt: "Capa do projeto SIGREST",
      },
      {
        name: "Schollar",
        category: "Educação",
        description: "Gestão escolar que liga alunos, professores e administração numa única plataforma.",
        alt: "Capa do projeto Schollar",
      },
      {
        name: "WeManage",
        category: "Gestão empresarial",
        description: "Uma ferramenta de gestão para equipas planearem tarefas, acompanharem o progresso e gerirem o dia a dia.",
        alt: "Capa do projeto WeManage",
      },
    ],
  },
  servicesPage: {
    metaTitle: "Serviços | Vhonani Tech, Lda",
    metaDescription:
      "Desenvolvimento web, aplicações móveis, soluções cloud e consultoria em TI — tecnologia feita à medida do seu negócio pela Vhonani Tech.",
    eyebrow: "Os nossos serviços",
    title: "Tecnologia que trabalha tanto quanto o seu negócio",
    subtitle:
      "Da primeira ideia ao suporte contínuo, concebemos, desenvolvemos e gerimos soluções digitais que tornam a sua operação mais rápida, simples e pronta para crescer.",
    primaryCta: "Iniciar um projeto",
    secondaryCta: "Explorar serviços",
    itemCta: "Falar sobre este serviço",
    items: [
      {
        id: "web",
        title: "Desenvolvimento Web",
        description:
          "Websites e aplicações web rápidos e modernos, que transformam visitantes em clientes e crescem com o seu negócio.",
        features: ["Websites institucionais e landing pages", "Aplicações web e portais de clientes", "E-commerce e pagamentos online", "SEO, desempenho e analítica"],
        alt: "Portátil a mostrar código numa secretária clara e arrumada",
      },
      {
        id: "mobile",
        title: "Aplicações Móveis",
        description:
          "Apps iOS e Android intuitivas que colocam os seus serviços no bolso dos seus clientes, a qualquer hora.",
        features: ["iOS e Android com uma só base de código", "Design UX/UI e prototipagem", "Integração com os seus sistemas", "Publicação e manutenção"],
        alt: "Mão a segurar um smartphone com uma aplicação no ecrã",
      },
      {
        id: "cloud",
        title: "Soluções Cloud",
        description:
          "Infraestrutura segura e escalável e fluxos de trabalho automatizados que mantêm os seus sistemas a funcionar sem falhas.",
        features: ["Migração e alojamento na cloud", "Automação de processos", "Cópias de segurança e recuperação", "Monitorização e segurança"],
        alt: "Racks de servidores com cabos de rede num centro de dados",
      },
      {
        id: "consulting",
        title: "Consultoria em TI",
        description:
          "Estratégia e suporte tecnológico práticos, para que cada investimento em tecnologia faça o seu negócio avançar.",
        features: ["Roteiro de transformação digital", "Auditoria e arquitetura de sistemas", "Formação de equipas", "Suporte técnico contínuo"],
        alt: "Equipa a planear uma estratégia tecnológica com post-its num quadro branco",
      },
    ],
    processEyebrow: "Como trabalhamos",
    processTitle: "Um processo claro, da ideia ao impacto",
    steps: [
      { title: "Descobrir", text: "Ouvimos, estudamos a sua operação e definimos o problema que vale a pena resolver." },
      { title: "Desenhar", text: "Planeamos a solução, a arquitetura e a experiência — em conjunto consigo." },
      { title: "Desenvolver", text: "Desenvolvemos em ciclos curtos, com demonstrações regulares para que veja sempre o progresso." },
      { title: "Acompanhar", text: "Lançamos, monitorizamos e continuamos a melhorar a solução à medida que o seu negócio cresce." },
    ],
  },
  why: {
    title: ["A tecnologia certa. Uma equipa próxima.", "Resultados que fazem o seu negócio avançar."],
    prev: "Anterior",
    next: "Seguinte",
    cards: [
      {
        title: "Tecnologia",
        text: "IA e automação aplicadas aos desafios reais do seu negócio.",
        labels: ["Dados", "Modelos", "Decisões", "Ações"],
      },
      {
        title: "Suporte",
        text: "Uma equipa próxima, da primeira conversa à evolução da sua solução.",
        labels: ["Equipa", "Negócio", "Proximidade"],
      },
      {
        title: "Resultados",
        text: "Foco no que faz a diferença: menos tarefas repetitivas e mais valor para o negócio.",
        labels: ["Valor gerado", "Tempo"],
      },
      {
        title: "Integração contínua",
        text: "Conectamos os seus sistemas e evoluímos a solução com a sua operação.",
        labels: ["Conectar", "Aprender", "Evoluir"],
      },
      {
        title: "Segurança",
        text: "Proteção de dados e controlo de acesso considerados desde o desenho da solução.",
        labels: [],
      },
      {
        title: "Conhecimento local",
        text: "Tecnologia com contexto, criada por quem entende os desafios do mercado africano.",
        labels: [],
      },
    ],
  },
  footer: {
    headline: ["Eleve a sua marca","connosco e sinta","a diferença."],
    cta: "Marcar uma chamada",
    important: "Importante",
    importantLinks: [
      { label: "Início", href: "/" },
      { label: "Serviços", href: "/services" },
      { label: "Portefólio", href: "/#projects" },
      { label: "Sobre nós", href: "/#about" },
      { label: "Porquê a Vhonani", href: "/#why" },
    ],
    legal: "Legal",
    legalLinks: [
      { label: "Termos e condições", href: "/terms" },
      { label: "Política de privacidade", href: "/privacy" },
      { label: "Contacte-nos", href: "mailto:info@vhonanitech.com" },
    ],
    follow: "Siga-nos",
    rights: "Todos os direitos reservados",
  },
};

export default pt;
