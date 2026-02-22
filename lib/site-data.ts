export const siteConfig = {
  name: "Grupo Odren",
  product: "+Control",
  productTagline: "Sistema de Facturacion",
  description:
    "Toda la gestion administrativa, operativa y financiera en un solo lugar. Seguro, facil de usar y 10 veces mas rapido.",
  contactEmail: "contacto@mascontrol.com.co",
  contactPhone: "+57 320-4359-590",
  website: "mascontrol.com.co",
  navLinks: [
    { label: "Inicio", href: "#hero" },
    { label: "Modulos", href: "#features" },
    { label: "Conoce +Control", href: "#technology" },
    { label: "Precios", href: "#precios" },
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
    title: "Facturacion Electronica",
    description:
      "Genera facturas electronicas validas ante la DIAN de forma rapida, segura y sin complicaciones.",
    icon: "FileText",
  },
  {
    title: "Factura POS",
    description:
      "Emite facturas POS desde cualquier punto de venta con agilidad y cumplimiento normativo.",
    icon: "Monitor",
  },
  {
    title: "Documento Soporte Electronico",
    description:
      "Crea documentos soporte electronicos para compras a proveedores no obligados a facturar.",
    icon: "FileCheck",
  },
  {
    title: "Acuse Radian",
    description:
      "Gestiona los acuses de recibo y eventos RADIAN de la DIAN de manera automatizada.",
    icon: "CheckSquare",
  },
  {
    title: "Inventario",
    description:
      "Controla entradas, salidas y existencias de tus productos en tiempo real desde cualquier dispositivo.",
    icon: "Package",
  },
  {
    title: "Compras",
    description:
      "Registra y gestiona todas las compras de tu empresa, manteniendo tus cuentas claras y organizadas.",
    icon: "ShoppingCart",
  },
  {
    title: "Gastos",
    description:
      "Registra y categoriza todos los gastos operativos para un control financiero completo.",
    icon: "Wallet",
  },
  {
    title: "Usuarios y Permisos",
    description:
      "Administra multiples usuarios con roles y permisos personalizados para cada area de tu empresa.",
    icon: "Users",
  },
];

export const techStats = [
  { value: "10x", label: "Mas rapido que otros sistemas" },
  { value: "+5K", label: "Empresas confian en nosotros" },
  { value: "99.9%", label: "Disponibilidad garantizada" },
  { value: "24/7", label: "Soporte y acompanamiento" },
];

export const footerLinks = {
  producto: [
    { label: "Facturacion Electronica", href: "#features" },
    { label: "Factura POS", href: "#features" },
    { label: "Inventario", href: "#features" },
    { label: "Precios", href: "#precios" },
  ],
  empresa: [
    { label: "Conoce +Control", href: "#technology" },
    { label: "Prueba Gratis", href: "#contacto" },
    { label: "Escuela", href: "#" },
    { label: "Contacto", href: "#contacto" },
  ],
  legal: [
    { label: "Privacidad", href: "#" },
    { label: "Terminos", href: "#" },
    { label: "Cookies", href: "#" },
  ],
} as const;
