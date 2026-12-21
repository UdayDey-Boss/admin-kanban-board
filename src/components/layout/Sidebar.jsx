import { Link } from "react-router-dom";
import { FaCheckSquare, FaHome, FaChevronDown } from "react-icons/fa";

function Sidebar(props) {
  const isOpen = props.isOpen;

  let sidebarClass =
    "bg-[#1a1a2e] text-gray-300 min-h-screen transition-all duration-300 flex flex-col ";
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
      <div className="p-6 flex items-center gap-3">
        <div className="bg-indigo-500 text-white p-2 rounded-lg text-xl">
          <FaCheckSquare />
        </div>
        <span className={"text-xl font-bold text-white " + textDisplay}>
          TaskFlow
        </span>
      </div>

      <div className="flex flex-col gap-2 px-3 mt-4 flex-1">
        <Link
          to="/"
          className="flex items-center gap-3 p-3 bg-indigo-600 text-white rounded-xl transition"
        >
          <FaHome className="text-lg" />
          <span className={textDisplay + " font-medium"}>Dashboard</span>
        </Link>
      </div>

      <div className="p-4 border-t border-gray-800 flex items-center gap-3 cursor-pointer hover:bg-gray-800 transition">
        <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold text-lg">
          U
        </div>
        <div className={textDisplay}>
          <p className="text-sm font-bold text-white">Uday</p>
          <p className="text-xs text-gray-400">Admin</p>
        </div>
        <FaChevronDown className={textDisplay + " ml-auto text-xs"} />
      </div>
    </div>
  );
}

export default Sidebar;
