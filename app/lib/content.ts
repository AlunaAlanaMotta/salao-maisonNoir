export const whatsappUrl =
  "https://wa.me/5541999999999?text=Oi%2C%20quero%20agendar%20meu%20horario%20na%20Maison%20Noir.";

export type Service = {
  name: string;
  description: string;
  price: string;
};

export type GalleryItem = {
  title: string;
  image: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const services: Service[] = [
  {
    name: "Corte & Finalização",
    description:
      "Cortes que respeitam seu formato de rosto, estilo de vida e personalidade.",
    price: "R$ 120",
  },
  {
    name: "Coloração Premium",
    description:
      "Tintura, mechas, balayage e técnicas exclusivas com produtos de alta performance.",
    price: "R$ 280",
  },
  {
    name: "Tratamento Capilar",
    description:
      "Reconstrução, hidratação e nutrição profunda para cabelos danificados ou ressecados.",
    price: "R$ 180",
  },
  {
    name: "Alisamento & Progressiva",
    description:
      "Técnicas de selagem, progressiva e botox capilar com resultado duradouro.",
    price: "R$ 320",
  },
];

export const gallery: GalleryItem[] = [
  {
    title: "Loiro luminoso com movimento",
    image:
      "https://images.pexels.com/photos/35267457/pexels-photo-35267457.jpeg?auto=compress&cs=tinysrgb&w=1100",
  },
  {
    title: "Corte polido com acabamento",
    image:
      "https://images.pexels.com/photos/29498301/pexels-photo-29498301.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    title: "Coloração premium em salão",
    image:
      "https://images.pexels.com/photos/36784935/pexels-photo-36784935.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    title: "Brilho de tratamento",
    image:
      "https://images.pexels.com/photos/9475729/pexels-photo-9475729.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    title: "Ondas com presença",
    image:
      "https://images.pexels.com/photos/11621973/pexels-photo-11621973.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    title: "Textura polida",
    image:
      "https://images.pexels.com/photos/6690791/pexels-photo-6690791.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "A Isabela entendeu exatamente o que eu queria antes mesmo de eu terminar de falar. O resultado foi além do que eu imaginava.",
    name: "Marina S.",
    role: "Advogada",
  },
  {
    quote:
      "Primeiro salão que me fez sentir que meu cabelo é uma extensão da minha personalidade, não só um visual. Nunca mais fui a outro lugar.",
    name: "Camila R.",
    role: "Designer",
  },
  {
    quote:
      "O atendimento é diferente de tudo que já vi. Ambiente incrível, profissional impecável e resultado que durou meses.",
    name: "Juliana M.",
    role: "Empresária",
  },
];
