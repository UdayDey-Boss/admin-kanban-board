function MetricCard(props) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col">
      <span className="text-gray-500 text-sm font-medium mb-2">
        {props.title}
      </span>
      <span className="text-3xl font-bold text-gray-800">{props.count}</span>
    </div>
  );
}

export default MetricCard;
