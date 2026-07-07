export interface SiteConfig {
  company: {
    name: string;
    segment: string;
    city: string;
  };

  hero: {
    title: {
      normal: string;
      highlight: string;
      suffix: string;
      badge: string;
    };

    subtitle: string;

    ctaText: string;

    whatsappLink: string;

  };

  benefits: {
    title: string;
    description: string;

    items: Array<{
      title: string;
      description: string;
      icon: string; 
    }>;
  };

  services: {
    title: string;

    items: Array<{
      title: string;
      description: string;
      whatsappLink: string;
    }>;
  };

  about: {
    title: string;

    description: string;

    image: string;
  };

  beforeAfter: {
    title: string;
    description: string;
  
    items: Array<{
      title: string;
      description: string;
  
      before: {
        image: string;
        alt: string;
      };
  
      after: {
        image: string;
        alt: string;
      };
    }>;
  }

  testimonials: {
    title: string;

    items: Array<{
      name: string;
      text: string;
      rating: number;
    }>;
  };

  faq: {
    title: string;

    items: Array<{
      question: string;
      answer: string;
    }>;
  };

  ctaFinal: {
    title: string;

    description: string;

    buttonText: string;
  };
}

export const siteConfig: SiteConfig = {
  company: {
    name: "Clínica de Estética",
    segment: "Estética",
    city: "Sua Cidade",
  },

  hero: {
    title: {
      normal: "Realce sua",
      highlight: "beleza",
      suffix: "com tratamentos personalizados.",
      badge: "Estética Avançada",
    },

    subtitle:
      "Atendimento humanizado, tecnologia moderna e planos pensados para valorizar sua beleza natural com segurança.",

    ctaText: "Agendar Avaliação",

    whatsappLink: "https://wa.me/55XXXXXXXXXX",

    },


  benefits: {
    title: "Um atendimento pensado para você",

    description:
      "Cada tratamento é planejado de forma personalizada para valorizar sua beleza com segurança.",

    items: [
      {
        title: "Atendimento Humanizado",
        description: "Cada paciente recebe um plano exclusivo.",
        icon: "heart",
      },
      {
        title: "Tecnologia Moderna",
        description: "Equipamentos modernos e protocolos seguros.",
        icon: "sparkles",
      },
      {
        title: "Resultados Naturais",
        description: "Realce da beleza sem exageros.",
        icon: "star",
      },
    ],
  },

  services: {
    title: "Tratamentos",
  
    items: [
      {
        title: "Botox",
        description:
          "Suavize linhas de expressão e previna o envelhecimento precoce com um tratamento que preserva sua naturalidade e mantém a leveza das suas expressões.",
        whatsappLink:
          "https://wa.me/55XXXXXXXXXXX?text=Ol%C3%A1%21%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20para%20o%20tratamento%20de%20Botox.",
      },
      {
        title: "Preenchimento Facial",
        description:
          "Realce seus traços, devolva volume e harmonize o rosto com um planejamento personalizado para resultados equilibrados e naturais.",
        whatsappLink:
          "https://wa.me/55XXXXXXXXXXX?text=Ol%C3%A1%21%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20para%20o%20tratamento%20de%20Preenchimento%20Facial.",
      },
      {
        title: "Bioestimuladores de Colágeno",
        description:
          "Estimule a produção natural de colágeno para recuperar firmeza, melhorar a textura da pele e conquistar um rejuvenescimento progressivo.",
        whatsappLink:
          "https://wa.me/55XXXXXXXXXXX?text=Ol%C3%A1%21%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20para%20o%20tratamento%20de%20Bioestimuladores%20de%20Col%C3%A1geno.",
      },
      {
        title: "Skinbooster",
        description:
          "Promova hidratação profunda, mais luminosidade e viço para a pele com um tratamento que melhora sua qualidade de dentro para fora.",
        whatsappLink:
          "https://wa.me/55XXXXXXXXXXX?text=Ol%C3%A1%21%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20para%20o%20tratamento%20de%20Skinbooster.",
      },
    ],
  },

  about: {
    title: "Cuidar da sua autoestima vai além da estética.",

    description:
      "Nosso compromisso é oferecer tratamentos personalizados, respeitando a individualidade de cada paciente.",

    image: "assets/hero/Profissional-Estética-IA.png",
  },

  beforeAfter: {
    title: "Resultados Reais",
    description: "Compare alguns dos resultados obtidos através de tratamentos personalizados.",

    items: [
      {
        title: "Preenchimento Labial",
        description: "Realce dos contornos faciais preservando a naturalidade.",
        before: {
          image: "assets/socialproof/Before-Labial.png",
          alt: "Foto de antes do procedimento",
        },
        after: {
          image: "assets/socialproof/After-Labial.png",
          alt: "Foto de depois do procedimento",
        },
      },
      {
        title: "Botox",
        description: "Suavização das linhas de expressão com aparência natural.",
        before: {
        image: "assets/socialproof/Before-Botox.png",
        alt: "Foto de antes do procedimento",
        },
        after: {
        image: "assets/socialproof/After-Botox.png",
        alt: "Foto de depois do procedimento",
        },
      },
    ],
  },

  testimonials: {
    title: "Quem já confiou em nosso trabalho",

    items: [
      {
        name: "Maria",
        text: "Minha autoestima mudou completamente.",
        rating: 5,
      },
      {
        name: "Juliana",
        text: "Atendimento impecável do começo ao fim.",
        rating: 5,
      },
      {
        name: "Fernanda",
        text: "Resultado extremamente natural.",
        rating: 5,
      },
    ],
  },

  faq: {
    title: "Perguntas Frequentes",

    items: [
      {
        question: "Como faço para agendar?",
        answer:
          "Basta clicar no botão do WhatsApp e escolher o melhor horário.",
      },
      {
        question: "Os procedimentos são seguros?",
        answer:
          "Todos seguem protocolos modernos e são indicados conforme avaliação personalizada.",
      },
    ],
  },

  ctaFinal: {
    title: "Agende sua avaliação.",

    description:
      "Descubra quais tratamentos são ideais para você e converse diretamente com nossa equipe.",

    buttonText: "Quero Agendar Minha Avaliação",
  },
};