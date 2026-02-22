"use client";

import { useState, useMemo } from "react";
import { Search, Inbox } from "lucide-react";
import type { ContactMessage, ContactStatus } from "@/lib/contact-types";
import { contactStatuses } from "@/lib/contact-types";
import { ContactDetailDialog } from "./contact-detail-dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const statusConfig: Record<
  ContactStatus,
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

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("es-MX", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

interface ContactsTableProps {
  initialContacts: ContactMessage[];
}

export function ContactsTable({ initialContacts }: ContactsTableProps) {
  const [contacts] = useState(initialContacts);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<ContactStatus | "todos">(
    "todos"
  );
  const [selectedContact, setSelectedContact] = useState<ContactMessage | null>(
    null
  );

  const filtered = useMemo(() => {
    let result = contacts;
    if (filterStatus !== "todos") {
      result = result.filter((c: ContactMessage) => c.estado === filterStatus);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (c: ContactMessage) =>
          c.nombre.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.empresa.toLowerCase().includes(q) ||
          c.asunto.toLowerCase().includes(q)
      );
    }
    return result;
  }, [contacts, filterStatus, search]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { todos: contacts.length };
    for (const s of contactStatuses) {
      map[s] = contacts.filter((c: ContactMessage) => c.estado === s).length;
    }
    return map;
  }, [contacts]);

  return (
    <div>
      {/* Filters */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilterStatus("todos")}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              filterStatus === "todos"
                ? "bg-foreground text-background"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            Todos ({counts.todos})
          </button>
          {contactStatuses.map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                filterStatus === s
                  ? "bg-foreground text-background"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {statusConfig[s].label} ({counts[s]})
            </button>
          ))}
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nombre, email, empresa..."
            className="h-10 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/20 transition-colors sm:w-72"
          />
        </div>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-20 text-center">
          <Inbox className="mb-4 h-12 w-12 text-muted-foreground/40" />
          <p className="text-sm font-medium text-muted-foreground">
            {contacts.length === 0
              ? "Aun no hay mensajes de contacto"
              : "No se encontraron resultados"}
          </p>
          <p className="mt-1 text-xs text-muted-foreground/60">
            {contacts.length === 0
              ? "Los mensajes enviados desde el formulario apareceran aqui."
              : "Intenta con otros terminos de busqueda o filtros."}
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead className="font-semibold">Nombre</TableHead>
                <TableHead className="font-semibold">Email</TableHead>
                <TableHead className="hidden font-semibold md:table-cell">
                  Empresa
                </TableHead>
                <TableHead className="hidden font-semibold lg:table-cell">
                  Asunto
                </TableHead>
                <TableHead className="font-semibold">Estado</TableHead>
                <TableHead className="hidden font-semibold sm:table-cell">
                  Fecha
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((contact: ContactMessage) => (
                <TableRow
                  key={contact.id}
                  onClick={() => setSelectedContact(contact)}
                  className={`cursor-pointer transition-colors hover:bg-muted/40 ${
                    contact.estado === "nuevo" ? "font-medium" : ""
                  }`}
                >
                  <TableCell className="max-w-35 truncate">
                    {contact.nombre}
                  </TableCell>
                  <TableCell className="max-w-45 truncate text-muted-foreground">
                    {contact.email}
                  </TableCell>
                  <TableCell className="hidden max-w-35 truncate text-muted-foreground md:table-cell">
                    {contact.empresa}
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground lg:table-cell">
                    {contact.asunto}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={statusConfig[contact.estado as ContactStatus].className}
                    >
                      {statusConfig[contact.estado as ContactStatus].label}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden whitespace-nowrap text-xs text-muted-foreground sm:table-cell">
                    {formatDate(contact.createdAt)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <ContactDetailDialog
        contact={selectedContact}
        onClose={() => setSelectedContact(null)}
      />
    </div>
  );
}
