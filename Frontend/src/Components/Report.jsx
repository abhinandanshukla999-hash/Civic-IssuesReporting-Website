import React from 'react'
import Footer from './Footer'
import Nav from './Nav';
import axios from "axios"
import Spinner from './Spinner'
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

function Report() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    username: "",
    location: "",
    email:"",
    landmark: "",
    problem: "",
    situation: "",
    description: "",
    file: "",
  }
  );
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState({
    username: "",
    place: "",
    location: "",
    landmark: "",
    problem: "",
    situation: "",
    fields: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value
    }))

    setError((pre) => ({
      ...pre,
      [name]: " "

    }))
  }
  let count = 0;
  let mess = {};

  const handleSubmit = (e) => {
    e.preventDefault();
    let newError = {};
    if (!data.username || !data.description || !data.landmark || !data.problem || !data.location||!data.email) {
      newError.fields = "All fields are mandatory"
    }

    if (! /^[a-zA-Z\s]+$/.test(data.username)) {
      newError.username = "Name must contain only the characters and space"
    }

    if (!data.username.trim()) {
      newError.username = "Name is required"
    }

    if (!data.landmark.trim() && !data.location.trim()) {
      newError.place = "Fields are required"
    }
    setError(newError);
    if (Object.keys(newError).length > 0) {
      return;
    }

    if (Object.keys(newError).length === 0) {

      setLoading(true);
      if (loading) {
        navigate('/spinner')
      }
      const sendData = async() => {
        try {

          const response = await axios.post(
            "http://localhost:8000/report", data

          );
          const message = response.data;
          alert(message.message)

        }
        catch (error) {
          console.log(error);
        }
        finally {
          setLoading(false);
          navigate('/report')
        }

      }

      let confirm = window.confirm("Are you sure want to send the complaint your concerning problem ?")
      if (confirm) {
        if (count !== 3) {
          sendData();
          count++;
          mess.message = `You have submitted ${count} reports.`
        }
        else {
          window.alert("You can't submit more reports unless they will not be sorted !\n Thanks for having trust on us.")
        }

      }
      else {
        alert("You have aborted your request.")
      }

    }
  }



  return (

    <div className="relative min-h-screen overflow-hidden 
    bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Nav />

      <div className="absolute -top-32 -right-20 h-96 w-96
      rounded-full bg-blue-300/30 blur-3xl pointer-events-none" />

      <div className="absolute top-[450px] -left-32 h-96 w-96
      rounded-full bg-indigo-300/20 blur-3xl  " />


      <header className="relative flex items-center
      justify-between px-5 md:px-12 py-5">

        <div className="bg-blue-900 text-white font-bold
        rounded-xl px-4 py-3 shadow-lg shadow-blue-900/20
        tracking-wide">
          CivicPulse
        </div>

        <div className="bg-green-100 border border-green-300
        text-green-800 font-semibold rounded-full
        px-4 py-2 text-sm shadow-sm">
          Citizen Portal
        </div>

      </header>


      <section className="relative z-10 px-6 md:px-12
      pt-10 pb-12 max-w-6xl mx-auto">

        <p className="text-blue-700 font-bold tracking-[0.2em]
        text-xs md:text-sm mb-4">
          BUILD A BETTER COMMUNITY
        </p>

        <h1 className="text-3xl md:text-5xl lg:text-6xl
        font-extrabold text-slate-900 leading-tight
        max-w-3xl">
          Your Voice. Your City.
          <span className="block text-blue-700">
            Your Responsibility.
          </span>
        </h1>

        <p className="mt-5 text-slate-600 text-base
        md:text-lg leading-relaxed max-w-2xl">
          Help make your neighbourhood cleaner, safer
          and better. Report civic issues and become
          a part of the positive change your community
          deserves.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <span className="bg-blue-100 text-blue-800
          rounded-full px-4 py-2 text-sm font-medium">
            Better Infrastructure
          </span>

          <span className="bg-green-100 text-green-800
          rounded-full px-4 py-2 text-sm font-medium">
            Cleaner Surroundings
          </span>

          <span className="bg-indigo-100 text-indigo-800
          rounded-full px-4 py-2 text-sm font-medium">
            Active Citizenship
          </span>
        </div>

      </section>

      {/* Card showing report status */}
      {/* <div> */}

      {/* <div className='rounded-full border-black text-center bg-cyan-100 m-45 justify-center mb-10 mt-0 overflow-hidden m-5 p-5'>
          <span className='text-3xl text-blue-700  font-extrabold w-half text-center justify-center '>Everything is up to data</span>

          <span className='overflow-hidden text-red-500 m-5 text-center justify-center font-extrabold p-5'>
              {`${mess.message}`}
          </span>
        </div>
      // </div> */}

      {/* Report Form */}
      <section className="relative z-10 max-w-3xl mx-auto
      px-4 md:px-6 pb-12">

        <div className="bg-white/85 backdrop-blur-xl
        border border-white rounded-2xl
        shadow-xl shadow-blue-900/10 p-5 md:p-9">

          <div className="mb-8 border-b border-slate-200 pb-5">

            <span className="text-blue-700 font-bold
            text-xs tracking-widest uppercase">
              Make Your Voice Heard
            </span>

            <h2 className="text-2xl md:text-3xl
            font-bold text-slate-900 mt-2">
              Report an Issue
            </h2>

            <p className="text-slate-500 mt-2 text-sm
            leading-relaxed">
              Notice a problem in your area? Provide the
              necessary information below so that the
              concerned department can review your report
              and take appropriate action.
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            <div className="space-y-5">

              {/* Name */}
              <div>
                <label htmlFor="username"
                  className="block text-sm font-semibold
                text-slate-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="username"
                  id="username"
                  placeholder="Enter your full name"
                  onChange={handleChange}
                  value={data.username}
                  autoComplete='username'
                  className="w-full border border-slate-300
                bg-white rounded-lg px-4 py-3
                outline-none transition-all duration-200
                focus:border-blue-500 focus:ring-4
                focus:ring-blue-100"
                />

                {error.username && (
                  <p className="text-red-500 text-sm mt-1">
                    {error.username}
                  </p>
                )}
              </div>

                {/* Email */}
              <div>
                <label htmlFor="username"
                  className="block text-sm font-semibold
                text-slate-700 mb-2">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="abc@gmail.com"
                  onChange={handleChange}
                  value={data.email}
                  autoComplete='email'
                  className="w-full border border-slate-300
                bg-white rounded-lg px-4 py-3
                outline-none transition-all duration-200
                focus:border-blue-500 focus:ring-4
                focus:ring-blue-100"
                />

                {error.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {error.email}
                  </p>
                )}
              </div>



              {/* Location */}
              <div>
                <label htmlFor="location"
                  className="block text-sm font-semibold
                text-slate-700 mb-2">
                  Location
                </label>

                <input
                  type="text"
                  name="location"
                  id="location"
                  placeholder="Enter your district and state"
                  onChange={handleChange}
                  value={data.location}
                  className="w-full border border-slate-300
                bg-white rounded-lg px-4 py-3
                outline-none transition-all duration-200
                focus:border-blue-500 focus:ring-4
                focus:ring-blue-100"
                />

                {error.location && (
                  <p className="text-red-500 text-sm mt-1">
                    {error.location}
                  </p>
                )}
              </div>

              {/* Landmark */}
              <div>
                <label htmlFor="landmark"
                  className="block text-sm font-semibold
                text-slate-700 mb-2">
                  Nearby Landmark
                </label>

                <input
                  type="text"
                  name="landmark"
                  id="landmark"
                  placeholder="Provide a nearby landmark"
                  onChange={handleChange}
                  value={data.landmark}
                  className="w-full border border-slate-300
                bg-white rounded-lg px-4 py-3
                outline-none transition-all duration-200
                focus:border-blue-500 focus:ring-4
                focus:ring-blue-100"
                />

                {error.landmark && (
                  <p className="text-red-500 text-sm mt-1">
                    {error.landmark}
                  </p>
                )}
              </div>

              {/* Problem Type */}
              <div>
                <label htmlFor="problem"
                  className="block text-sm font-semibold
                text-slate-700 mb-2">
                  Problem Type
                </label>

                <select
                  name="problem"
                  id="problem"
                  onChange={handleChange}
                  value={data.problem}
                  className="w-full border border-slate-300
                bg-white rounded-lg px-4 py-3
                outline-none transition-all duration-200
                focus:border-blue-500 focus:ring-4
                focus:ring-blue-100 cursor-pointer"
                >
                  <option value="" disabled>
                    Choose a problem
                  </option>
                  <option value="Severity">Severity</option>
                  <option value="Streetlight">Street Light</option>
                  <option value="pothole">Pothole / Damaged Road</option>
                  <option value="IllegalDumping">Illegal Dumping</option>
                  <option value="chockedDrain">Chocked Drainage</option>
                  <option value="waterSupply">Water Supply</option>
                </select>

                {error.problem && (
                  <p className="text-red-500 text-sm mt-1">
                    {error.problem}
                  </p>
                )}
              </div>

              {/* Situation */}
              <div>
                <label htmlFor="situation"
                  className="block text-sm font-semibold
                text-slate-700 mb-2">
                  Situation / Priority
                </label>

                <select
                  name="situation"
                  id="situation"
                  onChange={handleChange}
                  value={data.situation}
                  className="w-full border border-slate-300
                bg-white rounded-lg px-4 py-3
                outline-none transition-all duration-200
                focus:border-blue-500 focus:ring-4
                focus:ring-blue-100 cursor-pointer"
                >
                  <option value="" disabled>
                    Choose the situation
                  </option>
                  <option value="Normal">Normal</option>
                  <option value="Moderate">Moderate</option>
                  <option value="serious">Serious</option>
                  <option value="critical">Critical</option>
                </select>

                {error.situation && (
                  <p className="text-red-500 text-sm mt-1">
                    {error.situation}
                  </p>
                )}

              </div>

              <label htmlFor="Description"
                className="block text-sm font-semibold
                text-slate-700 mb-2">Description</label>

              <textarea
                name='description'
                id='description'
                placeholder="Describe the problem"
                value={data.description}
                onChange={handleChange}
                className='border border-slate-500 w-full rounded-md hover:border-blue-400 focus:ring-2 focus:ring-bue-500  '
              />

              <label className="
              flex flex-col items-center justify-center
               gap-3 p-8 border-2 border-dashed border-blue-400
                rounded-2xl cursor-pointer
               bg-blue-50
               hover:bg-blue-100
                 hover:border-blue-600
                  transition-all duration-300
              "><p className='text-red-500'>(Optional)</p>

                <span className="text-5xl">☁️</span>

                <h3 className="font-bold text-gray-800">
                  Drag and drop your file
                </h3>

                <p className="text-sm text-gray-500">
                  Or click to browse
                </p>

                <span className="
                bg-blue-600 text-white
                px-5 py-2 rounded-lg
                 hover:bg-blue-700
                ">
                  Browse Files
                </span>

                <input type="file" accept='images'
                  id='file'
                  name="file"
                  onChange={handleChange}
                  value={data.file} />
              </label>


              {/* General Error */}
              {error.fields && (
                <div className="bg-red-50 border border-red-200
                text-red-600 rounded-lg p-3 text-sm
                text-center font-semibold">
                  {error.fields}
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-3">

                <button
                  type="submit"
                  className="w-full bg-blue-800 hover:bg-blue-900
                text-white font-bold rounded-lg py-3.5
                shadow-lg shadow-blue-900/20
                transition-all duration-300
                hover:-translate-y-1 hover:shadow-xl
                active:scale-[0.98]"
                >
                  Submit Your Report →
                </button>

                <p className="text-center text-xs
                text-slate-400 mt-3">
                  Your participation helps build a better
                  community.
                </p>

              </div>

            </div>
          </form>

        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative z-10 max-w-5xl
      mx-auto px-5 pb-12">

        <div className="text-center mb-7">
          <h2 className="text-2xl font-bold text-slate-900">
            Together, We Can Make a Difference
          </h2>

          <p className="text-slate-500 text-sm mt-2">
            Every responsible citizen contributes to
            a better tomorrow.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2
        gap-5">

          <div className="bg-gradient-to-br from-blue-900
          to-blue-700 rounded-xl p-6 text-white
          shadow-lg transition-transform duration-300
          hover:-translate-y-1">

            <div className="text-3xl mb-3">🛡️</div>

            <h3 className="font-bold text-lg">
              Safer Communities
            </h3>

            <p className="text-blue-100 text-sm mt-2
            leading-relaxed">
              Help identify damaged infrastructure,
              unsafe roads and other public safety
              concerns in your neighbourhood.
            </p>
          </div>

          <div className="bg-gradient-to-br from-indigo-900
          to-indigo-700 rounded-xl p-6 text-white
          shadow-lg transition-transform duration-300
          hover:-translate-y-1">

            <div className="text-3xl mb-3">🤝</div>

            <h3 className="font-bold text-lg">
              Citizen Participation
            </h3>

            <p className="text-indigo-100 text-sm mt-2
            leading-relaxed">
              Your feedback helps bring community
              concerns to the attention of the
              appropriate authorities.

            </p>
          </div>


          <div className="bg-gradient-to-br from-blue-800
          to-indigo-700 rounded-xl p-6 text-white
          shadow-lg transition-transform duration-300
          hover:-translate-y-1">

            <div className="text-3xl mb-3">🎉</div>

            <h3 className="font-bold text-lg">
              Complaints
            </h3>

            <p className="text-indigo-100 text-sm mt-2
            leading-relaxed">
              {`${mess.message ||"You have submitted 0 reports yet."}`}

            </p>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  )


}

export default Report