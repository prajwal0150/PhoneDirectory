export default function SearchBar({
  search,
  setSearch,
}) {
  return (
    <input
      type="text"
      placeholder="Search contacts..."
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
      className="
        w-96
        bg-gray-100
        rounded-lg
        px-4
        py-2
        text-sm
        outline-none
      "
    />
  );
}