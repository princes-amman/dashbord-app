export default function Card({ title, value, change }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow w-full">
      <p className="text-gray-500">{title}</p>
      <h2 className="text-2xl font-bold">{value}</h2>
      <span className={change > 0 ? "text-green-600" : "text-red-600"}>
        {change > 0 ? `+${change}%` : `${change}%`}
      </span>
    </div>
  );
}
