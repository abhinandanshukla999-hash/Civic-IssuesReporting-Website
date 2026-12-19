import React from "react";
import { NavLink, useLocation } from "react-router-dom";

function Profile() {
  const location = useLocation();

  const user = location.state?.user;

  console.log(user);
  console.log(user);
  return (
    <main className="min-h-screen bg-slate-50 rounded-full border-round">


      <section className="relative overflow-hidden bg-gradient-to-br from-red-100 via-white-600 to-white-800 text-white">

        <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl"></div>
        <div className="absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl"></div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">

          <div>


            <p className="mb-5 text-2xl font-medium text-black">
              Welcome, <span className="text-cyan-400 font-extrabold leading-tight sm:text-4x font-medium text-3xl">{user?.name ||"User"}</span>
            </p>


            <span className="inline-block rounded-full border border-blue-300 bg-white/10 px-4 py-2 text-sm font-medium text-blue-900">
              Welcome to Our Civic Issue Website
            </span>

            <h1 className="mt-6 text-4xl text-cyan-500 font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Report Something
              <span className="block text-blue-300">
                Genuine Today.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-blue-400 sm:text-lg">
              Your one legit report will get our society to become a clean and hygienic place with less potholes and garbage.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#about"
                className="rounded-lg bg-white px-7 py-3.5 font-semibold text-indigo-950 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-100"
              >
                Let's Get Started →
              </a>





              <NavLink className="rounded-lg border border-white px-7 py-3.5 font-bold text-green-800 transition duration-300 hover:bg-blue-100 text-black" to='/about'>
                Explore us
              </NavLink>

            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-md">
              <img
                src="https://images.news18.com/ibnlive/uploads/2025/07/1751946610_1751608036_mavlinong-meghalaya-village-2025-07-3fb9472f3683efba0399c4cc0fc77289.jpg"
                alt="Modern workspace"
                className="h-72 w-full rounded-2xl object-cover sm:h-96"
              />
            </div>

            <div className="absolute -bottom-6 -left-5 rounded-xl bg-white p-5 text-slate-900 shadow-xl sm:-left-8">
              <p className="text-sm font-medium text-slate-500">
                Clean Today
              </p>
              <p className="mt-1 text-xl font-bold">
                Better Tomorrow ✨
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-20">

        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
            What We do
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Every Complaint Get Directed to The Concerned
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Complaint the issues that your locality have either it could be pothole , water supply , severity, blocked pipes etc.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {[
            {
              icon: "🚀",
              title: " Illegal Dumping",
              description: "Report construction debris and unauthorized waste dumping."
            },
            {
              icon: "💡",
              title: "Street Lights",
              description: " Report damaged street lights and poorly lit public areas.."
            },
            {
              icon: "🔒",
              title: "Water Supply",
              description: "Report water leakage, pipeline damage, and water shortages."
            },
            {
              icon: "⚠️",
              title: "Road Damage",
              description: "Report potholes, damaged roads , and broken footpaths."
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-xl"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-50 text-3xl transition group-hover:bg-indigo-100">
                {feature.icon}
              </div>

              <h3 className="mt-6 text-xl font-bold text-slate-900">
                {feature.title}
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}

        </div>
      </section>



      {/* Call To Action */}
      <section id="contact" className="bg-gradient-to-br from-white-900 via-white-900 to-pink-200 text-white   px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">

          <h2 className="text-3xl text-blue-900 font-extrabold sm:text-4xl">
            Ready to Get Started?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-indigo-500">
            Take the next step and discover what you can achieve
            with us. Your journey starts today!
          </p>

          <a
            href="home"
            className="mt-8 inline-block rounded-lg bg-white px-8 py-4 font-bold text-indigo-950 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-100"
          >
            Contact Us →
          </a>

        </div>
      </section>

    </main>
  );

}

export default Profile;