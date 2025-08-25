import Card from "./Card";

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card title="Orders" value="1,587" change={11} />
        <Card title="Revenue" value="$46,782" change={-29} />
        <Card title="Average Price" value="$15.9" change={0} />
        <Card title="Products Sold" value="1,890" change={89} />
      </div>

      {/* Charts Placeholder */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow">📈 Total Revenue Chart</div>
        <div className="bg-white p-6 rounded-2xl shadow">📊 Statistics Chart</div>
        <div className="bg-white p-6 rounded-2xl shadow">🥧 Daily Sales Chart</div>
      </div>
    </div>
  );
}
