import React, { useState, useEffect } from "react";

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

type Location = {
  name: string;
  lat: number;
  lng: number;
};

type RideRequest = {
  id: string;
  customerId: number;
  customerName: string;
  pickup: Location;
  drop: Location;
  distance: number;
  estimatedFare: number;
  timestamp: number;
};

/* =======================
   MOCK LOCATIONS DATA
======================= */
const indoreLocations: Location[] = [
  { name: "Vijay Nagar", lat: 22.7532, lng: 75.8937 },
  { name: "Palasia", lat: 22.7196, lng: 75.8577 },
  { name: "Rajwada", lat: 22.7196, lng: 75.8577 },
  { name: "MR10", lat: 22.7279, lng: 75.8794 },
  { name: "Treasure Island Mall", lat: 22.7588, lng: 75.8941 },
  { name: "Sapna Sangeeta", lat: 22.7244, lng: 75.8705 },
  { name: "Bengali Square", lat: 22.7485, lng: 75.8906 },
  { name: "LIG Square", lat: 22.6932, lng: 75.8633 },
  { name: "AB Road", lat: 22.6980, lng: 75.8655 },
  { name: "Scheme 54", lat: 22.7586, lng: 75.9068 },
  { name: "Rau", lat: 22.6484, lng: 75.8187 },
  { name: "Airport", lat: 22.7218, lng: 75.8011 },
  { name: "Railway Station", lat: 22.7179, lng: 75.8545 },
  { name: "Bhanwarkua", lat: 22.7010, lng: 75.8700 },
];

/* =======================
   COMPONENT
======================= */

