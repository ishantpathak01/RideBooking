import React, { useState } from "react";

const RiderDashboard: React.FC = () => {
  const [online, setOnline] = useState<boolean>(true);

  // ✅ FIXED TYPE HERE
  const [popup, setPopup] = useState<"accept" | "reject" | null>(null);

  return (
    <div className="min-h-screen bg-gray-300 pt-24 px-6">
  
      {/* HEADER */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-green-800">
          Rider Dashboard
        </h1>
        <button
          onClick={() => setOnline(!online)}
          className={`px-6 py-2 rounded-full font-semibold shadow-md transition ${
            online ? "bg-green-600 text-white" : "bg-red-500 text-white"
          }`}
        >
          {online ? "Online" : "Offline"}
        </button>
      </div>

      {/* MAIN GRID */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* RIDER PROFILE */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-4">
            <img
              src="/Static/logo/img1.png"
              alt="Rider"
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <h2 className="text-xl font-bold">Rahul Verma</h2>
              <p className="text-gray-500 text-sm">EV Rider</p>
            </div>
          </div>

          <div className="mt-4 space-y-2 text-gray-600">
            <p>📍 Location: Indore</p>
            <p>🛵 Vehicle: Electro Scooter</p>
            <p>⭐ Rating: 4.8</p>
          </div>
        </div>

        {/* EARNINGS */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-green-700">
            Today's Earnings
          </h2>
          <p className="text-4xl font-bold text-gray-800">₹850</p>
          <p className="text-gray-500 mt-2">Completed Rides: 6</p>
        </div>

        {/* STATUS */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-green-700">
            Ride Status
          </h2>
          <p className="text-gray-600">
            {online ? "Waiting for ride requests..." : "You are offline"}
          </p>
        </div>
      </div>

      {/* RIDE REQUESTS */}
      <div className="max-w-6xl mx-auto mt-10">
        <h2 className="text-2xl font-bold mb-4 text-green-800">
          New Ride Requests
        </h2>

        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col md:flex-row justify-between items-center">
          <div>
            <p className="font-semibold">Pickup: Vijay Nagar</p>
            <p className="text-gray-500">Drop: Palasia</p>
            <p className="text-sm text-gray-400">Distance: 6.2 km</p>
          </div>

          <div className="flex gap-4 mt-4 md:mt-0">
            <button
              onClick={() => setPopup("accept")}
              className="bg-green-600 hover:bg-green-500 text-white px-6 py-2 rounded-lg"
            >
              Accept
            </button>

            <button
              onClick={() => setPopup("reject")}
              className="bg-red-500 hover:bg-red-400 text-white px-6 py-2 rounded-lg"
            >
              Reject
            </button>
          </div>
        </div>
      </div>

      {/* POPUP */}
      {popup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-[300px] text-center shadow-lg">
            <h2
              className={`text-xl font-bold mb-2 ${
                popup === "accept" ? "text-green-600" : "text-red-600"
              }`}
            >
              {popup === "accept" ? "Ride Accepted" : "Ride Rejected"}
            </h2>

            <p className="text-gray-600 mb-4">
              {popup === "accept"
                ? "You have accepted the ride."
                : "You have rejected the ride."}
            </p>

            <button
              onClick={() => setPopup(null)}
              className="bg-green-700 text-white px-6 py-2 rounded-lg"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RiderDashboard;