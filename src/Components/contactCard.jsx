export default function ContactCard({ user, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-lg shadow p-4">

      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
          {user.FirstName[0]}
        </div>

        <div>
          <h2 className="font-semibold">
            {user.FirstName} {user.LastName}
          </h2>

          <p className="text-sm text-gray-500">
            {user.Email}
          </p>
        </div>
      </div>

      <div className="mt-3">
        <p className="text-gray-700">
          {user.Company}
        </p>

        <p className="text-sm text-gray-500">
          {user.Address}
        </p>
      </div>

      <div className="flex gap-2 mt-4">
        <button
          onClick={() => onEdit(user)}
          className="bg-yellow-500 text-white px-3 py-1 rounded"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(user.id)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}