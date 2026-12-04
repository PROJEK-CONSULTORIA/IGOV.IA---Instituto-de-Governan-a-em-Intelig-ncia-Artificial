/** Catálogo de Cursos Executivos do IGOV.IA (fonte: catálogo oficial em PDF). Todos os cursos são presenciais. */
export type Trilha = { letra: string; nome: string; publico: string };
export type CursoCatalogo = {
  codigo: string;
  trilha: string;
  titulo: string;
  cargaHoraria: string;
  nivel: string;
  preRequisitos: string;
  investimento: string;
  ementa: string;
};

export const CATALOGO_MODALIDADE = "Presencial";

export const trilhas: Trilha[] = [
  {
    "letra": "A",
    "nome": "Fundamentos e Estratégia",
    "publico": "Conselheiros, CEOs, diretores e líderes de negócio responsáveis por definir a agenda de IA da organização."
  },
  {
    "letra": "B",
    "nome": "Regulação, Normas e Compliance",
    "publico": "Executivos de jurídico, compliance, riscos, privacidade (DPO), auditoria e relações governamentais."
  },
  {
    "letra": "C",
    "nome": "Maturidade e as 10 Dimensões de Adoção",
    "publico": "Diretores e gerentes de transformação digital, TI, dados, finanças, RH, operações e gestão de projetos."
  },
  {
    "letra": "D",
    "nome": "Riscos, Ética e Segurança",
    "publico": "Executivos de riscos, segurança da informação (CISO), compliance, auditoria interna e comitês de ética."
  },
  {
    "letra": "E",
    "nome": "IA Generativa e Agentes",
    "publico": "Líderes que decidem sobre a adoção de IA generativa e agentes: C-level, TI, inovação, jurídico e segurança."
  },
  {
    "letra": "F",
    "nome": "Governança Setorial",
    "publico": "Executivos e gestores do setor correspondente, reguladores e consultores especializados."
  },
  {
    "letra": "G",
    "nome": "IA Responsável e Projeto Integrador",
    "publico": "Executivos que concluíram parte da formação e desejam consolidar e aplicar o conhecimento."
  }
];

