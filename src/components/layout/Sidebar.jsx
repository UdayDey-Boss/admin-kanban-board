import { Link } from "react-router-dom";

function Sidebar(props) {
  const isOpen = props.isOpen;

  let sidebarClass =
    "bg-gray-900 text-white min-h-screen transition-all duration-300 ";

  if (isOpen === true) {
    sidebarClass = sidebarClass + "w-64";
  } else {
    sidebarClass = sidebarClass + "w-20";
  }

  let textDisplay = "block";
  if (isOpen === false) {
    textDisplay = "hidden";
  }

  return (
    <div className={sidebarClass}>
      <div className="p-4 flex items-center justify-center border-b border-gray-800 h-16">
        <span className="text-2xl font-bold text-blue-400">A</span>
        <span className={"text-xl font-bold ml-2 " + textDisplay}>
          AdminPanel
        </span>
      </div>

      <div className="flex flex-col gap-2 p-4">
        <Link
          to="/"
          className="flex items-center gap-3 p-3 rounded hover:bg-gray-800 transition"
        >
          <span className="text-xl">📊</span>
          <span className={textDisplay}>Dashboard</span>
        </Link>

        <Link
          to="/board"
          className="flex items-center gap-3 p-3 rounded hover:bg-gray-800 transition"
        >
          <span className="text-xl">📋</span>
          <span className={textDisplay}>Kanban Board</span>
        </Link>
      </div>
    </div>
  );
}

export default Sidebar;
