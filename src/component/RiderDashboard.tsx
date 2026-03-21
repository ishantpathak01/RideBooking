import React, { useState } from "react";

interface Ride {
  id: string;
  pickup: string;
  drop: string;
  distance: string;
  fare: number;
  time: string;
  status: "completed" | "cancelled";
}

interface Notification {
  id: string;
  message: string;
  time: string;
  type: "info" | "warning" | "success";
}

const RiderDashboard: React.FC = () => {
  const [online, setOnline] = useState<boolean>(true);
  const [popup, setPopup] = useState<"accept" | "reject" | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "history" | "stats">("overview");
  const [currentRide, setCurrentRide] = useState<{
    active: boolean;
    customer: string;
    pickup: string;
    drop: string;
  } | null>(null);

  // Sample ride history data
  const rideHistory: Ride[] = [
    { id: "R001", pickup: "Vijay Nagar", drop: "Palasia", distance: "6.2 km", fare: 150, time: "10:30 AM", status: "completed" },
    { id: "R002", pickup: "Rau", drop: "Treasure Island", distance: "8.5 km", fare: 180, time: "11:45 AM", status: "completed" },
    { id: "R003", pickup: "MR10", drop: "Sapna Sangeeta", distance: "4.1 km", fare: 120, time: "01:15 PM", status: "completed" },
    { id: "R004", pickup: "LIG Square", drop: "Bengali Square", distance: "5.8 km", fare: 140, time: "02:30 PM", status: "completed" },
    { id: "R005", pickup: "AB Road", drop: "Rajwada", distance: "7.3 km", fare: 160, time: "03:45 PM", status: "completed" },
    { id: "R006", pickup: "Scheme 54", drop: "Airport", distance: "3.2 km", fare: 100, time: "04:20 PM", status: "cancelled" },
  ];

  // Sample notifications
  const notifications: Notification[] = [
    { id: "N001", message: "New ride request available", time: "5 min ago", type: "info" },
    { id: "N002", message: "You've earned ₹850 today!", time: "2 hours ago", type: "success" },
    { id: "N003", message: "Complete 10 more rides for bonus", time: "3 hours ago", type: "warning" },
  ];

  const handleAcceptRide = () => {
    setPopup("accept");
    setCurrentRide({
      active: true,
      customer: "Amit Sharma",
      pickup: "Vijay Nagar",
      drop: "Palasia"
    });
  };

  const handleCompleteRide = () => {
    setCurrentRide(null);
  };

  return (
    <div className="min-h-screen bg-gray-300 pt-24 px-6 pb-10">

      {/* HEADER */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-green-800">
          Rider Dashboard
        </h1>
        <div className="flex gap-4 items-center mt-4 md:mt-0">
          <div className="text-sm text-gray-600">
            🔋 Battery: 85%
          </div>
          <button
            onClick={() => setOnline(!online)}
            className={`px-6 py-2 rounded-full font-semibold shadow-md transition ${
              online ? "bg-green-600 text-white" : "bg-red-500 text-white"
            }`}
          >
            {online ? "Online" : "Offline"}
          </button>
        </div>
      </div>

      {/* TABS */}
      <div className="max-w-6xl mx-auto mb-6">
        <div className="flex gap-4 bg-white rounded-lg p-2 shadow-md">
          <button
            onClick={() => setActiveTab("overview")}
            className={`flex-1 py-2 px-4 rounded-md font-semibold transition ${
              activeTab === "overview" ? "bg-green-600 text-white" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`flex-1 py-2 px-4 rounded-md font-semibold transition ${
              activeTab === "history" ? "bg-green-600 text-white" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Ride History
          </button>
          <button
            onClick={() => setActiveTab("stats")}
            className={`flex-1 py-2 px-4 rounded-md font-semibold transition ${
              activeTab === "stats" ? "bg-green-600 text-white" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Statistics
          </button>
        </div>
      </div>

      {/* OVERVIEW TAB */}
      {activeTab === "overview" && (
        <>
          {/* MAIN GRID */}
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">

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
                <p>⭐ Rating: 4.8 (245 reviews)</p>
                <p>🏆 Badge: Gold Rider</p>
              </div>
            </div>

            {/* EARNINGS */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold mb-4 text-green-700">
                Today's Earnings
              </h2>
              <p className="text-4xl font-bold text-gray-800">₹850</p>
              <p className="text-gray-500 mt-2">Completed Rides: 6</p>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">This Week:</span>
                  <span className="font-semibold">₹5,240</span>
                </div>
                <div className="flex justify-between text-sm mt-2">
                  <span className="text-gray-600">This Month:</span>
                  <span className="font-semibold">₹18,950</span>
                </div>
              </div>
            </div>

            {/* STATUS */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold mb-4 text-green-700">
                Ride Status
              </h2>
              <p className="text-gray-600 mb-4">
                {online ? "Waiting for ride requests..." : "You are offline"}
              </p>
              {online && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-600">GPS Active</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Network Connected</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* CURRENT ACTIVE RIDE */}
          {currentRide && currentRide.active && (
            <div className="max-w-6xl mx-auto mb-6">
              <h2 className="text-2xl font-bold mb-4 text-green-800">
                Active Ride
              </h2>
              <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <p className="text-sm opacity-90">Customer</p>
                    <p className="text-xl font-bold">{currentRide.customer}</p>
                    <div className="mt-3 space-y-1">
                      <p className="text-sm">📍 Pickup: {currentRide.pickup}</p>
                      <p className="text-sm">📍 Drop: {currentRide.drop}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button className="bg-white text-green-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100">
                      📞 Call Customer
                    </button>
                    <button
                      onClick={handleCompleteRide}
                      className="bg-yellow-400 text-green-900 px-6 py-2 rounded-lg font-semibold hover:bg-yellow-300"
                    >
                      ✓ Complete Ride
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* RIDE REQUESTS */}
          {!currentRide && online && (
            <div className="max-w-6xl mx-auto mb-6">
              <h2 className="text-2xl font-bold mb-4 text-green-800">
                New Ride Requests
              </h2>

              <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col md:flex-row justify-between items-center">
                <div>
                  <p className="font-semibold text-lg">Pickup: Vijay Nagar</p>
                  <p className="text-gray-500">Drop: Palasia</p>
                  <p className="text-sm text-gray-400">Distance: 6.2 km</p>
                  <p className="text-green-600 font-semibold mt-2">Estimated Fare: ₹150</p>
                </div>

                <div className="flex gap-4 mt-4 md:mt-0">
                  <button
                    onClick={handleAcceptRide}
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
          )}

          {/* NOTIFICATIONS */}
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-green-800">
              Notifications
            </h2>
            <div className="space-y-3">
              {notifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`bg-white rounded-xl shadow-lg p-4 flex justify-between items-center border-l-4 ${
                    notif.type === "success" ? "border-green-500" :
                    notif.type === "warning" ? "border-yellow-500" :
                    "border-blue-500"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      notif.type === "success" ? "bg-green-100" :
                      notif.type === "warning" ? "bg-yellow-100" :
                      "bg-blue-100"
                    }`}>
                      {notif.type === "success" ? "✓" : notif.type === "warning" ? "⚠" : "ℹ"}
                    </div>
                    <div>
                      <p className="font-semibold">{notif.message}</p>
                      <p className="text-sm text-gray-500">{notif.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* RIDE HISTORY TAB */}
      {activeTab === "history" && (
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 text-green-800">
            Ride History
          </h2>
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-green-600 text-white">
                <tr>
                  <th className="px-6 py-3 text-left">Ride ID</th>
                  <th className="px-6 py-3 text-left">Route</th>
                  <th className="px-6 py-3 text-left">Distance</th>
                  <th className="px-6 py-3 text-left">Fare</th>
                  <th className="px-6 py-3 text-left">Time</th>
                  <th className="px-6 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {rideHistory.map((ride, index) => (
                  <tr key={ride.id} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                    <td className="px-6 py-4 font-semibold">{ride.id}</td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <p className="font-semibold">{ride.pickup}</p>
                        <p className="text-gray-500">→ {ride.drop}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">{ride.distance}</td>
                    <td className="px-6 py-4 font-semibold text-green-600">₹{ride.fare}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{ride.time}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        ride.status === "completed" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                      }`}>
                        {ride.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* STATISTICS TAB */}
      {activeTab === "stats" && (
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-6 text-green-800">
            Performance Statistics
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-4xl mb-2">🎯</div>
              <p className="text-3xl font-bold text-gray-800">245</p>
              <p className="text-gray-500 mt-2">Total Rides</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-4xl mb-2">⭐</div>
              <p className="text-3xl font-bold text-gray-800">4.8</p>
              <p className="text-gray-500 mt-2">Average Rating</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-4xl mb-2">💰</div>
              <p className="text-3xl font-bold text-gray-800">₹42,500</p>
              <p className="text-gray-500 mt-2">Total Earnings</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-4xl mb-2">✓</div>
              <p className="text-3xl font-bold text-gray-800">94%</p>
              <p className="text-gray-500 mt-2">Acceptance Rate</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-green-700">Weekly Performance</h3>
              <div className="space-y-3">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => {
                  const rides = [8, 12, 10, 15, 14, 18, 16][index];
                  return (
                    <div key={day}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-semibold">{day}</span>
                        <span className="text-sm text-gray-600">{rides} rides</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full"
                          style={{width: `${(rides / 20) * 100}%`}}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-green-700">Achievements</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                  <div className="text-3xl">🏆</div>
                  <div>
                    <p className="font-semibold">Gold Rider</p>
                    <p className="text-sm text-gray-600">Completed 200+ rides</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <div className="text-3xl">⚡</div>
                  <div>
                    <p className="font-semibold">Speed Demon</p>
                    <p className="text-sm text-gray-600">Average pickup time: 3 min</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <div className="text-3xl">🌟</div>
                  <div>
                    <p className="font-semibold">Customer Favorite</p>
                    <p className="text-sm text-gray-600">4.8+ rating maintained</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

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
                ? "You have accepted the ride. Customer will be notified."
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
