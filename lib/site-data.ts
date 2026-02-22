export const siteConfig = {
  name: "Grupo Odren",
  description:
    "Soluciones tecnologicas de vanguardia para impulsar tu negocio al siguiente nivel.",
  navLinks: [
    { label: "Inicio", href: "#hero" },
    { label: "Funcionalidades", href: "#features" },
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
      "Optimiza tus flujos de trabajo con inteligencia artificial que aprende y se adapta a tu negocio.",
    icon: "Zap",
  },
  {
    title: "Analisis en Tiempo Real",
    description:
      "Visualiza metricas clave al instante con dashboards interactivos y reportes personalizados.",
    icon: "BarChart3",
  },
  {
    title: "Seguridad Avanzada",
    description:
      "Proteccion de datos de nivel empresarial con cifrado de extremo a extremo y cumplimiento normativo.",
    icon: "Shield",
  },
  {
    title: "Escalabilidad Total",
    description:
      "Infraestructura en la nube que crece contigo, desde startups hasta grandes corporaciones.",
    icon: "Layers",
  },
  {
    title: "Integraciones Sin Limites",
    description:
      "Conecta con mas de 200 herramientas y plataformas sin fricciones ni configuraciones complejas.",
    icon: "Plug",
  },
  {
    title: "Soporte 24/7",
    description:
      "Equipo de expertos disponible las 24 horas para asegurar la continuidad de tu operacion.",
    icon: "Headphones",
  },
];

export const techStats = [
  { value: "99.9%", label: "Uptime garantizado" },
  { value: "+200", label: "Integraciones disponibles" },
  { value: "50ms", label: "Tiempo de respuesta" },
  { value: "+10K", label: "Empresas confian en nosotros" },
];

export const footerLinks = {
  producto: [
    { label: "Funcionalidades", href: "#features" },
    { label: "Precios", href: "#" },
    { label: "Integraciones", href: "#" },
    { label: "Changelog", href: "#" },
  ],
  empresa: [
    { label: "Nosotros", href: "#technology" },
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
