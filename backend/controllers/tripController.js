class TripController {
    constructor(tripService) {
        this.tripService = tripService;
    }

    getAllTrips(req, res) {
        try {
            const trips = this.tripService.getAllTrips();
            res.json(trips);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    addTrip(req, res) {
        try {
            const trip = req.body;
            const newTrip = this.tripService.addTrip(trip);
            res.status(201).json(newTrip);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = TripController;