export const cursosCatalogo: CursoCatalogo[] = [
  {
    "codigo": "GIA-A01",
    "trilha": "A",
    "titulo": "IA para Executivos: Fundamentos, Evolução e Vocabulário Comum",
    "cargaHoraria": "16 h",
    "nivel": "Introdutório",
    "preRequisitos": "Nenhum",
    "investimento": "€ 560,00",
    "ementa": "Conceitos essenciais de Inteligência Artificial para a decisão executiva. Evolução da IA, dos sistemas especialistas aos modelos generativos. Principais abordagens de aprendizado e suas aplicações. Capacidades e limitações reais da tecnologia. Vocabulário comum entre negócio, tecnologia, jurídico e riscos."
  },
  {
    "codigo": "GIA-A02",
    "trilha": "A",
    "titulo": "Estratégia de IA Alinhada ao Negócio",
    "cargaHoraria": "20 h",
    "nivel": "Intermediário",
    "preRequisitos": "GIA-A01 (recomendado)",
    "investimento": "€ 700,00",
    "ementa": "Formulação de uma estratégia de Inteligência Artificial integrada aos objetivos corporativos. Identificação, avaliação e priorização de casos de uso. Construção de portfólio e roadmap de IA. Definição de métricas de valor e de risco. Comunicação da estratégia ao conselho e às partes interessadas, consolidando a IA como competência organizacional."
  },
  {
    "codigo": "GIA-A03",
    "trilha": "A",
    "titulo": "O Papel do Conselho e da Alta Direção na Governança de IA",
    "cargaHoraria": "16 h",
    "nivel": "Avançado",
    "preRequisitos": "Experiência em conselho ou diretoria",
    "investimento": "€ 560,00",
    "ementa": "Responsabilidades do conselho de administração e da alta direção na supervisão da Inteligência Artificial. Deveres fiduciários, definição de apetite a risco, estruturas de reporte e responsabilização. Perguntas essenciais que o conselho deve fazer sobre IA e análise de casos de referência de governança bem-sucedida e de falhas."
  },
  {
    "codigo": "GIA-A04",
    "trilha": "A",
    "titulo": "Tomada de Decisão Orientada por IA",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "GIA-A01 (recomendado)",
    "investimento": "€ 560,00",
    "ementa": "Uso da Inteligência Artificial como apoio à decisão executiva, preservando o julgamento humano. Decisões humanas, assistidas e automatizadas. Níveis de autonomia e supervisão humana (human-in-the-loop). Vieses cognitivos e algorítmicos no processo decisório. Registro, rastreabilidade e revisão de decisões apoiadas por IA."
  },
  {
    "codigo": "GIA-A05",
    "trilha": "A",
    "titulo": "Inovação e Novos Modelos de Negócio com IA",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "GIA-A01 (recomendado)",
    "investimento": "€ 560,00",
    "ementa": "Estruturação da inovação com Inteligência Artificial de forma governada. Modelos de negócio habilitados por IA, experimentação segura por meio de pilotos e sandboxes, transição do piloto para a escala e critérios objetivos de continuidade ou descontinuação de iniciativas."
  },
  {
    "codigo": "GIA-A06",
    "trilha": "A",
    "titulo": "Tendências e Futuro da IA: Cenários para Líderes",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "Nenhum",
    "investimento": "€ 560,00",
    "ementa": "Análise das tendências tecnológicas, de mercado e regulatórias da Inteligência Artificial e seus impactos na governança. Agentes autônomos, multimodalidade e IA embarcada. Efeitos sobre o trabalho e as competências. Planejamento por cenários para decisões de longo prazo."
  },
  {
    "codigo": "GIA-B07",
    "trilha": "B",
    "titulo": "Panorama Regulatório Global da IA",
    "cargaHoraria": "20 h",
    "nivel": "Intermediário",
    "preRequisitos": "Nenhum",
    "investimento": "€ 700,00",
    "ementa": "Visão comparada das principais regulações de Inteligência Artificial no mundo. Abordagem baseada em risco do AI Act europeu. Iniciativas dos Estados Unidos. Modelos do Reino Unido, Canadá, Japão e China. Convergência de princípios e divergência de instrumentos. Programas de governança interoperáveis entre jurisdições."
  },
  {
    "codigo": "GIA-B08",
    "trilha": "B",
    "titulo": "Regulação de IA no Brasil",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "Nenhum",
    "investimento": "€ 560,00",
    "ementa": "Marco regulatório brasileiro aplicável à Inteligência Artificial. Projeto de marco legal da IA (PL 2338/2023) e classificação de riscos. LGPD aplicada a sistemas de IA e o papel da ANPD. Normas setoriais de reguladores como Banco Central, CVM e ANS. Elaboração de plano de adequação organizacional."
  },
  {
    "codigo": "GIA-B09",
    "trilha": "B",
    "titulo": "Privacidade e Proteção de Dados em Sistemas de IA (LGPD e GDPR)",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "GIA-B08 (recomendado)",
    "investimento": "€ 560,00",
    "ementa": "Aplicação da LGPD e da GDPR ao desenvolvimento e ao uso de Inteligência Artificial. Bases legais para treinamento e operação de modelos. Decisões automatizadas e direito à revisão. Privacy by design, anonimização e pseudonimização. Relatório de Impacto à Proteção de Dados (RIPD/DPIA) para projetos de IA."
  },
  {
    "codigo": "GIA-B10",
    "trilha": "B",
    "titulo": "Compliance de IA e Preparação para Auditorias",
    "cargaHoraria": "20 h",
    "nivel": "Avançado",
    "preRequisitos": "GIA-B07 ou GIA-B08",
    "investimento": "€ 700,00",
    "ementa": "Estruturação de programas de compliance para Inteligência Artificial. Mapeamento de obrigações, desenho de controles internos e documentação de modelos. Auditorias internas e independentes de sistemas de IA. Preparação de evidências e simulação de auditoria."
  },
  {
    "codigo": "GIA-B11",
    "trilha": "B",
    "titulo": "Propriedade Intelectual e Direitos Autorais na Era da IA Generativa",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "Nenhum",
    "investimento": "€ 560,00",
    "ementa": "Riscos jurídicos relacionados à propriedade intelectual no uso de Inteligência Artificial generativa. Direitos autorais e dados de treinamento. Titularidade de conteúdos gerados por IA. Proteção de segredos de negócio e prevenção de vazamentos. Cláusulas contratuais e medidas de mitigação."
  },
  {
    "codigo": "GIA-B12",
    "trilha": "B",
    "titulo": "Normas e Frameworks de Governança de IA",
    "cargaHoraria": "20 h",
    "nivel": "Avançado",
    "preRequisitos": "GIA-C21 (recomendado)",
    "investimento": "€ 700,00",
    "ementa": "Principais referenciais internacionais de governança e gestão de riscos de Inteligência Artificial. ISO/IEC 42001 (sistema de gestão de IA), ISO/IEC 23894 (gestão de riscos de IA) e NIST AI Risk Management Framework. Princípios da OCDE e recomendações da UNESCO. Integração de frameworks e preparação para certificação."
  },
  {
    "codigo": "GIA-C13",
    "trilha": "C",
    "titulo": "Diagnóstico de Maturidade Organizacional para IA",
    "cargaHoraria": "20 h",
    "nivel": "Intermediário",
    "preRequisitos": "GIA-A01 (recomendado)",
    "investimento": "€ 700,00",
    "ementa": "Avaliação da prontidão organizacional para adoção de Inteligência Artificial. Modelos de maturidade e as dez dimensões de adoção: estratégia e governança; cultura e pessoas; tecnologia; investimentos; dados; usuário final; compliance, riscos e ética; segurança; fornecedores; e monitoramento. Aplicação do diagnóstico, definição de KPIs e plano de evolução."
  },
  {
    "codigo": "GIA-C14",
    "trilha": "C",
    "titulo": "Cultura, Pessoas e Comunicação na Transformação com IA",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "Nenhum",
    "investimento": "€ 560,00",
    "ementa": "Dimensão humana da adoção de Inteligência Artificial. Gestão da mudança e da resistência. Letramento em IA para todos os níveis. Requalificação, novos papéis e desenho do trabalho. Comunicação interna e externa sobre o uso de IA."
  },
  {
    "codigo": "GIA-C15",
    "trilha": "C",
    "titulo": "Estrutura Tecnológica e Automação de Processos: Visão Executiva",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "GIA-A01 (recomendado)",
    "investimento": "€ 560,00",
    "ementa": "Decisões executivas sobre infraestrutura e arquitetura para Inteligência Artificial. Nuvem, plataformas e integração com sistemas legados. Fundamentos de MLOps e LLMOps para gestores. Automação e redesenho de processos operacionais."
  },
  {
    "codigo": "GIA-C16",
    "trilha": "C",
    "titulo": "Investimentos, Custos e Retorno de Projetos de IA",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "Nenhum",
    "investimento": "€ 560,00",
    "ementa": "Gestão financeira de iniciativas de Inteligência Artificial. Estrutura de custos (CAPEX, OPEX e custo por uso). Elaboração de business case e cálculo de retorno. Práticas de FinOps aplicadas à IA. Identificação de custos ocultos e riscos financeiros."
  },
  {
    "codigo": "GIA-C17",
    "trilha": "C",
    "titulo": "Governança e Qualidade de Dados para IA",
    "cargaHoraria": "20 h",
    "nivel": "Intermediário",
    "preRequisitos": "Nenhum",
    "investimento": "€ 700,00",
    "ementa": "Fundamentos de governança de dados como base para Inteligência Artificial confiável. Dimensões de qualidade de dados. Linhagem, catálogo e metadados. Representatividade, dados sintéticos e mitigação de vieses na origem. Papéis e responsabilidades de data owners e data stewards."
  },
  {
    "codigo": "GIA-C18",
    "trilha": "C",
    "titulo": "Impacto da IA no Usuário Final e na Experiência do Cliente",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "Nenhum",
    "investimento": "€ 560,00",
    "ementa": "Efeitos da Inteligência Artificial sobre clientes, cidadãos e usuários. Jornada do usuário com IA, transparência e aviso de uso. Acessibilidade e inclusão. Mecanismos de contestação e revisão humana como fatores de confiança."
  },
  {
    "codigo": "GIA-C19",
    "trilha": "C",
    "titulo": "Gestão de Fornecedores, Contratos e Integrações de IA",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "Nenhum",
    "investimento": "€ 560,00",
    "ementa": "Contratação e gestão de soluções de Inteligência Artificial de terceiros. Due diligence de fornecedores, cláusulas contratuais essenciais, riscos de dependência e lock-in. Monitoramento contínuo de terceiros e governança de integrações."
  },
  {
    "codigo": "GIA-C20",
    "trilha": "C",
    "titulo": "Monitoramento, Indicadores e Melhoria Contínua de Sistemas de IA",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "GIA-C13 (recomendado)",
    "investimento": "€ 560,00",
    "ementa": "Acompanhamento de desempenho e de riscos dos sistemas de Inteligência Artificial durante todo o ciclo de vida. KPIs e KRIs. Detecção de drift e degradação. Ritos de governança e painéis executivos. Critérios de revalidação e desligamento de modelos."
  },
  {
    "codigo": "GIA-C21",
    "trilha": "C",
    "titulo": "Estruturando o Programa Corporativo de Governança de IA",
    "cargaHoraria": "20 h",
    "nivel": "Avançado",
    "preRequisitos": "GIA-C13 (recomendado)",
    "investimento": "€ 700,00",
    "ementa": "Desenho e implantação de um programa corporativo de governança de Inteligência Artificial. Modelo operacional e três linhas. Comitê de IA e matriz de responsabilidades. Política corporativa de IA. Inventário e classificação de sistemas. Fluxo de aprovação de casos de uso."
  },
  {
    "codigo": "GIA-D22",
    "trilha": "D",
    "titulo": "Gestão de Riscos de Inteligência Artificial",
    "cargaHoraria": "20 h",
    "nivel": "Avançado",
    "preRequisitos": "GIA-A01 (recomendado)",
    "investimento": "€ 700,00",
    "ementa": "Processo de gestão de riscos aplicado à Inteligência Artificial. Taxonomia de riscos técnicos, legais, éticos, operacionais e reputacionais. Avaliação e classificação por nível de risco. Definição de controles e mitigação. Integração ao GRC corporativo e elaboração de matriz de riscos."
  },
  {
    "codigo": "GIA-D23",
    "trilha": "D",
    "titulo": "Ética, Vieses e Equidade Algorítmica",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "Nenhum",
    "investimento": "€ 560,00",
    "ementa": "Fundamentos éticos para o desenvolvimento e o uso de Inteligência Artificial. Origens e tipos de vieses algorítmicos. Métricas e testes de equidade. Estruturação de comitês de ética e análise de casos reais de discriminação algorítmica."
  },
  {
    "codigo": "GIA-D24",
    "trilha": "D",
    "titulo": "Explicabilidade e Transparência de Modelos de IA",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "GIA-A01 (recomendado)",
    "investimento": "€ 560,00",
    "ementa": "Níveis de explicabilidade necessários conforme o contexto e o risco. Modelos interpretáveis versus caixa-preta. Visão executiva das técnicas de explicabilidade. Exigências regulatórias de transparência e comunicação de decisões automatizadas a clientes e reguladores."
  },
  {
    "codigo": "GIA-D25",
    "trilha": "D",
    "titulo": "Segurança da Informação e Cibersegurança em Sistemas de IA",
    "cargaHoraria": "20 h",
    "nivel": "Avançado",
    "preRequisitos": "Noções de segurança da informação",
    "investimento": "€ 700,00",
    "ementa": "Ameaças específicas a sistemas de Inteligência Artificial e controles de proteção. Superfície de ataque da IA. Envenenamento de dados, injeção de prompts e extração de modelos. Arquitetura segura. Deepfakes e fraudes com IA. Exercícios de red teaming."
  },
  {
    "codigo": "GIA-D26",
    "trilha": "D",
    "titulo": "Avaliação de Impacto Algorítmico",
    "cargaHoraria": "16 h",
    "nivel": "Avançado",
    "preRequisitos": "GIA-D22 (recomendado)",
    "investimento": "€ 560,00",
    "ementa": "Condução de avaliações de impacto algorítmico antes e durante a operação de sistemas de Inteligência Artificial. Critérios de obrigatoriedade, metodologias de referência, envolvimento de partes interessadas e análise de impactos sobre direitos fundamentais. Elaboração do relatório de impacto."
  },
  {
    "codigo": "GIA-D27",
    "trilha": "D",
    "titulo": "Gestão de Incidentes e Crises Envolvendo IA",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "Nenhum",
    "investimento": "€ 560,00",
    "ementa": "Preparação organizacional para responder a falhas, danos e crises reputacionais causadas por sistemas de Inteligência Artificial. Tipologia de incidentes, plano de resposta e escalonamento, comunicação de crise e com reguladores, lições aprendidas e simulações."
  },
  {
    "codigo": "GIA-E28",
    "trilha": "E",
    "titulo": "Integrar (ou Não) a IA Generativa: Decisão Executiva",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "GIA-A01 (recomendado)",
    "investimento": "€ 560,00",
    "ementa": "Critérios para decidir sobre a adoção de IA generativa com base em diagnóstico técnico, análise de custos e avaliação de maturidade, e não em modismo. Comparação com métodos tradicionais e coexistência de abordagens. Construção de matriz de decisão."
  },
  {
    "codigo": "GIA-E29",
    "trilha": "E",
    "titulo": "Governança de IA Generativa e LLMs no Ambiente Corporativo",
    "cargaHoraria": "20 h",
    "nivel": "Avançado",
    "preRequisitos": "GIA-E28 (recomendado)",
    "investimento": "€ 700,00",
    "ementa": "Controles para o uso seguro de modelos de linguagem de grande porte. Riscos de alucinação, vazamento de dados e não conformidade. Modelos abertos e proprietários. RAG, fine-tuning e controles de saída. Avaliação e testes de LLMs. Política de uso de IA generativa."
  },
  {
    "codigo": "GIA-E30",
    "trilha": "E",
    "titulo": "Governança de Agentes de IA e Automação Autônoma",
    "cargaHoraria": "16 h",
    "nivel": "Avançado",
    "preRequisitos": "GIA-E29 (recomendado)",
    "investimento": "€ 560,00",
    "ementa": "Governança de agentes de Inteligência Artificial capazes de executar ações. Conceitos, níveis de autonomia e permissões. Supervisão humana e trilhas de auditoria. Responsabilização por ações autônomas e limites operacionais."
  },
  {
    "codigo": "GIA-E31",
    "trilha": "E",
    "titulo": "Shadow AI e Políticas de Uso Aceitável",
    "cargaHoraria": "16 h",
    "nivel": "Introdutório",
    "preRequisitos": "Nenhum",
    "investimento": "€ 560,00",
    "ementa": "Gestão do uso não autorizado de ferramentas de Inteligência Artificial por colaboradores. Diagnóstico de Shadow AI, política de uso aceitável, catálogo de ferramentas aprovadas e programas de conscientização."
  },
  {
    "codigo": "GIA-F32",
    "trilha": "F",
    "titulo": "Governança de IA no Setor Financeiro",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "GIA-D22 (recomendado)",
    "investimento": "€ 560,00",
    "ementa": "Aplicações e governança da Inteligência Artificial em bancos, seguradoras, fintechs e mercado de capitais. Crédito, fraude e prevenção à lavagem de dinheiro. Risco de modelo e exigências regulatórias. Decisões automatizadas e proteção do consumidor."
  },
  {
    "codigo": "GIA-F33",
    "trilha": "F",
    "titulo": "Governança de IA na Saúde",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "Nenhum",
    "investimento": "€ 560,00",
    "ementa": "Aplicações e governança da Inteligência Artificial em hospitais, operadoras e indústria da saúde. Apoio ao diagnóstico e à decisão clínica. Dados sensíveis e consentimento. Validação clínica e segurança do paciente."
  },
  {
    "codigo": "GIA-F34",
    "trilha": "F",
    "titulo": "Governança de IA no Setor Público",
    "cargaHoraria": "20 h",
    "nivel": "Intermediário",
    "preRequisitos": "Nenhum",
    "investimento": "€ 700,00",
    "ementa": "Uso da Inteligência Artificial em políticas e serviços públicos. Transparência, controle social e accountability. Contratações públicas de soluções de IA. Equidade no atendimento ao cidadão. Casos nacionais e internacionais."
  },
  {
    "codigo": "GIA-F35",
    "trilha": "F",
    "titulo": "Governança de IA na Indústria, Varejo, Serviços e Transporte",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "Nenhum",
    "investimento": "€ 560,00",
    "ementa": "Aplicações e governança da Inteligência Artificial em setores produtivos. Manutenção preditiva e operações industriais. Personalização e precificação no varejo. Logística e mobilidade. Riscos e controles específicos de cada setor."
  },
  {
    "codigo": "GIA-F36",
    "trilha": "F",
    "titulo": "Governança de IA na Educação",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "Nenhum",
    "investimento": "€ 560,00",
    "ementa": "Aplicações e governança da Inteligência Artificial em instituições de ensino. IA no ensino, na aprendizagem e na gestão educacional. Integridade acadêmica diante da IA generativa. Proteção de dados de estudantes e de menores. Política institucional de IA."
  },
  {
    "codigo": "GIA-G37",
    "trilha": "G",
    "titulo": "IA Responsável, ESG e Sustentabilidade",
    "cargaHoraria": "16 h",
    "nivel": "Intermediário",
    "preRequisitos": "Nenhum",
    "investimento": "€ 560,00",
    "ementa": "Integração da Inteligência Artificial à agenda ESG. Princípios de IA responsável. Impacto ambiental do treinamento e do uso de modelos. Impactos sociais e sobre o trabalho. Relato e transparência sobre IA em relatórios de sustentabilidade."
  },
  {
    "codigo": "GIA-G38",
    "trilha": "G",
    "titulo": "Desafios e Oportunidades da Governança de IA: Laboratório de Casos",
    "cargaHoraria": "20 h",
    "nivel": "Avançado",
    "preRequisitos": "Dois cursos das trilhas B, C ou D",
    "investimento": "€ 700,00",
    "ementa": "Aplicação prática do conhecimento em casos complexos e dilemas reais de governança de Inteligência Artificial. Análise de falhas e de casos de sucesso, debate estruturado e formulação de recomendações ao conselho."
  },
  {
    "codigo": "GIA-G39",
    "trilha": "G",
    "titulo": "Projeto Integrador: Plano de Governança de IA para a Sua Organização",
    "cargaHoraria": "20 h",
    "nivel": "Avançado",
    "preRequisitos": "GIA-A01, GIA-C13 e GIA-C21",
    "investimento": "€ 700,00",
    "ementa": "Construção, com mentoria, de um plano de governança de Inteligência Artificial aplicável à organização do participante. Diagnóstico de maturidade, estrutura de governança, políticas, inventário, matriz de riscos, roadmap e indicadores. Apresentação final a uma banca."
  }
];
