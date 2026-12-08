import { useQuery } from "@tanstack/react-query";
import { getTasks } from "../api/mockApi";
import MetricCard from "../components/kanban/MetricCard";

function DashboardPage() {
  const tasksQuery = useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });

  let content = null;

  if (tasksQuery.isLoading === true) {
    content = <p className="text-gray-500">Loading dashboard...</p>;
  }

  if (tasksQuery.isSuccess === true) {
    let tasks = tasksQuery.data;

    let inProgressCount = 0;
    let doneCount = 0;

    for (let i = 0; i < tasks.length; i++) {
      if (tasks[i].status === "inprogress") {
        inProgressCount = inProgressCount + 1;
      }
      if (tasks[i].status === "done") {
        doneCount = doneCount + 1;
      }
    }

    content = (
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Dashboard Overview
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <MetricCard title="Total Tasks" count={tasks.length} />
          <MetricCard title="In Progress" count={inProgressCount} />
          <MetricCard title="Completed" count={doneCount} />
        </div>
      </div>
    );
  }

  return <div>{content}</div>;
}

export default DashboardPage;
