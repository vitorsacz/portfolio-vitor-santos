export const CONTENT = {
  en: {
    nav: {
      expertise: "Expertise",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact"
    },
    hero: {
      title: "Architectural Mindset for High-Criticality Banking",
      subtitle: "Full Stack Engineer | Strategic Systems Evolution",
      description: "Specialized in the structural modernization of Corporate Banking (PJ) systems. I transform legacy Java 6/JSP environments into resilient microservices architectures, focusing on complex authorization flows, CIAM integration, and high-throughput batch processing.",
      cta_primary: "View Case Studies",
      cta_secondary: "Get in Touch"
    },
    expertise: {
      label: "01 // Technical Maturity",
      title: "Strategic Stack & Architectural Vision",
      items: [
        {
          category: "Backend Core",
          skills: ["Java / Spring Boot", "Spring Security & JWT", "JPA / Hibernate", "Node.js / TypeScript", "Relational Databases"]
        },
        {
          category: "Architecture Patterns",
          skills: ["Hexagonal Architecture", "Clean Architecture", "BFF (Backend for Frontend)", "Microservices Design", "Microfrontends"]
        },
        {
          category: "Cloud & Delivery",
          skills: ["Docker", "CI/CD Pipelines", "Azure / AWS", "Infrastructure as Code", "Zero-Downtime Deployments"]
        }
      ]
    },
    experience: {
      label: "02 // Professional Trajectory",
      title: "Corporate Banking Experience",
      items: [
        {
          company: "Major Financial Institution",
          period: "2021 — Present",
          role: "Full Stack Engineer (Mid-Senior Track)",
          description: "Acting in the core of PJ (Corporate) Banking systems, managing high-impact operational flows and complex business rules in regulated environments.",
          highlights: [
            "Leading the technical evolution of batch payment processes with multi-level authorization flows.",
            "Modernizing legacy monoliths (Java 6/JSP) into scalable Spring Boot microservices.",
            "Implementing secure CIAM (Customer Identity & Access Management) for enterprise-scale clients.",
            "Bridging the gap between business requirements and structural technical decisions."
          ]
        }
      ]
    },
    projects: {
      label: "03 // Strategic Case Studies",
      title: "Solving Real-World Complexity",
      items: [
        {
          id: "legacy-modernization",
          title: "Legacy Strangler: Banking Rebirth",
          role: "Lead Developer / Architectural Focal Point",
          context: "A critical Java 6 + JSP platform serving thousands of corporate clients was a bottleneck for business growth.",
          problem: "High technical debt, insecure authentication, and slow release cycles in a high-transaction environment.",
          complexity: "Requirement for 100% data consistency and zero-downtime during the migration of core PJ services.",
          decision: "Applied the Strangler Fig pattern using a BFF layer to decouple the frontend while incrementally migrating business logic to Hexagonal microservices.",
          result: "Successfully migrated 70% of core traffic with zero operational impact and 3x faster feature delivery.",
          tech: ["Java", "Spring Boot", "Angular", "Azure", "Docker"]
        },
        {
          id: "batch-payments",
          title: "Batch Authorization Engine",
          role: "Backend Specialist",
          context: "Need for a robust engine to handle massive batch payments with complex, multi-persona authorization rules.",
          problem: "Existing systems lacked the scalability to handle peak-hour batch processing and complex regulatory checks.",
          complexity: "Integrating multiple external gateways while maintaining sub-second validation for 500k+ transactions.",
          decision: "Designed a microservices-based engine using Spring Security and JWT for granular authorization, following Clean Architecture to isolate business rules.",
          result: "Achieved sub-second validation for large batches and full compliance with new banking regulations.",
          tech: ["Node.js", "TypeScript", "Spring Boot", "PostgreSQL", "CI/CD"]
        }
      ]
    },
    philosophy: {
      label: "04 // Engineering Mindset",
      title: "Architecture as a Business Strategy.",
      description: "I don't just execute tasks; I organize chaos. My focus is on building systems that are not only functional but evolvable and strategically aligned with business goals.",
      items: [
        {
          title: "Structural Thinking",
          text: "I prioritize decisions that minimize future technical debt. Code is a tool; architecture is the long-term asset."
        },
        {
          title: "High-Criticality Focus",
          text: "In banking, 'good enough' isn't enough. I build with a zero-trust security mindset and a focus on operational resilience."
        },
        {
          title: "Strategic Vision",
          text: "I bridge the gap between technical constraints and business stakeholders, translating complex requirements into scalable roadmaps."
        }
      ]
    },
    contact: {
      label: "Ready for Strategic Challenges",
      title: "Let's design the future of Fintech.",
      links: {
        linkedin: "LinkedIn",
        github: "GitHub",
        resume: "Resume PDF"
      }
    }
  },
  pt: {
    nav: {
      expertise: "Especialidades",
      experience: "Experiência",
      projects: "Projetos",
      contact: "Contato"
    },
    hero: {
      title: "Mentalidade Arquitetural para Bancos de Alta Criticidade",
      subtitle: "Engenheiro Full Stack | Evolução Estratégica de Sistemas",
      description: "Especializado na modernização estrutural de sistemas de Corporate Banking (PJ). Transformo ambientes legados Java 6/JSP em arquiteturas de microsserviços resilientes, com foco em fluxos complexos de autorização, integração CIAM e processamento em lote.",
      cta_primary: "Ver Estudos de Caso",
      cta_secondary: "Entrar em Contato"
    },
    expertise: {
      label: "01 // Maturidade Técnica",
      title: "Stack Estratégica & Visão Arquitetural",
      items: [
        {
          category: "Core Backend",
          skills: ["Java / Spring Boot", "Spring Security & JWT", "JPA / Hibernate", "Node.js / TypeScript", "Bancos de Dados Relacionais"]
        },
        {
          category: "Padrões Arquiteturais",
          skills: ["Arquitetura Hexagonal", "Clean Architecture", "BFF (Backend for Frontend)", "Design de Microsserviços", "Microfrontends"]
        },
        {
          category: "Cloud & Entrega",
          skills: ["Docker", "Pipelines CI/CD", "Azure / AWS", "Infraestrutura como Código", "Deploy Zero-Downtime"]
        }
      ]
    },
    experience: {
      label: "02 // Trajetória Profissional",
      title: "Experiência em Corporate Banking",
      items: [
        {
          company: "Grande Instituição Financeira",
          period: "2021 — Presente",
          role: "Engenheiro de Software Full Stack (Trilha Pleno-Sênior)",
          description: "Atuando no core de sistemas de Banking PJ, gerenciando fluxos operacionais de alto impacto e regras de negócio complexas em ambientes regulados.",
          highlights: [
            "Liderando a evolução técnica de processos de pagamento em lote com fluxos de autorização multinível.",
            "Modernizando monólitos legados (Java 6/JSP) para microsserviços escaláveis em Spring Boot.",
            "Implementando CIAM (Customer Identity & Access Management) seguro para clientes corporativos.",
            "Conectando requisitos de negócio a decisões técnicas estruturais."
          ]
        }
      ]
    },
    projects: {
      label: "03 // Estudos de Caso Estratégicos",
      title: "Resolvendo Complexidade Real",
      items: [
        {
          id: "legacy-modernization",
          title: "Legacy Strangler: Renascimento Bancário",
          role: "Desenvolvedor Líder / Ponto Focal Arquitetural",
          context: "Uma plataforma crítica Java 6 + JSP que atendia milhares de clientes PJ era um gargalo para o crescimento do negócio.",
          problem: "Alta dívida técnica, autenticação insegura e ciclos lentos de release em um ambiente de alta transacionalidade.",
          complexity: "Necessidade de 100% de consistência de dados e zero downtime durante a migração de serviços core PJ.",
          decision: "Aplicado o padrão Strangler Fig usando uma camada BFF para desacoplar o frontend enquanto migrava incrementalmente a lógica para microsserviços Hexagonais.",
          result: "Migração bem-sucedida de 70% do tráfego core com zero impacto operacional e entrega de features 3x mais rápida.",
          tech: ["Java", "Spring Boot", "Angular", "Azure", "Docker"]
        },
        {
          id: "batch-payments",
          title: "Motor de Autorização em Lote",
          role: "Especialista Backend",
          context: "Necessidade de um motor robusto para lidar com pagamentos em lote massivos com regras de autorização multinível e multi-persona.",
          problem: "Sistemas existentes não tinham escalabilidade para processamento em horários de pico e verificações regulatórias complexas.",
          complexity: "Integração com múltiplos gateways externos mantendo validação sub-segundo para mais de 500 mil transações.",
          decision: "Projetado motor baseado em microsserviços usando Spring Security e JWT para autorização granular, seguindo Clean Architecture para isolar regras de negócio.",
          result: "Validação sub-segundo para grandes lotes e conformidade total com novas regulamentações bancárias.",
          tech: ["Node.js", "TypeScript", "Spring Boot", "PostgreSQL", "CI/CD"]
        }
      ]
    },
    philosophy: {
      label: "04 // Mentalidade de Engenharia",
      title: "Arquitetura como Estratégia de Negócio.",
      description: "Eu não apenas executo tarefas; eu organizo o caos. Meu foco é construir sistemas que não sejam apenas funcionais, mas evoluíveis e estrategicamente alinhados aos objetivos de negócio.",
      items: [
        {
          title: "Pensamento Estrutural",
          text: "Priorizo decisões que minimizam dívidas técnicas futuras. Código é uma ferramenta; arquitetura é o ativo de longo prazo."
        },
        {
          title: "Foco em Alta Criticidade",
          text: "No setor bancário, 'bom o suficiente' não basta. Construo com mentalidade zero-trust e foco em resiliência operacional."
        },
        {
          title: "Visão Estratégica",
          text: "Faço a ponte entre restrições técnicas e stakeholders, traduzindo requisitos complexos em roadmaps escaláveis."
        }
      ]
    },
    contact: {
      label: "Pronto para Desafios Estratégicos",
      title: "Vamos projetar o futuro das Fintechs.",
      links: {
        linkedin: "LinkedIn",
        github: "GitHub",
        resume: "Currículo PDF"
      }
    }
  }
};
