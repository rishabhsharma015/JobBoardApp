import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const { handleSubmit, register, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const submit = (data) => {
    axios.post("http://localhost:8080/api/auth/register", {
      username: data.username,
      email: data.email,
      password: data.password,
      type: data.type, // 👈 backend ko bhejna
    })
    .then((response) => {
      console.log("Registration successful:", response.data);
      alert("Account created successfully! You can now login.");
      navigate("/login");
    })
    .catch((error) => {
      console.error("Registration failed:", error);
      alert("Registration failed. Please try again.");
    });
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      <div className="w-full max-w-xs backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-8">
        <h1 className="text-4xl font-extrabold text-white text-center mb-8 tracking-tight drop-shadow-md">
          Create Account
        </h1>

        <form className="flex flex-col gap-6" onSubmit={handleSubmit(submit)}>
          <div className="flex flex-col gap-2">
            <input
              {...register("username", { required: "Username is required" })}
              type="text"
              placeholder="Username"
              className="bg-black/30 border border-gray-600 text-white rounded-lg px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            />
            {errors.username && (
              <span className="text-red-400 text-sm">{errors.username.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <input
              {...register("email", { required: "Email is required" })}
              type="email"
              placeholder="Email"
              className="bg-black/30 border border-gray-600 text-white rounded-lg px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            />
            {errors.email && (
              <span className="text-red-400 text-sm">{errors.email.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <input
              {...register("password", { required: "Password is required" })}
              type="password"
              placeholder="Password"
              className="bg-black/30 border border-gray-600 text-white rounded-lg px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            />
            {errors.password && (
              <span className="text-red-400 text-sm">{errors.password.message}</span>
            )}
          </div>

          {/* 👇 New Dropdown for user type */}
          <div className="flex flex-col gap-2">
            <select
              {...register("type", { required: "Please select a type" })}
              className="bg-black/30 border border-gray-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            >
              <option value="">Select Role</option>
              <option value="APPLICANT">Applicant</option>
              <option value="COMPANY">Company</option>
            </select>
            {errors.type && (
              <span className="text-red-400 text-sm">{errors.type.message}</span>
            )}
          </div>

          <button
            type="submit"
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold rounded-lg px-4 py-3 transition transform hover:scale-[1.02] shadow-lg"
          >
            Register
          </button>
        </form>

        <p className="text-gray-300 text-sm text-center mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-pink-400 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
