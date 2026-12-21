import { FaCheckCircle, FaSpinner, FaListUl } from "react-icons/fa";

function MetricCard(props) {
  let bgClass = "bg-indigo-50";
  let textClass = "text-indigo-600";
  let icon = <FaListUl />;

  if (props.title === "In Progress") {
    bgClass = "bg-blue-50";
    textClass = "text-blue-600";
    icon = <FaSpinner />;
  }
  if (props.title === "Completed") {
    bgClass = "bg-green-50";
    textClass = "text-green-600";
    icon = <FaCheckCircle />;
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-5">
      <div className={bgClass + " " + textClass + " text-2xl p-4 rounded-xl"}>
        {icon}
      </div>
      <div>
        <span className="text-gray-500 text-sm font-medium">{props.title}</span>
        <div className="flex items-end gap-2">
          <span className="text-3xl font-bold text-gray-800">
            {props.count}
          </span>
        </div>
      </div>
    </div>
  );
}

export default MetricCard;