const CustomerDashboard: React.FC = () => {
  const [pickup, setPickup] = useState<string>("");
  const [drop, setDrop] = useState<string>("");
  const [pickupLocation, setPickupLocation] = useState<Location | null>(null);
  const [dropLocation, setDropLocation] = useState<Location | null>(null);
  const [showRiders, setShowRiders] = useState<boolean>(false);
  const [lastRide, setLastRide] = useState<LastRide | null>(null);
  const [showMap, setShowMap] = useState<boolean>(false);
  const [selectingFor, setSelectingFor] = useState<"pickup" | "drop" | null>(null);
  const [pickupSuggestions, setPickupSuggestions] = useState<Location[]>([]);
  const [dropSuggestions, setDropSuggestions] = useState<Location[]>([]);
  const [rideBooked, setRideBooked] = useState<boolean>(false);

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

  // Filter location suggestions based on input
  useEffect(() => {
    if (pickup) {
      const filtered = indoreLocations.filter((loc) =>
        loc.name.toLowerCase().includes(pickup.toLowerCase())
      );
      setPickupSuggestions(filtered);
    } else {
      setPickupSuggestions([]);
    }
  }, [pickup]);

  useEffect(() => {
    if (drop) {
      const filtered = indoreLocations.filter((loc) =>
        loc.name.toLowerCase().includes(drop.toLowerCase())
      );
      setDropSuggestions(filtered);
    } else {
      setDropSuggestions([]);
    }
  }, [drop]);

  const handleFindRide = (): void => {
    if (!pickup || !drop || !pickupLocation || !dropLocation) return;
    setShowRiders(true);
  };

  const calculateDistance = (loc1: Location, loc2: Location): number => {
    const R = 6371; // Earth's radius in km
    const dLat = ((loc2.lat - loc1.lat) * Math.PI) / 180;
    const dLng = ((loc2.lng - loc1.lng) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((loc1.lat * Math.PI) / 180) *
        Math.cos((loc2.lat * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const handleBookRide = (rider: Rider): void => {
    if (!pickupLocation || !dropLocation) return;

    const distance = calculateDistance(pickupLocation, dropLocation);

    // Create ride request that would be broadcast to riders
    const rideRequest: RideRequest = {
      id: `RQ${Date.now()}`,
      customerId: 1,
      customerName: "Ishant Pathak",
      pickup: pickupLocation,
      drop: dropLocation,
      distance: parseFloat(distance.toFixed(1)),
      estimatedFare: rider.price,
      timestamp: Date.now(),
    };

    // Store in localStorage to simulate broadcasting to riders
    const existingRequests = JSON.parse(
      localStorage.getItem("rideRequests") || "[]"
    );
    localStorage.setItem(
      "rideRequests",
      JSON.stringify([...existingRequests, rideRequest])
    );

    setLastRide({
      ...rider,
      route: `${pickup} → ${drop}`,
      time: "Just now",
    });
    setShowRiders(false);
    setRideBooked(true);

    // Reset after 3 seconds
    setTimeout(() => {
      setRideBooked(false);
    }, 3000);
  };

  const handleSelectLocation = (location: Location, type: "pickup" | "drop"): void => {
    if (type === "pickup") {
      setPickup(location.name);
      setPickupLocation(location);
      setPickupSuggestions([]);
    } else {
      setDrop(location.name);
      setDropLocation(location);
      setDropSuggestions([]);
    }
    setShowMap(false);
    setSelectingFor(null);
  };

  const openMapSelector = (type: "pickup" | "drop"): void => {
    setSelectingFor(type);
    setShowMap(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-200 to-green-400 pt-24 pb-10">

      {/* HEADER */}
      <div className="max-w-xl mx-auto mb-10 text-center font-serif px-4">
        <h1 className="text-4xl font-bold text-green-900">
          Customer Dashboard
        </h1>
      </div>

      {/* MAIN GRID */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10 px-4">

        {/* PROFILE CARD */}
        <div className="bg-white p-8 rounded-3xl shadow-xl flex flex-col items-center">
          <img
            src="/Static/logo/img2.png"
            alt="Customer"
            className="w-28 h-28 rounded-full border-4 border-green-600 mb-4"
          />
          <h2 className="text-2xl font-bold text-gray-800">
           Ishant Pathak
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
            {/* PICKUP INPUT */}
            <div className="relative">
              <input
                type="text"
                placeholder="Pickup location"
                value={pickup}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setPickup(e.target.value)
                }
                className="w-full p-4 border rounded-xl pr-12"
              />
              <button
                onClick={() => openMapSelector("pickup")}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-green-600 text-white p-2 rounded-lg hover:bg-green-700"
                title="Select on map"
              >
                📍
              </button>

              {/* PICKUP SUGGESTIONS */}
              {pickupSuggestions.length > 0 && (
                <div className="absolute z-10 w-full bg-white border rounded-lg mt-1 shadow-lg max-h-48 overflow-y-auto">
                  {pickupSuggestions.map((loc, idx) => (
                    <div
                      key={idx}
                      onClick={() => handleSelectLocation(loc, "pickup")}
                      className="p-3 hover:bg-green-50 cursor-pointer border-b last:border-b-0"
                    >
                      <p className="font-semibold text-sm">📍 {loc.name}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* DROP INPUT */}
            <div className="relative">
              <input
                type="text"
                placeholder="Drop location"
                value={drop}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setDrop(e.target.value)
                }
                className="w-full p-4 border rounded-xl pr-12"
              />
              <button
                onClick={() => openMapSelector("drop")}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-green-600 text-white p-2 rounded-lg hover:bg-green-700"
                title="Select on map"
              >
                📍
              </button>

              {/* DROP SUGGESTIONS */}
              {dropSuggestions.length > 0 && (
                <div className="absolute z-10 w-full bg-white border rounded-lg mt-1 shadow-lg max-h-48 overflow-y-auto">
                  {dropSuggestions.map((loc, idx) => (
                    <div
                      key={idx}
                      onClick={() => handleSelectLocation(loc, "drop")}
                      className="p-3 hover:bg-green-50 cursor-pointer border-b last:border-b-0"
                    >
                      <p className="font-semibold text-sm">📍 {loc.name}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* DISTANCE & FARE ESTIMATE */}
          {pickupLocation && dropLocation && (
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl mb-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-600">Estimated Distance</p>
                  <p className="text-xl font-bold text-blue-700">
                    {calculateDistance(pickupLocation, dropLocation).toFixed(1)} km
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Estimated Fare</p>
                  <p className="text-xl font-bold text-green-700">
                    ₹{Math.round(calculateDistance(pickupLocation, dropLocation) * 25)}
                  </p>
                </div>
              </div>
            </div>
          )}

          <button
            onClick={handleFindRide}
            disabled={!pickup || !drop || !pickupLocation || !dropLocation}
            className={`w-full py-4 rounded-xl font-semibold text-lg ${
              pickup && drop && pickupLocation && dropLocation
                ? "bg-green-700 hover:bg-green-600 text-white"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            Find Nearby Rider
          </button>

          {/* BOOKING SUCCESS MESSAGE */}
          {rideBooked && (
            <div className="mt-4 bg-green-100 border border-green-300 p-4 rounded-xl text-center">
              <p className="text-green-800 font-semibold">
                ✓ Ride request sent to nearby riders!
              </p>
              <p className="text-sm text-gray-600 mt-1">
                You'll be notified when a rider accepts
              </p>
            </div>
          )}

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
                        className="mt-2 bg-green-600 text-white px-4 py-1 rounded-lg hover:bg-green-700"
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

      {/* MAP MODAL */}
      {showMap && selectingFor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">
                Select {selectingFor === "pickup" ? "Pickup" : "Drop"} Location
              </h3>
              <button
                onClick={() => {
                  setShowMap(false);
                  setSelectingFor(null);
                }}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>

            {/* MOCK MAP VIEW */}
            <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-6 mb-4 border-2 border-green-200">
              <div className="text-center mb-4">
                <p className="text-gray-600 text-sm">🗺️ Interactive Map View</p>
                <p className="text-xs text-gray-500 mt-1">
                  (In production, this would show Google Maps/Mapbox)
                </p>
              </div>

              {/* MAP PLACEHOLDER */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-96 overflow-y-auto">
                {indoreLocations.map((loc, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectLocation(loc, selectingFor)}
                    className="bg-white p-4 rounded-lg shadow hover:shadow-md hover:bg-green-50 transition text-left border border-gray-200"
                  >
                    <p className="font-semibold text-sm">📍 {loc.name}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {loc.lat.toFixed(4)}, {loc.lng.toFixed(4)}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
              <p className="text-sm text-gray-700">
                💡 <strong>Note:</strong> Click on any location to select it. In a production app,
                you would see an interactive map with your current location and the ability to
                search or pin any location on the map.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerDashboard;
