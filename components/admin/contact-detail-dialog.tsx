"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Eye,
  MessageCircleReply,
  Archive,
  Trash2,
  Building2,
  Mail,
  Phone,
  User,
  CalendarDays,
  Tag,
} from "lucide-react";
import { toast } from "sonner";
import type { ContactMessage } from "@/lib/contact-types";
import {
  changeContactStatus,
  deleteContactMessage,
} from "@/app/actions/contact-actions";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

const statusConfig: Record<
  string,
  { label: string; className: string }
> = {
  nuevo: {
    label: "Nuevo",
    className: "bg-[#3b82f6]/10 text-[#3b82f6] border-[#3b82f6]/20",
  },
  leido: {
    label: "Leido",
    className: "bg-muted text-muted-foreground border-border",
  },
  respondido: {
    label: "Respondido",
    className: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  },
  archivado: {
    label: "Archivado",
    className: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  },
};

function formatDateLong(iso: string): string {
  return new Date(iso).toLocaleDateString("es-MX", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

interface ContactDetailDialogProps {
  contact: ContactMessage | null;
  onClose: () => void;
}

export function ContactDetailDialog({
  contact,
  onClose,
}: ContactDetailDialogProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  if (!contact) return null;

  function handleStatusChange(status: "leido" | "respondido" | "archivado") {
    if (!contact) return;
    startTransition(async () => {
      const result = await changeContactStatus(contact.id, status);
      if (result.success) {
        toast.success(result.message);
        onClose();
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  }

  function handleDelete() {
    if (!contact) return;
    if (!window.confirm("Estas seguro de que deseas eliminar este mensaje? Esta accion no se puede deshacer.")) {
      return;
    }
    startTransition(async () => {
      const result = await deleteContactMessage(contact.id);
      if (result.success) {
        toast.success(result.message);
        onClose();
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  }

  const cfg = statusConfig[contact.estado] ?? statusConfig.nuevo;

  return (
    <Dialog open={!!contact} onOpenChange={() => onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <DialogTitle className="text-lg font-bold font-mono">
              Detalle del mensaje
            </DialogTitle>
            <Badge variant="outline" className={cfg.className}>
              {cfg.label}
            </Badge>
          </div>
          <DialogDescription className="sr-only">
            Informacion completa del mensaje de contacto
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-5">
          {/* Contact info grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <User className="mt-0.5 h-4 w-4 shrink-0 text-[#3b82f6]" />
              <div>
                <p className="text-xs text-muted-foreground">Nombre</p>
                <p className="text-sm font-medium text-foreground">
                  {contact.nombre}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#3b82f6]" />
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-sm font-medium text-foreground underline-offset-2 hover:underline"
                >
                  {contact.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#4ecdc4]" />
              <div>
                <p className="text-xs text-muted-foreground">Telefono</p>
                <a
                  href={`tel:${contact.telefono}`}
                  className="text-sm font-medium text-foreground underline-offset-2 hover:underline"
                >
                  {contact.telefono}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4ecdc4]" />
              <div>
                <p className="text-xs text-muted-foreground">Empresa</p>
                <p className="text-sm font-medium text-foreground">
                  {contact.empresa}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Tag className="mt-0.5 h-4 w-4 shrink-0 text-[#6366f1]" />
              <div>
                <p className="text-xs text-muted-foreground">Asunto</p>
                <p className="text-sm font-medium text-foreground">
                  {contact.asunto}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-[#6366f1]" />
              <div>
                <p className="text-xs text-muted-foreground">Recibido</p>
                <p className="text-sm font-medium text-foreground">
                  {formatDateLong(contact.createdAt)}
                </p>
              </div>
            </div>
          </div>

          {/* Message */}
          <div className="rounded-lg border border-border bg-muted/30 p-4">
            <p className="mb-2 text-xs font-medium text-muted-foreground">
              Mensaje
            </p>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
              {contact.mensaje}
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-2 border-t border-border pt-4">
            {contact.estado === "nuevo" && (
              <button
                disabled={isPending}
                onClick={() => handleStatusChange("leido")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary/80 disabled:opacity-50"
              >
                <Eye className="h-3.5 w-3.5" />
                Marcar como leido
              </button>
            )}
            {(contact.estado === "nuevo" || contact.estado === "leido") && (
              <button
                disabled={isPending}
                onClick={() => handleStatusChange("respondido")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-600 transition-colors hover:bg-emerald-500/20 disabled:opacity-50"
              >
                <MessageCircleReply className="h-3.5 w-3.5" />
                Marcar como respondido
              </button>
            )}
            {contact.estado !== "archivado" && (
              <button
                disabled={isPending}
                onClick={() => handleStatusChange("archivado")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-600 transition-colors hover:bg-amber-500/20 disabled:opacity-50"
              >
                <Archive className="h-3.5 w-3.5" />
                Archivar
              </button>
            )}
            <button
              disabled={isPending}
              onClick={handleDelete}
              className="inline-flex items-center gap-1.5 rounded-lg bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive transition-colors hover:bg-destructive/20 disabled:opacity-50 ml-auto"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Eliminar
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
