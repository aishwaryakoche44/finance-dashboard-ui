export default function Dashboard({ role }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      <div className="bg-white p-6 rounded shadow-sm">
        <p className="text-gray-600">Total Balance</p>
        <h2 className="text-3xl font-bold mt-2">₹82,500</h2>
      </div>

      <div className="bg-white p-6 rounded shadow-sm">
        <p className="text-gray-600">Monthly Income</p>
        <h2 className="text-3xl font-bold mt-2">₹25,000</h2>
      </div>

      {role === "admin" && (
        <div className="bg-blue-50 border border-blue-200 p-6 rounded shadow-sm">
          <p className="text-blue-700 font-medium">Admin Insights</p>
          <p className="text-sm text-blue-600 mt-2">
            Additional analytics available for admin users.
          </p>
        </div>
      )}

    </div>
  );
}