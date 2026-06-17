import ContactCard from "./ContactCard";

export default function ContactList({
  users,
  onDelete,
  onEdit,
}) {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {users.map((user) => (
        <ContactCard
          key={user.id}
          user={user}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}