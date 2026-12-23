
import { ListTodo, CheckCircle2, Clock } from "lucide-react";

function Stats({ total, completed, pending }) {
  const stats = [
    {
      label: "Total Tasks",
      value: total,
      icon: ListTodo,
      color: "stat-red"
    },
    {
      label: "Completed",
      value: completed,
      icon: CheckCircle2,
      color: "stat-green"
    },
    {
      label: "Remaining",
      value: pending,
      icon: Clock,
      color: "stat-peach"
    }
  ];

  return (
    <section className="stats-grid">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div className={`stat-card ${stat.color}`} key={stat.label}>
            <div className="stat-icon">
              <Icon size={21} />
            </div>

            <h2>{stat.value}</h2>
            <p>{stat.label}</p>
          </div>
        );
      })}
    </section>
  );
}

export default Stats;
