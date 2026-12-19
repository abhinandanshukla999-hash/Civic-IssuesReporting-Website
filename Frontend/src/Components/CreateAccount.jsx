
import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import Spinner from "./Spinner";

function CreateAccount() {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        confirmpass: "",
    });
    const [user, setResData]=useState({});

    const [spinner, setSpinner]=useState(false);

    const navigate=useNavigate();

    const [errors, setErrors] = useState({
        username: "",
        email: "",
        password: "",
        confirmpass: ""
    });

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

       setSpinner(true);

        let newError = {};

        if (!formData.username) {
            newError.username = "Name is mandatory"
        }
        else if (formData.username.length > 20) {
            newError.username = "Name should be less than 20 characters";
        }

        if (!formData.email) {
            newError.email = "Email is required";
        } else if (!formData.email.includes("@")) {
            newError.email = "Enter a valid email";
        }

        if (!formData.password) {
            newError.password = "Password is required";
        }
        else if (formData.password.length< 8 && formData.password.length > 16) {
            newError.password = "Password must be at least 8 characters";
        }
        else if (formData.password !== formData.confirmpass) {
            newError.confirmpass = "Incorrect Password";
        }
        setErrors(newError);

        if(Object.keys(newError).length>0){
            return;
        }

        if(spinner){
            navigate('/spinner');
        }




        if (Object.keys(newError).length === 0) {
            // const data={};
            try {
                const message = await axios.post("http://localhost:8000/register", formData, {
                    headers: {
                        "Content-Type": "application/json"
                    }
                }
                );
                const res=message.data.user;
                setResData(res);
                console.log(res);
                console.log(user);

                if(message.status===201){
                    navigate('/home',{
                    state:{user:res}
                });
                }
            }
            catch (error) {
                console.log(error, "Something went wrong");

            }
            finally{
                setSpinner(false);
                
                
            }
        }






    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-650 px-4 py-10">


            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-yellow-500/20 blur-9xl" />
                <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-lightblue-600/20 blur-3xl" />
            </div>


            <div className="relative w-full max-w-md">

                <div className="rounded-2xl border border-black/10 bg-white/[0.1] p-8 shadow-2xl backdrop-blur-xxl sm:p-10">


                    <div className="mb-8 flex justify-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-lightblue-500 to-red-100 text-xl font-bold text-black shadow-lg shadow-indigo-500/25">
                            A
                        </div>
                    </div>


                    <div className="mb-8 text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-black">
                            Welcome Back
                        </h2>

                        <p className="mt-2 text-sm text-slate-600">
                            Create account to continue reporting
                        </p>
                    </div>


                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label
                                htmlFor="name"
                                className="mb-2 block text-sm font-medium text-slate-600"
                            >
                                Name
                            </label>



                            <input
                                id="name"
                                name="username"
                                type="text"
                                placeholder="Enter your name here"
                                value={formData.username}
                                required
                                onChange={handleChange}
                                className={`w-full rounded-xl border bg-white/5 px-4 py-3.5 text-sm text-black outline-none placeholder:text-slate-400 transition-all duration-200

                            
                            ${errors.username
                                        ? "border-red-500/70 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                                        : "border-black/10 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                                    }`}
                            />
                            {errors.username && (
                                <p className="mt-2 text-xs font-medium text-red-400">
                                    {errors.username}
                                </p>
                            )}



                        </div>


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

                        <div>
                            <div className="mb-2 flex items-center justify-between">
                                <label
                                    htmlFor="confirmpass"
                                    className="block text-sm font-medium text-slate-600"
                                >
                                    Confirm Password
                                </label>


                            </div>

                            <input
                                id="confirmpass"
                                name="confirmpass"
                                type="password"
                                placeholder="Confirm password"
                                value={formData.confirmpass}
                                onChange={handleChange}
                                className={`w-full rounded-xl border bg-white/5 px-4 py-3.5 text-sm text-black outline-none placeholder:text-slate-500 transition-all duration-200
                                ${errors.confirmpass
                                        ? "border-red-500/70 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                                        : "border-white/10 focus:border-blue-500 focus:ring-2 focus:ring-indigo-500/20"
                                    }`}
                            />

                            {errors.confirmpass && (
                                <p className="mt-2 text-xs font-medium text-red-400">
                                    {errors.confirmpass}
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
                            Create Account
                        </button>
                    </form>


                    <div className="my-7 flex items-center gap-4">
                        <div className="h-px flex-1 bg-white/10" />
                        <span className="text-xs text-slate-500">OR</span>
                        <div className="h-px flex-1 bg-white/10" />
                    </div>

                    <p className="text-center text-sm text-slate-400">
                        Have an account?{" "}

                        <Link to="/Login" className="font-semibold text-indigo-400 transition-colors hover:text-indigo-300">Login/Signup </Link>
                    </p>

                </div>


                <p className="mt-6 text-center text-xs text-slate-600">
                    &copy; {new Date().getFullYear()} .Build with Love ❤️ by Abhinandan Shukla. All rights reserved.
                </p>

            </div>
        </div>
    );
}

export default CreateAccount;

