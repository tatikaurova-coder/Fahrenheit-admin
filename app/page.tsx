import Sidebar from "@/components/layout/Sidebar";

export default function Home() {
  const cards = [
    { title: "Today's Guests", value: "128" },
    { title: "Reservations", value: "46" },
    { title: "Revenue", value: "฿185,400" },
    { title: "Memberships", value: "74" },
  ];

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <main className="flex-1 p-10">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl font-bold">Dashboard</h1>
            <p className="text-gray-500">
              Welcome to Fahrenheit Admin Panel
            </p>
          </div>

          <button className="bg-slate-900 text-white px-5 py-3 rounded-xl">
            + New Reservation
          </button>
        </div>

        <div className="grid grid-cols-4 gap-6 mb-10">
          {cards.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-2xl shadow p-6"
            >
              <p className="text-gray-500">{card.title}</p>

              <h2 className="text-3xl font-bold mt-3">
                {card.value}
              </h2>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-semibold mb-5">
              Today's Reservations
            </h2>

            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-500">
                  <th>Guest</th>
                  <th>Time</th>
                  <th>Experience</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-t">
                  <td>John Smith</td>
                  <td>10:00</td>
                  <td>Day Pass</td>
                </tr>

                <tr className="border-t">
                  <td>Anna Lee</td>
                  <td>13:30</td>
                  <td>Spa Package</td>
                </tr>

                <tr className="border-t">
                  <td>David Brown</td>
                  <td>18:00</td>
                  <td>Yoga Class</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-semibold mb-5">
              Revenue Today
            </h2>

            <div className="h-72 flex items-center justify-center text-gray-400 text-2xl">
              Chart Coming Soon
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
