import { z } from "zod";

export const contactStatuses = ["nuevo", "leido", "respondido", "archivado"] as const;
export type ContactStatus = (typeof contactStatuses)[number];

export interface ContactMessage {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  empresa: string;
  asunto: string;
  mensaje: string;
  estado: ContactStatus;
  createdAt: string;
}

export const contactFormSchema = z.object({
  nombre: z
    .string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(100, "El nombre es demasiado largo"),
  email: z.string().email("Introduce un correo valido"),
  telefono: z
    .string()
    .min(7, "El telefono debe tener al menos 7 digitos")
    .max(20, "El telefono es demasiado largo")
    .regex(/^[+\d\s()-]+$/, "Formato de telefono invalido"),
  empresa: z
    .string()
    .min(2, "El nombre de empresa debe tener al menos 2 caracteres")
    .max(150, "El nombre de empresa es demasiado largo"),
  asunto: z.enum(
    [
      "Prueba gratis",
      "Facturacion electronica",
      "Factura POS",
      "Inventario y compras",
      "Soporte tecnico",
      "Planes y precios",
      "Otro",
    ],
    { errorMap: () => ({ message: "Selecciona un asunto" }) }
  ),
  mensaje: z
    .string()
    .min(10, "El mensaje debe tener al menos 10 caracteres")
    .max(2000, "El mensaje es demasiado largo"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const asuntoOptions = [
  "Prueba gratis",
  "Facturacion electronica",
  "Factura POS",
  "Inventario y compras",
  "Soporte tecnico",
  "Planes y precios",
  "Otro",
] as const;
