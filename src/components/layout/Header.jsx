function Header(props) {
  const onToggleSidebar = props.onToggleSidebar;

  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 shadow-sm">
      <div className="flex items-center gap-4">
        <button
          onClick={function () {
            onToggleSidebar();
          }}
          className="text-gray-600 hover:text-gray-900 text-2xl focus:outline-none"
        >
          ☰
        </button>
        <h2 className="text-lg font-semibold text-gray-800">
          Project Management
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <div className="h-8 w-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
          U
        </div>
      </div>
    </header>
  );
}

export default Header;
