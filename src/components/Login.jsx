import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthProvider";

const Login = () => {
    const { token, setToken } = useAuth();
    const { userType, setUserType } = useAuth();
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();

  const submit = (data) => {
    axios
      .post("http://localhost:8080/api/auth/login", {
        username: data.username,
        password: data.password,
      })
      .then((response) => {
        console.log("Login successful:", response.data);
        localStorage.setItem("token", response.data.token);
        setUserType(response.data.userType);
        setToken(response.data.token);
        navigate("/jobs");
      })
      .catch((error) => {
        console.error("Login failed:", error);
        alert("Login failed. Please check your credentials.");
      });
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      <div className="w-full max-w-xs backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-8">
        <h1 className="text-4xl font-extrabold text-white text-center mb-8 tracking-tight drop-shadow-md">Welcome Back</h1>

        <form className="flex flex-col gap-6" onSubmit={handleSubmit(submit)}>
          <div className="flex flex-col gap-2">
            <input {...register("username", { required: "Username is required" })} type="text" placeholder="Username" className="bg-black/30 border border-gray-600 text-white rounded-lg px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"/>
            {errors.username && (<span className="text-red-400 text-sm">{errors.username.message}</span>)}
          </div>

          <div className="flex flex-col gap-2">
            <input {...register("password", { required: "Password is required" })} type="password" placeholder="Password" className="bg-black/30 border border-gray-600 text-white rounded-lg px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"/>
            {errors.password && (<span className="text-red-400 text-sm">{errors.password.message}</span>)}
          </div>

          <button type="submit" className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold rounded-lg px-4 py-3 transition transform hover:scale-[1.02] shadow-lg">Login</button>
        </form>

        <p className="text-gray-300 text-sm text-center mt-6">Don’t have an account?{" "}<Link to="/register" className="text-blue-400 hover:underline">Register</Link></p>
      </div>
    </div>
  );
};

export default Login;
