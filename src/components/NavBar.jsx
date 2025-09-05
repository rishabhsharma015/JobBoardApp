import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthProvider";

const NavBar = () => {
  const { token, setToken, userType, setUserType } = useAuth();
  const navigate = useNavigate();

  const logout = () => {
    setToken(null);
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gray-900/70 backdrop-blur-md shadow-lg border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 text-transparent bg-clip-text drop-shadow-sm">
          Job Board
        </h1>

        <div className="flex items-center gap-4">
          <NavLink
            to="/jobs"
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg transition ${
                isActive
                  ? "text-white bg-blue-600"
                  : "text-gray-300 hover:text-white hover:bg-gray-800"
              }`
            }
          >
            Jobs
          </NavLink>

          {token ? (
            <button
              onClick={logout}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 to-rose-600 text-white hover:opacity-90 transition"
            >
              Logout
            </button>
          ) : (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg transition ${
                    isActive
                      ? "text-white bg-blue-600"
                      : "text-gray-300 hover:text-white hover:bg-gray-800"
                  }`
                }
              >
                Login
              </NavLink>

              <NavLink
                to="/register"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg transition ${
                    isActive
                      ? "text-white bg-green-600"
                      : "text-gray-300 hover:text-white hover:bg-gray-800"
                  }`
                }
              >
                Register
              </NavLink>
            </>
          )}

          {
            token && userType === 'COMPANY' && (
              <NavLink
                to="/create-job"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg transition ${
                    isActive
                      ? "text-white bg-blue-600"
                      : "text-gray-300 hover:text-white hover:bg-gray-800"
                  }`
                }
              >
                Create Job
              </NavLink>
            )
          }
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
