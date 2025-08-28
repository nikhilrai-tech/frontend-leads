import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Header = () => {
  const [token, setToken] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedToken = sessionStorage.getItem("access_token");
    setToken(storedToken);
    console.log("Token:", storedToken);
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("access_token");
    setToken(null);
    navigate("/");
  };

  const isLoggedIn = !!sessionStorage.getItem("access_token");

  return (
    <nav className="bg-white p-4 text-[#2d327e]">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">SmallBigLeads</Link>
        <div className="space-x-4">
          {isLoggedIn ? (
            <button onClick={handleLogout} className="px-4 py-2 bg-red-400 font-bold text-[#2d327e] rounded-lg">Logout</button>
          ) : (
            <>
              <Link to="/login" className="px-4 py-2 bg-yellow-500 text-[#2d327e] font-bold rounded-lg">Login</Link>
              <Link to="/signup" className="px-4 py-2 bg-green-500 text-white font-bold rounded-lg">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Header;
