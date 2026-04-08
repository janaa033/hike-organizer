class TripService {
    constructor(tripRepository) {
        this.tripRepository = tripRepository;
    }

    getAllTrips() {
        return this.tripRepository.getAllTrips();
    }

    addTrip(trip) {
        if (!trip.name || trip.name.trim() === "") {
            throw new Error("Trip name is required.");
        }

        if (!trip.location || trip.location.trim() === "") {
            throw new Error("Trip location is required.");
        }

        if (!trip.date || trip.date.trim() === "") {
            throw new Error("Trip date is required.");
        }

        if (!trip.difficulty || trip.difficulty.trim() === "") {
            throw new Error("Trip difficulty is required.");
        }

        const allowedDifficulties = ["Easy", "Moderate", "Hard"];

        if (!allowedDifficulties.includes(trip.difficulty)) {
            throw new Error("Difficulty must be Easy, Moderate, or Hard.");
        }

        const newTrip = {
            id: Date.now(),
            name: trip.name,
            location: trip.location,
            date: trip.date,
            difficulty: trip.difficulty,
            notes: trip.notes || "",
            image: trip.image || "",
            createdAt: new Date().toISOString()
        };

        const trips = this.tripRepository.getAllTrips();
        trips.push(newTrip);
        this.tripRepository.saveAllTrips(trips);

        return newTrip;
    }
}

module.exports = TripService;