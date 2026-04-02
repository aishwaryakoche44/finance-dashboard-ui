export default function Sidebar({ setPage }) {
  const links = [
    { name: "Dashboard", value: "dashboard" },
    { name: "Reports", value: "reports" },
    { name: "Settings", value: "settings" },
  ];

  return (
    <aside className="w-60 bg-white border-r shadow-sm p-5 hidden md:block">
      <ul className="space-y-5">
        {links.map((item) => (
          <li key={item.value}>
            <button
              onClick={() => setPage(item.value)}
              className="text-lg font-medium hover:text-blue-600"
            >
              {item.name}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}