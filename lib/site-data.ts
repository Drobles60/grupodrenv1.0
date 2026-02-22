export const siteConfig = {
  name: "Grupo Odren",
  description:
    "Soluciones tecnologicas de vanguardia para impulsar tu negocio al siguiente nivel. Seguro, escalable y facil de usar.",
  contactEmail: "contacto@grupoodren.com",
  contactPhone: "+57 320-4359-590",
  website: "grupoodren.com",
  navLinks: [
    { label: "Inicio", href: "#hero" },
    { label: "Soluciones", href: "#features" },
    { label: "Tecnologia", href: "#technology" },
    { label: "Contacto", href: "#contacto" },
  ],
} as const;

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export const features: Feature[] = [
  {
    title: "Automatizacion Inteligente",
    description:
      "Automatiza procesos complejos con flujos de trabajo inteligentes que se adaptan a las necesidades de tu empresa.",
    icon: "Zap",
  },
  {
    title: "Analisis de Datos",
    description:
      "Dashboards en tiempo real y reportes avanzados que transforman tus datos en decisiones estrategicas.",
    icon: "BarChart3",
  },
  {
    title: "Infraestructura Cloud",
    description:
      "Infraestructura cloud de alta disponibilidad, escalable y segura para tus aplicaciones criticas.",
    icon: "Cloud",
  },
  {
    title: "Integraciones API",
    description:
      "Conecta todos tus sistemas con nuestras APIs robustas y documentacion clara para desarrolladores.",
    icon: "Link",
  },
  {
    title: "Seguridad Avanzada",
    description:
      "Proteccion de datos con encriptacion de extremo a extremo, auditorias y cumplimiento normativo.",
    icon: "Shield",
  },
  {
    title: "Soporte Dedicado",
    description:
      "Equipo de expertos disponible 24/7 para acompanarte en cada etapa de tu transformacion digital.",
    icon: "Headphones",
  },
];

export const techStats = [
  { value: "99.9%", label: "Disponibilidad garantizada" },
  { value: "+200", label: "Empresas confian en nosotros" },
  { value: "10x", label: "Mas rapido que la competencia" },
  { value: "24/7", label: "Soporte y acompanamiento" },
];

export const footerLinks = {
  soluciones: [
    { label: "Automatizacion", href: "#features" },
    { label: "Analisis de datos", href: "#features" },
    { label: "Infraestructura cloud", href: "#features" },
    { label: "Integraciones", href: "#features" },
  ],
  empresa: [
    { label: "Sobre nosotros", href: "#technology" },
    { label: "Blog", href: "#" },
    { label: "Carreras", href: "#" },
    { label: "Contacto", href: "#contacto" },
  ],
  legal: [
    { label: "Privacidad", href: "#" },
    { label: "Terminos", href: "#" },
    { label: "Cookies", href: "#" },
  ],
} as const;
