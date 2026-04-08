import { useEffect, useState } from "react";

const initialState = {
  name: "",
  location: "",
  date: "",
  difficulty: "Moderate",
  notes: "",
  image: "",
};

function TripForm({ onSubmit, editingTrip, onCancelEdit }) {
  const [formData, setFormData] = useState(initialState);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editingTrip) {
      setFormData({
        name: editingTrip.name || "",
        location: editingTrip.location || "",
        date: editingTrip.date || "",
        difficulty: editingTrip.difficulty || "Moderate",
        notes: editingTrip.notes || "",
        image: editingTrip.image || "",
      });
      setError("");
    } else {
      setFormData(initialState);
    }
  }, [editingTrip]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) return "Trip name is required.";
    if (!formData.location.trim()) return "Trip location is required.";
    if (!formData.date.trim()) return "Trip date is required.";
    if (!formData.difficulty.trim()) return "Trip difficulty is required.";
    return null;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setError("");
      setIsSubmitting(true);
      if (editingTrip) {
        await onSubmit(editingTrip.id, formData);
      } else {
        await onSubmit(formData);
      }
      if (!editingTrip) {
        setFormData(initialState);
      }
    } catch (submitError) {
      const message =
        submitError?.response?.data?.error ||
        "Failed to save trip. Please try again.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm md:p-7"
    >
      <h2 className="mb-1 text-2xl font-semibold text-slate-900">
        {editingTrip ? "Edit Hiking Plan" : "Add a Jordan Hike"}
      </h2>
      <p className="mb-5 text-sm text-slate-500">
        Build your hiking itinerary across Jordan.
      </p>

      {error && (
        <div className="mb-4 rounded-md border border-red-200 bg-red-100 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="trip-name">
            Hike title
          </label>
          <input
            id="trip-name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Petra Monastery Trail"
            className="w-full rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#16a34a] focus:bg-white focus:ring-4 focus:ring-emerald-100"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="trip-location">
            Location
          </label>
          <input
            id="trip-location"
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Petra, Ma'an"
            className="w-full rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#16a34a] focus:bg-white focus:ring-4 focus:ring-emerald-100"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="trip-date">
            Date
          </label>
          <input
            id="trip-date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-slate-800 outline-none transition focus:border-[#16a34a] focus:bg-white focus:ring-4 focus:ring-emerald-100"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="trip-difficulty">
            Difficulty
          </label>
          <select
            id="trip-difficulty"
            name="difficulty"
            value={formData.difficulty}
            onChange={handleChange}
            className="w-full rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-slate-800 outline-none transition focus:border-[#16a34a] focus:bg-white focus:ring-4 focus:ring-emerald-100"
          >
            <option value="Easy">Easy</option>
            <option value="Moderate">Moderate</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="trip-image">
            Image URL
          </label>
          <input
            id="trip-image"
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="https://images.unsplash.com/..."
            className="w-full rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#16a34a] focus:bg-white focus:ring-4 focus:ring-emerald-100"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="trip-notes">
            Notes
          </label>
          <textarea
            id="trip-notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Water stops, guide, sunrise timing (optional)"
            rows={3}
            className="w-full rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#16a34a] focus:bg-white focus:ring-4 focus:ring-emerald-100"
          />
        </div>
      </div>

      <div className="mt-6 flex gap-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-xl bg-[#16a34a] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-200 transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Saving..." : editingTrip ? "Update Plan" : "Add Hike"}
        </button>

        {editingTrip && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TripForm;
