import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const [role, setRole] = useState("customer");
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    if (role === "rider") {
      if (
        email === "riderDemo125@gmail.com" &&
        password === "Rider@01"
      ) {
        navigate("/rider");
      } else {
        alert("Invalid Rider Credentials");
      }
    } else {
      if (
        email === "customerdemo125@gmail.com" &&
        password === "Customer@01"
      ) {
        navigate("/customer");
      } else {
        alert("Invalid Customer Credentials");
      }
    }
  };

  return (
    <section
      id="home"
      className="w-full min-h-screen bg-green-300 px-6 md:px-12 mt-5"
    >
      {/* MAIN CONTENT */}
      <div className="flex items-center">
        
        {/* LEFT CARD */}
        <div className="flex-1 hidden md:flex justify-center mt-[70px] mr-[50px]">
          <div className="bg-lime-300 rounded-2xl border-2 border-green-700 shadow-2xl p-10 w-[500px] h-[500px]">

            {/* ROLE TOGGLE */}
            <div className="flex bg-green-100 rounded-xl p-1 mb-6">
              <button
                onClick={() => setRole("customer")}
                className={`flex-1 py-2 rounded-lg font-semibold ${
                  role === "customer"
                    ? "bg-green-900 text-white"
                    : "text-green-900"
                }`}
              >
                👤 Customer
              </button>

              <button
                onClick={() => setRole("rider")}
                className={`flex-1 py-2 rounded-lg font-semibold ${
                  role === "rider"
                    ? "bg-green-900 text-white"
                    : "text-green-900"
                }`}
              >
                🚖 Rider
              </button>
            </div>

            {/* HEADER */}
            <h1 className="text-2xl font-bold text-green-900 mb-1">
              {isSignup ? "Create your account" : "Welcome back"}
            </h1>

            <p className="text-green-800 mb-6">
              {role === "customer"
                ? "Book electric rides quickly and easily."
                : "Earn money by driving your EV."}
            </p>

            {/* FORM */}
            <div className="space-y-4">
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border-2 border-green-700 rounded-lg"
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-green-700 rounded-lg"
              />
            </div>

            {/* ACTION BUTTON */}
            <button
              onClick={handleLogin}
              className="w-full mt-6 py-3 rounded-lg bg-green-900 text-white font-semibold hover:bg-green-800"
            >
              {isSignup ? "Sign Up" : "Login"}
            </button>

            {/* TOGGLE */}
            <p className="text-center text-sm mt-4">
              {isSignup ? "Already have an account?" : "Don’t have an account?"}{" "}
              <button
                onClick={() => setIsSignup(!isSignup)}
                className="text-green-900 font-semibold"
              >
                {isSignup ? "Login" : "Sign up"}
              </button>
            </p>

            {/* DEMO CREDENTIALS */}
            <p className="text-green-800 mb-6 text-sm bg-green-200 p-3 rounded-lg border border-green-400">
              {role === "rider" ? (
                <>
                  <div>📧 Email: <b>riderDemo125@gmail.com</b></div>
                  <div>🔐 Password: <b>Rider@01</b></div>
                </>
              ) : (
                <>
                  <div>📧 Email: <b>customerdemo125@gmail.com</b></div>
                  <div>🔐 Password: <b>Customer@01</b></div>
                </>
              )}
            </p>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-end h-[550px] mt-[90px] w-[550px] pr-[50px]">
          <img
            src="/Static/logo/EV2.jpg"
            alt="Electric Vehicle"
            className="rounded-2xl border-2 border-green-700 shadow-2xl"
          />
        </div>

      </div>

      {/* ================== CARDS (BELOW DATA) ================== */}
      <div className="w-full mt-16 pb-10 px-6 md:px-20 ">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

          <div className="bg-lime-200 border-2 border-green-700 rounded-2xl shadow-xl p-6 text-center">
            <h2 className="text-3xl font-bold text-green-900">1,250+</h2>
            <p className="text-green-800 font-semibold mt-2">
              🚖 Total Drivers
            </p>
          </div>

          <div className="bg-lime-200 border-2 border-green-700 rounded-2xl shadow-xl p-6 text-center">
            <h2 className="text-3xl font-bold text-green-900">25,000+</h2>
            <p className="text-green-800 font-semibold mt-2">
              😊 Happy Customers
            </p>
          </div>

          <div className="bg-lime-200 border-2 border-green-700 rounded-2xl shadow-xl p-6 text-center">
            <h2 className="text-3xl font-bold text-green-900">3,00,000+</h2>
            <p className="text-green-800 font-semibold mt-2">
              ⚡ Eco Rides Completed
            </p>
          </div>

        </div>
      </div>
      {/* ================== FAQ SECTION ================== */}
<div className="w-full mt-20 pb-16 px-6 md:px-20">
  <h2 className="text-3xl font-bold text-green-900 text-center mb-10">
    Frequently Asked Questions
  </h2>

  <div className="max-w-4xl mx-auto space-y-4">

    <details className="group bg-lime-200 border-2 border-green-700 rounded-xl p-5">
      <summary className="flex justify-between items-center cursor-pointer font-semibold text-green-900">
        How do I book an electric ride?
        <span className="transition group-open:rotate-180">⌄</span>
      </summary>
      <p className="mt-3 text-green-800 text-sm">
        Simply log in as a customer, choose your pickup and destination,
        and confirm your ride. A nearby EV rider will be assigned instantly.
      </p>
    </details>

    <details className="group bg-lime-200 border-2 border-green-700 rounded-xl p-5">
      <summary className="flex justify-between items-center cursor-pointer font-semibold text-green-900">
        How can I become a rider?
        <span className="transition group-open:rotate-180">⌄</span>
      </summary>
      <p className="mt-3 text-green-800 text-sm">
        Sign up as a rider, upload your documents, and once verified
        you can start earning by providing eco-friendly rides.
      </p>
    </details>

    <details className="group bg-lime-200 border-2 border-green-700 rounded-xl p-5">
      <summary className="flex justify-between items-center cursor-pointer font-semibold text-green-900">
        Are electric rides safe and reliable?
        <span className="transition group-open:rotate-180">⌄</span>
      </summary>
      <p className="mt-3 text-green-800 text-sm">
        Yes. All vehicles are verified and regularly inspected,
        and all riders go through background checks.
      </p>
    </details>

    <details className="group bg-lime-200 border-2 border-green-700 rounded-xl p-5">
      <summary className="flex justify-between items-center cursor-pointer font-semibold text-green-900">
        How are fares calculated?
        <span className="transition group-open:rotate-180">⌄</span>
      </summary>
      <p className="mt-3 text-green-800 text-sm">
        Fares are calculated based on distance, time, and demand.
        Electric rides are generally more affordable than fuel rides.
      </p>
    </details>

    <details className="group bg-lime-200 border-2 border-green-700 rounded-xl p-5">
      <summary className="flex justify-between items-center cursor-pointer font-semibold text-green-900">
        Do you offer customer support?
        <span className="transition group-open:rotate-180">⌄</span>
      </summary>
      <p className="mt-3 text-green-800 text-sm">
        Yes, our support team is available 24/7 through the app
        to assist you with any issues or questions.
      </p>
    </details>

  </div>
</div>
{/* ================================================= */}

    </section>
  );
};

export default HomePage;
