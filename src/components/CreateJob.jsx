import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateJob = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const submit = (data) => {
    axios.post("http://localhost:8080/api/jobs/create", data, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
    .then(() => {
      alert("Job created successfully!");
      navigate("/jobs");
    })
    .catch((error) => {
      console.error("Job creation failed:", error);
      alert("Failed to create job. Please try again.");
    });
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white px-6">
      <div className="w-full max-w-md bg-gray-800/60 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-gray-700">
        <h1 className="text-3xl font-bold text-center bg-gradient-to-r from-green-400 via-emerald-400 to-teal-500 text-transparent bg-clip-text drop-shadow mb-6">
          Create Job
        </h1>

        <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-5">
          <div>
            <input
              {...register("title", { required: "Title is required" })}
              type="text"
              placeholder="Job Title"
              className="w-full px-4 py-3 rounded-lg bg-gray-900/60 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            {errors.title && <span className="text-red-400 text-sm">{errors.title.message}</span>}
          </div>

          <div>
            <input
              {...register("company", { required: "Company is required" })}
              type="text"
              placeholder="Company Name"
              className="w-full px-4 py-3 rounded-lg bg-gray-900/60 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            {errors.company && <span className="text-red-400 text-sm">{errors.company.message}</span>}
          </div>

          <div>
            <input
              {...register("location", { required: "Location is required" })}
              type="text"
              placeholder="Location"
              className="w-full px-4 py-3 rounded-lg bg-gray-900/60 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            {errors.location && <span className="text-red-400 text-sm">{errors.location.message}</span>}
          </div>

          <div>
            <textarea
              {...register("description")}
              placeholder="Job Description"
              rows="4"
              className="w-full px-4 py-3 rounded-lg bg-gray-900/60 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
            ></textarea>
          </div>

          <div>
            <input
              {...register("expiryDate")}
              type="date"
              className="w-full px-4 py-3 rounded-lg bg-gray-900/60 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <button type="submit" className="w-full bg-gradient-to-r from-green-500 to-teal-600 text-white font-semibold py-3 rounded-lg shadow-md hover:opacity-90 transition">
            Create Job
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateJob;
