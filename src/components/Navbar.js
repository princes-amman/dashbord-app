export default function Navbar() {
  return (
    <div className="h-16 bg-white shadow flex items-center justify-between px-6">
      <input
        type="text"
        placeholder="Search..."
        className="border px-3 py-1 rounded w-1/3"
      />
      <div className="flex items-center gap-4">
        <button>🔔</button>
        <img
          src="https://flagcdn.com/w40/pk.png"  // Pakistan flag
          alt="Pakistan Flag"
          className="w-10 h-10 rounded-full"
        />
        <img
  src="/images/avatar.png"  // put your avatar image inside public/images/
  alt="User Avatar"
  className="w-10 h-10 rounded-full"
/>git init

      </div>
    </div>
  );
}
