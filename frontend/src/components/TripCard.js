function TripCard({ trip, onEdit, onDelete }) {
  const difficultyStyles = {
    Easy: "bg-emerald-100 text-emerald-700",
    Moderate: "bg-amber-100 text-amber-700",
    Hard: "bg-rose-100 text-rose-700",
  };

  const placeholderImages = {
    petra:
      "https://images.unsplash.com/photo-1591017403286-fd8493524e1e?auto=format&fit=crop&w=1200&q=80",
    "wadi rum":
      "https://images.unsplash.com/photo-1618828666458-9ac66f7f5b9f?auto=format&fit=crop&w=1200&q=80",
    ajloun:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
    default:
      "https://images.unsplash.com/photo-1464822759844-d150baec0134?auto=format&fit=crop&w=1200&q=80",
  };

  const locationText = `${trip.name || ""} ${trip.location || ""}`.toLowerCase();

  const placeholderImage = locationText.includes("petra")
    ? placeholderImages.petra
    : locationText.includes("wadi rum")
    ? placeholderImages["wadi rum"]
    : locationText.includes("ajloun")
    ? placeholderImages.ajloun
    : placeholderImages.default;

  const tripImage = trip.image?.trim() ? trip.image : placeholderImage;

  return (
    <article className="group overflow-hidden rounded-3xl border border-emerald-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-200/50">
      
      {/* IMAGE */}
      <img
        src={tripImage}
        alt={trip.name}
        className="h-52 w-full object-cover transition duration-500 group-hover:scale-110"
        loading="lazy"
      />

      {/* CONTENT */}
      <div className="p-6">
        
        {/* TITLE + BADGE */}
        <div className="mb-4 flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold text-slate-900">{trip.name}</h3>

          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
              difficultyStyles[trip.difficulty] || "bg-slate-100 text-slate-700"
            }`}
          >
            {trip.difficulty}
          </span>
        </div>

        {/* DETAILS */}
        <div className="space-y-2.5 text-sm text-slate-600">
          
          {/* LOCATION */}
          <p className="flex items-center gap-2">
            <span className="text-base">📍</span>
            <span>
              <span className="font-medium text-slate-700">Location</span>: {trip.location}
            </span>
          </p>

          {/* DATE */}
          <p className="flex items-center gap-2">
            <span className="text-base">🗓️</span>
            <span>
              <span className="font-medium text-slate-700">Date</span>: {trip.date}
            </span>
          </p>

          {/* NOTES */}
          {trip.notes && (
            <p className="rounded-xl bg-slate-50 px-3 py-2">
              <span className="font-medium text-slate-700">Travel notes</span>: {trip.notes}
            </p>
          )}
        </div>

        {/* ACTION BUTTONS */}
        <div className="mt-7 flex gap-3">
          
          {/* EDIT */}
          <button
            type="button"
            onClick={() => onEdit(trip)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:scale-105"
          >
            Edit
          </button>

          {/* DELETE */}
          <button
            type="button"
            onClick={() => {
              const confirmDelete = window.confirm(
                "Are you sure you want to delete this trip?"
              );
              if (confirmDelete) {
                onDelete(trip.id);
              }
            }}
            className="rounded-xl bg-[#16a34a] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-200 transition hover:bg-emerald-700 hover:scale-105"
          >
            Delete
          </button>

        </div>
      </div>
    </article>
  );
}

export default TripCard;