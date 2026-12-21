import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../api/supabaseClient";

function Header(props) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const navigate = useNavigate();

  useEffect(function () {
    supabase.auth.getUser().then(function (response) {
      if (response.data.user) {
        setUserEmail(response.data.user.email);
      }
    });
  }, []);

  function toggleProfile() {
    if (showProfileMenu === false) {
      setShowProfileMenu(true);
    } else {
      setShowProfileMenu(false);
    }
  }

  function handleLogout() {
    supabase.auth.signOut().then(function () {
      alert("Logged out successfully!");
      navigate("/login");
      window.location.reload();
    });
  }

  let firstLetter = "U";
  if (userEmail !== "") {
    firstLetter = userEmail.charAt(0).toUpperCase();
  }

  let profileDropdown = null;
  if (showProfileMenu === true) {
    profileDropdown = (
      <div className="absolute right-0 top-14 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg py-2 z-50">
        <div className="px-4 py-2 border-b border-gray-100 mb-1">
          <p className="text-sm font-bold text-gray-800">{userEmail}</p>
          <p className="text-xs text-gray-500">Admin</p>
        </div>
        <button
          onClick={handleLogout}
          className="w-full text-left px-4 py-2 hover:bg-red-50 text-sm text-red-600 font-medium"
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <header className="bg-white h-20 flex items-center justify-between px-8 border-b border-gray-100">
      <div className="flex items-center gap-6">
        <button
          onClick={props.onToggleSidebar}
          className="text-gray-500 hover:text-indigo-600 text-xl"
        >
          ☰
        </button>
        <h2 className="text-lg font-bold text-gray-800">Project Management</h2>
      </div>
      <div className="flex items-center gap-6 relative">
        <button
          onClick={toggleProfile}
          className="flex items-center gap-2 focus:outline-none"
        >
          <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-lg">
            {firstLetter}
          </div>
        </button>
        {profileDropdown}
      </div>
    </header>
  );
}

export default Header;
