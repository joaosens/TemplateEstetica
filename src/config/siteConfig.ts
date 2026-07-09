export interface SiteConfig {
  seo: {
    title: string;
    description: string;

    keywords: string[];

    canonical: string;

    ogImage: string;

    siteName: string;

    locale: string;

    author: string;

    business: {
      type: string;
      name: string;
      phone: string;
      email: string;
      priceRange: string;
      logo: string;
      openingHours: string[];
    };
    address: {
      street: string;
      city: string;
      state: string;
      postalCode: string;
      country: string;
    };
    sameAs: string[];
    robots: {
      index: boolean;
      follow: boolean;
    };
    branding: {
      favicon: string;
      appleTouchIcon: string;
      themeColor: string;
    }
  };
 
  hero: {
    title: {
      normal: string;
      highlight: string;
      suffix: string;
    };
    professionalName: string;
    badge: string;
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

    contacts: {
    phone: string;
    instagram: string;
    email: string;
    };
  };
}

export const siteConfig: SiteConfig = {
  seo: {
    title: "Dra. Raquel Fernandes | Clínica de Estética Facial em Curitiba",
    description:
      "Procedimentos estéticos personalizados com foco em naturalidade, segurança e resultados elegantes. Agende sua avaliação.",
    keywords: [
      "clínica estética",
      "estética facial",
      "botox",
      "preenchimento facial",
      "bioestimuladores",
      "skinbooster",
      "harmonização facial",
      "Curitiba",
    ],
    canonical: "https://www.draraquelfernandes.com.br",
  
    ogImage: "/public/og-image.webp",
  
    locale: "pt_BR",
    siteName: "Clínica Dra. Raquel",
  
    author: "Dra. Raquel",
    
    business: {
      type: "MedicalBusiness",
      name: "Clínica Dra. Raquel Fernandes",
      phone: "+55 41 XXXXXXXX",
      email: "raquelfernandes@gmail.com",
      priceRange: "$$",
      logo: "/logo.webp",
      openingHours: [
        "Mo-Fr 08:00-18:00",
        "Sa 08:00-12:00",
      ],
    },
    address: {
      street: "",
      city: "Curitiba",
      state: "PR",
      postalCode: "",
      country: "BR",
    },
    sameAs: [
      "https://instagram.com/xxxxx",
      "https://facebook.com/xxxxx",
    ],
    robots: {
      index: true,
      follow: true,
    },
    branding: {
      favicon: "public/favicon.ico",
  
      appleTouchIcon: "public/apple-touch-icon.png",
  
      themeColor: "#F8F6F2",
    },
  },

  hero: {
    title: {
      normal: "Realce sua",
      highlight: "beleza",
      suffix: "com tratamentos personalizados.",
    },
    professionalName: "Raquel Fernandes",
    badge: "Estética Avançada",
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
    title: "Depoimentos",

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
    title: "Fale conosco!",

    description:
      "Descubra quais tratamentos são ideais para você e converse diretamente com nossa equipe.",

    buttonText: "Quero Agendar Minha Avaliação",

    contacts: 
      {
      phone: "+55 41 9956-4187",
      instagram: "https://instagram.com/clinica-estetica",
      email: "raquelfernandes@gmail.com",
    },
  },
};