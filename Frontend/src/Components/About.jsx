
import React from "react";
import {
  HeartHandshake,
  Construction,
  MapPin,
  Activity,
  Users,
  HandHeart,
  ArrowRight,
  ShieldCheck,
  Lightbulb,
} from "lucide-react";

const features = [
  {
    icon: Construction,
    title: "Report Civic Problems",
    description:
      "Report everyday issues like potholes, garbage, broken streetlights, and waterlogging.",
    color: "bg-orange-100 text-orange-600",
  },
  {
    icon: MapPin,
    title: "Identify the Location",
    description:
      "Share where the problem exists so it is easier to understand and locate.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Activity,
    title: "Track Progress",
    description:
      "Check the status of your submitted complaints and stay informed about updates.",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: Users,
    title: "Build Better Communities",
    description:
      "Encourage people to work together and make their neighborhoods better places.",
    color: "bg-green-100 text-green-600",
  },
];

export default function About() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-10 md:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-300">
              <HeartHandshake size={18} />
              Together for a better tomorrow
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Your Voice.
              <span className="block text-emerald-400">
                Your City.
              </span>
              Our Future.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              Every pothole, broken streetlight, and overflowing
              dustbin matters. Civic Pulse gives people a simple
              way to raise local concerns and take a step toward
              cleaner, safer, and better communities.
            </p>

            <a
              href="/report"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-emerald-900/30 transition hover:-translate-y-1 hover:bg-emerald-400"
            >
              Report a Problem
              <ArrowRight size={19} />
            </a>

            <p className="mt-4 text-sm text-slate-400">
              Real change begins when someone speaks up.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-emerald-400/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3 shadow-2xl backdrop-blur-sm">
              <img
                src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=85"
                alt="A city neighborhood with streets and buildings"
                className="h-72 w-full rounded-2xl object-cover sm:h-96"
              />

              <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/20 bg-slate-950/80 p-5 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-emerald-400/20 p-3 text-emerald-400">
                    <HeartHandshake size={25} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">
                      A community that cares
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">
                      Every concern deserves attention.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
            Who We Are
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Small problems deserve attention too.
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600 md:text-lg">
            Civic Pulse is a civic problem reporting platform
            designed to help citizens raise concerns about the
            places where they live. Sometimes, we notice a problem
            but do not know where to report it or how to follow up.
            We want to make that process easier through one simple,
            accessible digital platform.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2 md:px-10">
          <div className="rounded-3xl border border-slate-100 bg-slate-50 p-8 transition hover:shadow-lg sm:p-10">
            <div className="mb-6 inline-flex rounded-2xl bg-emerald-100 p-4 text-emerald-700">
              <HeartHandshake size={30} />
            </div>

            <h2 className="text-2xl font-bold text-slate-900">
              Our Mission
            </h2>

            <p className="mt-4 leading-8 text-slate-600">
              To make reporting civic problems simple and accessible
              for everyone. We want people to feel that their concerns
              matter and that speaking up is a meaningful first step
              toward improving their surroundings.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-100 bg-slate-50 p-8 transition hover:shadow-lg sm:p-10">
            <div className="mb-6 inline-flex rounded-2xl bg-blue-100 p-4 text-blue-700">
              <Lightbulb size={30} />
            </div>

            <h2 className="text-2xl font-bold text-slate-900">
              Our Vision
            </h2>

            <p className="mt-4 leading-8 text-slate-600">
              We imagine communities where people actively
              participate in local improvement, civic concerns are
              easier to communicate, and technology brings citizens
              closer to a cleaner, safer environment.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
            What We Do
          </span>

          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            Making civic reporting easier
          </h2>

          <p className="mt-5 leading-7 text-slate-600">
            We aim to make it easier for people to report problems,
            share useful information, and stay connected with the
            progress of their concerns.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-xl"
              >
                <div
                  className={`mb-6 inline-flex rounded-xl p-3 ${feature.color}`}
                >
                  <Icon size={27} />
                </div>

                <h3 className="text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {feature.description}
                </p>

                <div className="mt-5 h-1 w-10 rounded-full bg-emerald-500 transition-all duration-300 group-hover:w-20" />
              </article>
            );
          })}
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2 md:px-10">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-400">
              What We Believe
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Better communities start with people who care.
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Technology alone cannot solve every civic problem.
              But it can make communication easier and help people
              participate. Every useful report can be a step toward
              making our surroundings better.
            </p>
          </div>

          <div className="space-y-5">
            {[
              {
                title: "Transparency",
                text: "Make complaint information and progress easier to understand.",
              },
              {
                title: "Accessibility",
                text: "Keep the reporting experience simple and easy to use.",
              },
              {
                title: "Community First",
                text: "Focus on the everyday problems that affect people's lives.",
              },
            ].map((value) => (
              <div
                key={value.title}
                className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <div className="h-fit rounded-lg bg-emerald-400/15 p-2 text-emerald-400">
                  <ShieldCheck size={23} />
                </div>

                <div>
                  <h3 className="font-bold">{value.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {value.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-12 text-center shadow-xl sm:px-12 sm:py-16">
          <HandHeart
            size={46}
            className="mx-auto text-white"
          />

          <h2 className="mt-6 text-3xl font-extrabold text-white sm:text-4xl">
            Your city needs your voice.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-emerald-50">
            Notice a problem? Do not ignore it. Take the first step
            toward a better neighborhood by reporting the issue and
            encouraging others to care.
          </p>

          <a
            href="/report"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-bold text-emerald-700 transition hover:-translate-y-1 hover:bg-emerald-50"
          >
            Get Started
            <ArrowRight size={19} />
          </a>

          <p className="mt-6 text-sm text-emerald-100">
            Civic Pulse — Every voice matters. Every issue counts.
          </p>
        </div>
      </section>
    </main>
  );
}
