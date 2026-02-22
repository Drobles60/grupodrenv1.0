"use server";

import { revalidatePath } from "next/cache";
import { contactFormSchema } from "@/lib/contact-types";
import type { ContactStatus } from "@/lib/contact-types";
import {
  createContact,
  getContacts,
  getContactById,
  updateContactStatus,
  deleteContact,
} from "@/lib/contact-store";

export type ActionResult = {
  success: boolean;
  message: string;
};

export async function submitContactForm(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    nombre: formData.get("nombre"),
    email: formData.get("email"),
    telefono: formData.get("telefono"),
    empresa: formData.get("empresa"),
    asunto: formData.get("asunto"),
    mensaje: formData.get("mensaje"),
  };

  const result = contactFormSchema.safeParse(raw);

  if (!result.success) {
    const firstError = result.error.errors[0]?.message ?? "Datos invalidos";
    return { success: false, message: firstError };
  }

  try {
    createContact(result.data);
    revalidatePath("/admin/contactos");
    return {
      success: true,
      message: "Mensaje enviado correctamente. Nos pondremos en contacto contigo pronto.",
    };
  } catch {
    return {
      success: false,
      message: "Error al enviar el mensaje. Intentalo de nuevo.",
    };
  }
}

export async function fetchContacts() {
  return getContacts();
}

export async function fetchContactById(id: string) {
  return getContactById(id);
}

export async function changeContactStatus(
  id: string,
  estado: ContactStatus
): Promise<ActionResult> {
  try {
    const updated = updateContactStatus(id, estado);
    if (!updated) {
      return { success: false, message: "Mensaje no encontrado" };
    }
    revalidatePath("/admin/contactos");
    return { success: true, message: `Estado actualizado a "${estado}"` };
  } catch {
    return { success: false, message: "Error al actualizar el estado" };
  }
}

export async function deleteContactMessage(id: string): Promise<ActionResult> {
  try {
    const deleted = deleteContact(id);
    if (!deleted) {
      return { success: false, message: "Mensaje no encontrado" };
    }
    revalidatePath("/admin/contactos");
    return { success: true, message: "Mensaje eliminado correctamente" };
  } catch {
    return { success: false, message: "Error al eliminar el mensaje" };
  }
}
