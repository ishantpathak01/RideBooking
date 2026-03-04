import React, { useState } from "react";

/* =======================
   TYPES
======================= */

type Rider = {
  id: number;
  name: string;
  vehicle: string;
  rating: number;
  price: number;
  eta: string;
};

type LastRide = Rider & {
  route: string;
  time: string;
};

/* =======================
   COMPONENT
======================= */

const CustomerDashboard: React.FC = () => {
  const [pickup, setPickup] = useState<string>("");
  const [drop, setDrop] = useState<string>("");
  const [showRiders, setShowRiders] = useState<boolean>(false);
  const [lastRide, setLastRide] = useState<LastRide | null>(null);

  const riders: Rider[] = [
    {
      id: 1,
      name: "Rohit Verma",
      vehicle: "EV Scooter",
      rating: 4.7,
      price: 220,
      eta: "5 mins",
    },
    {
      id: 2,
      name: "Aman Singh",
      vehicle: "EV Bike",
      rating: 4.5,
      price: 200,
      eta: "7 mins",
    },
    {
      id: 3,
      name: "Suresh Patel",
      vehicle: "EV Auto",
      rating: 4.8,
      price: 250,
      eta: "4 mins",
    },
  ];

  const handleFindRide = (): void => {
    if (!pickup || !drop) return;
    setShowRiders(true);
  };

  const handleBookRide = (rider: Rider): void => {
    setLastRide({
      ...rider,
      route: `${pickup} → ${drop}`,
      time: "Just now",
    });
    setShowRiders(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-200 to-green-400 pt-24">
      
      {/* HEADER */}
      <div className="max-w-xl mx-auto mb-10 text-center font-serif">
        <h1 className="text-4xl font-bold text-green-900">
          Customer Dashboard
        </h1>
      </div>

      {/* MAIN GRID */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">

        {/* PROFILE CARD */}
        <div className="bg-white p-8 rounded-3xl shadow-xl flex flex-col items-center">
          <img
            src="/Static/logo/img2.png"
            alt="Customer"
            className="w-28 h-28 rounded-full border-4 border-green-600 mb-4"
          />
          <h2 className="text-2xl font-bold text-gray-800">
            Guruket Pathak
          </h2>
          <p className="text-gray-500 mb-6">📍 Indore</p>

          <div className="bg-green-100 border border-green-300 p-5 rounded-2xl w-full text-center">
            <p className="text-sm text-gray-600">Wallet Balance</p>
            <p className="text-3xl font-bold text-green-800">₹420</p>
          </div>

          <div className="mt-6 w-full grid grid-cols-2 gap-4 text-center">
            <div className="bg-gray-100 p-4 rounded-xl">
              <p className="text-sm text-gray-500">Total Rides</p>
              <p className="text-xl font-bold text-gray-800">18</p>
            </div>
            <div className="bg-gray-100 p-4 rounded-xl">
              <p className="text-sm text-gray-500">Rating</p>
              <p className="text-xl font-bold text-yellow-500">⭐ 4.6</p>
            </div>
          </div>
        </div>

        {/* BOOK RIDE SECTION */}
        <div className="bg-white p-8 rounded-3xl shadow-xl lg:col-span-2">
          <h2 className="text-2xl font-bold text-green-800 mb-6 text-center">
            🚕 Book a Ride
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <input
              type="text"
              placeholder="Pickup location"
              value={pickup}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setPickup(e.target.value)
              }
              className="w-full p-4 border rounded-xl"
            />
            <input
              type="text"
              placeholder="Drop location"
              value={drop}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setDrop(e.target.value)
              }
              className="w-full p-4 border rounded-xl"
            />
          </div>

          <button
            onClick={handleFindRide}
            className="w-full bg-green-700 hover:bg-green-600 text-white py-4 rounded-xl font-semibold text-lg"
          >
            Find Nearby Rider
          </button>

          {/* AVAILABLE RIDERS */}
          {showRiders && (
            <div className="mt-10">
              <h3 className="text-lg font-bold text-gray-700 mb-4">
                Available Riders
              </h3>

              <div className="space-y-4">
                {riders.map((rider: Rider) => (
                  <div
                    key={rider.id}
                    className="bg-gray-100 p-5 rounded-xl flex justify-between items-center"
                  >
                    <div>
                      <p className="font-semibold">{rider.name}</p>
                      <p className="text-sm text-gray-600">
                        {rider.vehicle} • ⭐ {rider.rating}
                      </p>
                      <p className="text-sm text-gray-500">
                        ETA: {rider.eta}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="font-bold text-green-700">
                        ₹{rider.price}
                      </p>
                      <button
                        onClick={() => handleBookRide(rider)}
                        className="mt-2 bg-green-600 text-white px-4 py-1 rounded-lg"
                      >
                        Book
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* LAST RIDE */}
          {lastRide && (
            <div className="mt-10">
              <h3 className="text-lg font-bold text-gray-700 mb-4">
                🚖 Last Ride
              </h3>

              <div className="bg-white border border-green-200 rounded-2xl p-5 shadow">
                <div className="flex justify-between mb-2">
                  <p className="font-semibold">{lastRide.name}</p>
                  <p className="font-bold text-green-700">
                    ₹{lastRide.price}
                  </p>
                </div>
                <p className="text-sm text-gray-600">
                  {lastRide.vehicle} • ⭐ {lastRide.rating}
                </p>
                <p className="text-sm mt-1">{lastRide.route}</p>
                <p className="text-xs text-gray-500 mt-1">
                  Completed: {lastRide.time}
                </p>
              </div>
            </div>
          )}

          {/* RECENT RIDES */}
          <div className="mt-10">
            <h3 className="text-lg font-bold text-gray-700 mb-4">
              Recent Rides
            </h3>
            <div className="space-y-3">
              <div className="bg-gray-100 p-4 rounded-xl flex justify-between">
                <span>Palasia → Vijay Nagar</span>
                <span className="text-green-700 font-semibold">₹120</span>
              </div>
              <div className="bg-gray-100 p-4 rounded-xl flex justify-between">
                <span>Railway Station → Bhanwarkua</span>
                <span className="text-green-700 font-semibold">₹90</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;