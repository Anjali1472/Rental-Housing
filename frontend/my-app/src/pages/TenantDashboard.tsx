import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { houseList } from "../data/houseList";
import { FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
// import { isLoggedIn } from "../utils/auth";

const TenantDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("Tenant");
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const [searchCity, setSearchCity] = useState("");
  const [searchType, setSearchType] = useState("All");

  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setUserName(user.fullName || "Tenant");
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  const toggleFavorite = (id: number) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  const openForm = (houseId: number) => {
  navigate("/interestform", { state: { houseId } });
};


  const filteredHouses = houseList.filter((house) => {
    const matchesCity = house.location
      .toLowerCase()
      .includes(searchCity.toLowerCase());
    const matchesType =
      searchType === "All" || house.title.toLowerCase().includes(searchType.toLowerCase());
    const matchesFavorite = showOnlyFavorites
      ? favoriteIds.includes(house.id)
      : true;
    return matchesCity && matchesType && matchesFavorite;
  });

  return (
    <div className="min-h-screen px-6 py-10 md:px-14 bg-gradient-to-br from-[#1f1f1f] via-[#2c2c2c] to-[#1a1a1a] text-white font-sans">
      {/* Top Filters */}
      <div className="flex flex-wrap justify-between items-center mb-8">
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <input
            type="text"
            placeholder="Search by area"
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
            className="bg-[#2f2f2f] text-white px-4 py-2 rounded border border-gray-600 w-64"
          />
          <select
            value={searchType}
            onChange={(e) => setSearchType(e.target.value)}
            className="bg-[#2f2f2f] text-white px-4 py-2 rounded border border-gray-600"
          >
            <option value="All">All Types</option>
            <option value="1 RK">1 RK</option>
            <option value="1 BHK">1 BHK</option>
            <option value="2 BHK">2 BHK</option>
          </select>
          <button
            onClick={() => setShowOnlyFavorites((prev) => !prev)}
            className="bg-[#444] hover:bg-[#666] text-white px-4 py-2 rounded"
          >
            {showOnlyFavorites ? "Show All" : "Show Favorites"}
          </button>
        </div>

        <div className="flex items-center gap-4 mt-4 sm:mt-0">
          <div className="bg-blue-500 px-4 py-2 rounded-full shadow font-semibold">
            👋 Welcome, {userName}
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Housing List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredHouses.map((house) => (
          <div
            key={house.id}
            className="bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/10 overflow-hidden"
          >
            <img src={house.image} alt={house.title} className="w-full h-48 object-cover" />
            <div className="p-5">
              <h3 className="text-xl font-semibold">{house.title}</h3>
              <p className="flex items-center gap-1 text-sm text-gray-300">
                <FaMapMarkerAlt className="text-yellow-400" /> {house.location}
              </p>
              <p className="flex items-center gap-1 text-sm text-gray-300">
                <FaPhoneAlt className="text-blue-400" /> {house.contact}
              </p>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-sm bg-[#2f2f2f] px-3 py-1 rounded-full">
                  {house.price}
                </span>
                <button
                  onClick={() => openForm(house.id)}
                  className="bg-[#444] hover:bg-[#666] text-white text-sm px-4 py-1 rounded"
                >
                  Check Availability
                </button>
              </div>
            </div>
            <div
              className="absolute top-2 right-2 cursor-pointer text-red-500 text-2xl"
              onClick={() => toggleFavorite(house.id)}
            >
              {favoriteIds.includes(house.id) ? "❤️" : "🤍"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TenantDashboard;

