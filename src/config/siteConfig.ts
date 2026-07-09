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
    };
  };
 
  hero: {
    title: {
      normal: string;
      highlight: string;
      suffix: string;
    };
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
    buttonText: string; 
    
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
    alt: string;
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
    buttonPhone: string;
    buttonInstagram: string;
    buttonMail: string;
    buttonDeveloper: string; 

    contacts: {
    phone: string;
    instagram: string;
    email: string;
    };

    developer: string;
  };
}

export const siteConfig: SiteConfig = {
  seo: {
    title: "Seu Nome Profissional | Sua Especialidade em Sua Cidade",
    description:
      "Landing Page premium para profissionais que desejam transmitir confiança, sofisticação e converter visitantes em novos pacientes.",
    keywords: [
      "sua especialidade",
      "procedimentos estéticos",
      "estética facial",
      "sua cidade",
      "clínica",
      "tratamentos",
    ],

    canonical: "https://www.seudominio.com.br",

    ogImage: "/og-image.webp",

    locale: "pt_BR",

    siteName: "Sua Clínica",

    author: "Seu Nome",

    business: {
      type: "MedicalBusiness",
      name: "Sua Clínica",
      phone: "+55 (00) 00000-0000",
      email: "contato@seudominio.com.br",
      priceRange: "$$",
      logo: "/logo.webp",
      openingHours: [
        "Mo-Fr 08:00-18:00",
        "Sa 08:00-12:00",
      ],
    },

    address: {
      street: "Sua Rua, 123",
      city: "Sua Cidade",
      state: "UF",
      postalCode: "00000-000",
      country: "BR",
    },

    sameAs: [
      "https://instagram.com/seuinstagram",
      "https://facebook.com/suapagina",
    ],

    robots: {
      index: true,
      follow: true,
    },

    branding: {
      favicon: "/favicon.ico",
      appleTouchIcon: "/apple-touch-icon.png",
      themeColor: "#F8F6F2",
    },
  },

  hero: {
    title: {
      normal: "Realce sua",
      highlight: "beleza",
      suffix: "com tratamentos personalizados.",
    },

    badge: "Sua Especialidade",

    subtitle:
      "Atendimento humanizado, tecnologia moderna e protocolos personalizados para valorizar sua beleza com segurança.",

    ctaText: "Agendar Avaliação",

    whatsappLink: "https://wa.me/5500000000000",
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
    buttonText: "Agendar avaliação deste serviço?",

    items: [
      {
        title: "Procedimento 01",
        description:
          "Descreva brevemente este procedimento e seus principais benefícios.",
        whatsappLink:
          "https://wa.me/5500000000000?text=Ol%C3%A1%21%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.",
      },
      {
        title: "Procedimento 02",
        description:
          "Descreva brevemente este procedimento e seus principais benefícios.",
        whatsappLink:
          "https://wa.me/5500000000000?text=Ol%C3%A1%21%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.",
      },
      {
        title: "Procedimento 03",
        description:
          "Descreva brevemente este procedimento e seus principais benefícios.",
        whatsappLink:
          "https://wa.me/5500000000000?text=Ol%C3%A1%21%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.",
      },
      {
        title: "Procedimento 04",
        description:
          "Descreva brevemente este procedimento e seus principais benefícios.",
        whatsappLink:
          "https://wa.me/5500000000000?text=Ol%C3%A1%21%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.",
      },
    ],
  },

  about: {
    title: "Cuidar da autoestima vai além da estética.",

    description:
      "Conte aqui a história do profissional, sua filosofia de atendimento e o compromisso com cada paciente.",

    image: "assets/about/Professional_Pic.webp",
    alt: "Foto da profissional"
  },

  beforeAfter: {
    title: "Resultados",

    description:
      "Apresente comparativos reais dos tratamentos realizados.",

    items: [
      {
        title: "Caso Clínico 01",

        before: {
          image: "assets/socialproof/Before_1.webp",
          alt: "Resultado antes do procedimento",
        },

        after: {
          image: "assets/socialproof/After_1.webp",
          alt: "Resultado após o procedimento",
        },
      },
      {
        title: "Caso Clínico 02",

        before: {
          image: "assets/socialproof/Before_2.webp",
          alt: "Resultado antes do procedimento",
        },

        after: {
          image: "assets/socialproof/After_2.webp",
          alt: "Resultado após o procedimento",
        },
      },
    ],
  },

  testimonials: {
    title: "Depoimentos",

    items: [
      {
        name: "Nome da Paciente",
        text: "Seu depoimento será exibido aqui.",
        rating: 5,
      },
      {
        name: "Nome da Paciente",
        text: "Seu depoimento será exibido aqui.",
        rating: 5,
      },
      {
        name: "Nome da Paciente",
        text: "Seu depoimento será exibido aqui.",
        rating: 5,
      },
    ],
  },

  faq: {
    title: "Perguntas Frequentes",

    items: [
      {
        question: "Pergunta Frequente 01",
        answer: "Resposta da pergunta frequente.",
      },
      {
        question: "Pergunta Frequente 02",
        answer: "Resposta da pergunta frequente.",
      },
      {
        question: "Pergunta Frequente 03",
        answer: "Resposta da pergunta frequente."
      }
    ],
  },

  ctaFinal: {
    title: "Agende sua avaliação",

    description:
      "Entre em contato e descubra o tratamento ideal para você.",

    buttonText: "Agendar uma avaliação no WhatsApp.",
    buttonPhone: "Clique para ligar para o telefone.",
    buttonInstagram: "Clique para abrir o Instagram.",
    buttonMail: "Clique para mandar um E-mail.",
    buttonDeveloper: "Clique para acessar a página do Desenvolvedor do site.",

    contacts: {
      phone: "+55 (00) 00000-0000",
      instagram: "https://instagram.com/seuinstagram",
      email: "contato@seudominio.com.br",
    },
    developer: "https://instagram.com/meuinstagram"
  },
};