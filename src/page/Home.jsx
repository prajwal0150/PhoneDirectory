import { useEffect, useState } from "react";
import API from "../service/api";
import ContactList from "../components/ContactList";
import ContactForm from "../components/ContactForm";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/Users");
      setUsers(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    try {
      await API.delete(`/Users/${id}`);
      fetchUsers();
    } catch (error) {
      console.log(error);
    }
  };

  const filteredUsers = users.filter((user) =>
    `${user.FirstName} ${user.LastName} ${user.Email || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-[#f7f8fc]">

      {/* Sidebar */}
      <div className="w-64 bg-white border-r flex flex-col">

        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b">
          <h1 className="text-blue-600 font-semibold text-lg">
            📞 Phone Directory
          </h1>
        </div>

        {/* Menu */}
        <div className="p-4 space-y-2">

          <div className="bg-blue-50 text-blue-600 rounded-lg px-4 py-3 flex items-center gap-3 cursor-pointer">
            <span>📇</span>
            <span>Contacts</span>
          </div>

          <div className="text-gray-600 hover:bg-gray-100 rounded-lg px-4 py-3 flex items-center gap-3 cursor-pointer">
            <span>🕒</span>
            <span>Recent</span>
          </div>

          <div className="text-gray-600 hover:bg-gray-100 rounded-lg px-4 py-3 flex items-center gap-3 cursor-pointer">
            <span>⭐</span>
            <span>Favorites</span>
          </div>

        </div>

        <div className="mt-auto p-4 text-xs text-gray-400">
          VERSION 1.0.0
        </div>

      </div>

      {/* Main Content */}
      <div className="flex-1">

        {/* Top Bar */}
        <div className="h-16 bg-white border-b flex items-center justify-between px-8">

          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          <div className="flex items-center gap-5">

            <button className="text-gray-500">
              🔔
            </button>

            <div className="w-8 h-8 rounded-full bg-gray-300"></div>

          </div>

        </div>

        {/* Page Content */}
        <div className="p-8">

          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            All Contacts
          </h2>

          <ContactList
            users={filteredUsers}
            onDelete={deleteUser}
            onEdit={(user) => {
              setEditingUser(user);
              setShowModal(true);
            }}
          />

        </div>

      </div>

      {/* Floating Add Button */}
      <button
        onClick={() => {
          setEditingUser(null);
          setShowModal(true);
        }}
        className="
          fixed
          bottom-6
          right-6
          w-14
          h-14
          rounded-full
          bg-blue-600
          hover:bg-blue-700
          text-white
          text-3xl
          shadow-lg
          flex
          items-center
          justify-center
        "
      >
        +
      </button>

      {/* Modal */}
      {showModal && (
        <ContactForm
          user={editingUser}
          refresh={fetchUsers}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}