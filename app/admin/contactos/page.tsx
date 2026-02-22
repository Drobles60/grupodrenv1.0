import { fetchContacts } from "@/app/actions/contact-actions";
import { ContactsTable } from "@/components/admin/contacts-table";

export default async function AdminContactosPage() {
  const contacts = await fetchContacts();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground font-mono">
          Mensajes de contacto
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Gestiona los mensajes recibidos a traves del formulario de contacto.
        </p>
      </div>
      <ContactsTable initialContacts={contacts} />
    </div>
  );
}
