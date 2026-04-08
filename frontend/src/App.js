import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import TripList from "./components/TripList";
import TripForm from "./components/TripForm";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";
const getErrorMessage = (error, fallbackMessage) =>
  error?.response?.data?.error || fallbackMessage;

function App() {
  const [trips, setTrips] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingTrip, setEditingTrip] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchTrips = async () => {
    try {
      setIsLoading(true);
      setError("");
      const { data } = await axios.get(`${API_URL}/trips`);
      setTrips(data);
    } catch (fetchError) {
      setError("Unable to load trips. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, []);

  const handleCreateTrip = async (tripPayload) => {
try {
    setError("");
    const { data } = await axios.post(`${API_URL}/trips`, tripPayload);
    setTrips((currentTrips) => [...currentTrips, data]);
    setSuccess("Trip added successfully ✅");
  } catch (createError) {
    const message = getErrorMessage(createError, "Failed to create trip.");
    setError(message);
  }
  };

  const handleUpdateTrip = async (tripId, tripPayload) => {
    try {
      setError("");
      const { data } = await axios.put(`${API_URL}/trips/${tripId}`, tripPayload);
      setTrips((currentTrips) =>
        currentTrips.map((trip) => (String(trip.id) === String(tripId) ? data : trip))
      );
      setEditingTrip(null);
    } catch (updateError) {
      const message = getErrorMessage(updateError, "Failed to update trip.");
      setError(message);
      throw updateError;
    }
  };

  const handleDeleteTrip = async (tripId) => {
    try {
      setError("");
      await axios.delete(`${API_URL}/trips/${tripId}`);
      setTrips((currentTrips) =>
        currentTrips.filter((trip) => String(trip.id) !== String(tripId))
      );
      if (String(editingTrip?.id) === String(tripId)) {
        setEditingTrip(null);
      }
    } catch (deleteError) {
      const message = getErrorMessage(deleteError, "Failed to delete trip.");
      setError(message);
    }
  };

  const filteredTrips = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    if (!normalizedSearch) return trips;

    return trips.filter(
      (trip) =>
        (trip.name || "").toLowerCase().includes(normalizedSearch) ||
        (trip.location || "").toLowerCase().includes(normalizedSearch)
    );
  }, [searchTerm, trips]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f0fdf4]">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-6 h-80 w-80 rounded-full bg-emerald-300/35 blur-3xl" />
        <div className="absolute -right-28 top-0 h-80 w-80 rounded-full bg-cyan-300/30 blur-3xl" />
      </div>

      <nav className="sticky top-0 z-20 border-b border-emerald-700 bg-[#16a34a] text-white shadow-lg">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 text-sm font-bold text-white shadow-md">
              JH
            </div>
            <p className="text-base font-semibold">Jordan Hikes 🇯🇴</p>
          </div>
          <div className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white">
            {trips.length} hiking plans
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 md:space-y-12 md:py-12">
        <header className="rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-700 to-emerald-500 p-8 text-white shadow-xl md:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300">
            Discover Jordan On Foot
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight md:text-6xl">
            Explore Hiking in Jordan
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-emerald-50">
            From Petra trails to Wadi Rum canyons and Ajloun forests, plan unforgettable
            adventures across Jordan with a travel-ready hiking dashboard.
          </p>
        </header>

        <section className="grid gap-5 rounded-3xl border border-emerald-200 bg-emerald-50 p-6 shadow-sm md:grid-cols-3">
          <article className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">Petra</h3>
            <p className="mt-1 text-sm text-slate-600">
              Walk ancient rose-red paths and dramatic canyon routes.
            </p>
          </article>
          <article className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">Wadi Rum</h3>
            <p className="mt-1 text-sm text-slate-600">
              Experience desert hikes among sandstone mountains and dunes.
            </p>
          </article>
          <article className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">Ajloun</h3>
            <p className="mt-1 text-sm text-slate-600">
              Explore pine forests, rolling hills, and cool nature trails.
            </p>
          </article>
        </section>

        <section className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <TripForm
              onSubmit={editingTrip ? handleUpdateTrip : handleCreateTrip}
              editingTrip={editingTrip}
              onCancelEdit={() => setEditingTrip(null)}
            />
          </div>

          <div className="space-y-4 lg:col-span-8">
            <div className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="grow">
                  <label
                    htmlFor="trip-search"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Search Jordan hikes by name or location
                  </label>
                  <input
                    id="trip-search"
                    type="text"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Search Petra, Wadi Rum, Ajloun..."
                    className="w-full rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#16a34a] focus:bg-white focus:ring-4 focus:ring-emerald-100"
                  />
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-slate-700">
                  {filteredTrips.length} destinations
                </div>
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}
            {success && (
  <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
    {success}
  </div>
)}

            <TripList
              trips={filteredTrips}
              isLoading={isLoading}
              onEdit={setEditingTrip}
              onDelete={handleDeleteTrip}
            />
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
