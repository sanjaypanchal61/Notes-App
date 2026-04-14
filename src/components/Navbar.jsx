import { useNavigate } from "react-router-dom";
import { auth } from "../firebase/firebaseConfig";
import { ADMIN_EMAIL } from "../utils/adminConfig";

const Navbar = ({ setSearch, darkMode, setDarkMode, handleLogout }) => {

  const navigate = useNavigate();

  return (
    <div className="bg-purple-400 flex justify-between items-center p-3 rounded shadow-md">

      <h1 className="text-2xl font-bold text-white">My Notes</h1>

      <input
        type="text"
        placeholder="🔍 Search..."
        className="border p-2 rounded w-1/3 outline-none"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="flex gap-3 items-center">

        <button 
          onClick={() => navigate("/dashboard")}
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          Dashboard
        </button>

        {/* ADMIN BUTTON */}
        {auth.currentUser?.email === ADMIN_EMAIL && (
          <button 
            onClick={() => navigate("/admin")}
            className="bg-black text-white px-3 py-1 rounded"
          >
            Admin
          </button>
        )}

        <button onClick={() => setDarkMode(!darkMode)} className="text-xl">
          🌙
        </button>

        <button onClick={handleLogout} className="bg-red-500 text-white px-3 py-1 rounded">
          Logout
        </button>

      </div>
    </div>
  );
};

export default Navbar;