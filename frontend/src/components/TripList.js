import TripCard from "./TripCard";
import LoadingState from "./LoadingState";
import EmptyState from "./EmptyState";

function TripList({ trips, isLoading, onEdit, onDelete }) {
  if (isLoading) {
    return <LoadingState />;
  }

  if (!trips.length) {
    return <EmptyState />;
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {trips.map((trip) => (
        <TripCard key={trip.id} trip={trip} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default TripList;