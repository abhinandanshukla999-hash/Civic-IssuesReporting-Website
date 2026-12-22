
import React, { useState } from "react";
import Home from "./Home";
import Footer from "./Footer";
import axios from "axios";
import Spinner from "./Spinner";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });


  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(true);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));


    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    let newError = {};



    if (!formData.email) {
      newError.email = "Email is required";
    } else if (!formData.email.includes("@")) {
      newError.email = "Enter a valid email";
    }

    if (!formData.password) {
      newError.password = "Password is required";
    } else if (formData.password.length < 8) {
      newError.password = "Password must be at least 8 characters";
    }

    setErrors(newError);

    if (Object.keys(newError).length > 0) {
      return;
    }



    if (Object.keys(newError).length === 0) {
      if (loading) {
        navigate("/Spinner")
      }
      try {
        const response = await axios.post("http://localhost:8000/login", formData,

          {
            headers: {
              "Content-Type": "application/json"        
            },withCredentials: true

          }


        );
        const res = response.data.user;

        console.log("login successful");
        navigate("/home", { state: { user: res } });




      }
      catch (error) {
        console.log(error, "Can't login enter correct details")
      }
      finally {
        setLoading(false);
      }
    }


    // console.log("Login Successful", formData);
  }

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-slate-650 px-4 py-10">

        {/* Background decoration  */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-yellow-500/20 blur-9xl" />
          <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-lightblue-600/20 blur-3xl" />
        </div>

        {/* Login Card */}
        <div className="relative w-full max-w-md">

          <div className="rounded-2xl border border-black/10 bg-white/[0.1] p-8 shadow-2xl backdrop-blur-xxl sm:p-10">

            {/* Logo */}
            <div className="mb-8 flex justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-lightblue-500 to-red-100 text-xl font-bold text-black shadow-lg shadow-indigo-500/25">
                A
              </div>
            </div>

            {/* Heading */}
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-black">
                Welcome Back
              </h2>

              <p className="mt-2 text-sm text-slate-600">
                Login to continue to your account
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-600"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="abc@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full rounded-xl border bg-white/5 px-4 py-3.5 text-sm text-black outline-none placeholder:text-slate-400 transition-all duration-200
                  ${errors.email
                      ? "border-red-500/70 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                      : "border-black/10 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                    }`}
                />

                {errors.email && (
                  <p className="mt-2 text-xs font-medium text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>


              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-slate-600"
                  >
                    Password
                  </label>

                  <a
                    href="#forgot"
                    className="text-xs font-medium text-indigo-400 transition-colors hover:text-indigo-300"
                  >
                    Forgot Password?
                  </a>
                </div>

                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full rounded-xl border bg-white/5 px-4 py-3.5 text-sm text-black outline-none placeholder:text-slate-500 transition-all duration-200
                  ${errors.password
                      ? "border-red-500/70 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                      : "border-white/10 focus:border-blue-500 focus:ring-2 focus:ring-indigo-500/20"
                    }`}
                />

                {errors.password && (
                  <p className="mt-2 text-xs font-medium text-red-400">
                    {errors.password}
                  </p>
                )}
              </div>


              <div className="flex items-center gap-2">
                <input
                  id="remember"
                  type="checkbox"
                  className="h-4 w-4 rounded border-white/20 bg-white/5 accent-indigo-500"
                />

                <label
                  htmlFor="remember"
                  className="text-sm text-slate-400"
                >
                  Remember me
                </label>
              </div>


              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-white-100 to-white-100 px-4 py-3.5 text-sm font-bold text-black shadow-lg shadow-blue-200/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-red-200 hover:to-purple-500 hover:shadow-green-500/30 active:translate-y-0"
              >
                Login
              </button>
            </form>


            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-xs text-slate-500">OR</span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            <p className="text-center text-sm text-slate-400">
              Don't have an account?{" "}

              <Link to="/CreateAccount" className="font-semibold text-indigo-400 transition-colors hover:text-indigo-300" > Create account</Link>
            </p>

          </div>




        </div>

      </div>
      <Footer />
    </>
  );
}

export default Login;

