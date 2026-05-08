import { parentData } from "../../data/ParentData";

export default function DashboardCards() {

  const cards = [
    {
      title: "Attendance",
      value: parentData.attendance.percentage + "%",
      color: "text-green-600"
    },
    {
      title: "Homework Pending",
      value: parentData.homework.pending,
      color: "text-blue-600"
    },
    {
      title: "Fees Due",
      value: "₹" + parentData.fees.due,
      color: "text-red-600"
    },
    {
      title: "Upcoming Exams",
      value: parentData.exams.upcoming,
      color: "text-purple-600"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">

      {cards.map((card) => (

        <div
          key={card.title}
          className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
        >
          <p className="text-gray-500 text-sm">{card.title}</p>

          <h2 className={`text-2xl font-bold mt-2 ${card.color}`}>
            {card.value}
          </h2>

        </div>

      ))}

    </div>
  );
}