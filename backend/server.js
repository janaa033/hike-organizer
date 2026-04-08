const express = require("express");
const cors = require("cors");
const fs = require("fs/promises");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_PATH = path.join(__dirname, "trips.json");

app.use(cors());
app.use(express.json());

const isNonEmptyString = (value) =>
  typeof value === "string" && value.trim().length > 0;
const allowedDifficulties = new Set(["Easy", "Moderate", "Hard"]);
const isValidDateFormat = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value);

const validateTripPayload = (payload) => {
  const { name, location, date, difficulty, notes, image } = payload;

  if (!isNonEmptyString(name)) return "Trip name is required.";
  if (!isNonEmptyString(location)) return "Trip location is required.";
  if (!isNonEmptyString(date)) return "Trip date is required.";
  if (!isNonEmptyString(difficulty)) return "Trip difficulty is required.";
  if (!isValidDateFormat(date.trim())) return "Date must be in YYYY-MM-DD format.";
  if (!allowedDifficulties.has(difficulty.trim())) {
    return "Difficulty must be Easy, Moderate, or Hard.";
  }
  if (notes !== undefined && typeof notes !== "string") {
    return "Trip notes must be text.";
  }
  if (image !== undefined && typeof image !== "string") {
    return "Trip image must be a URL string.";
  }

  return null;
};

const readTrips = async () => {
  try {
    const raw = await fs.readFile(DATA_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
};

const writeTrips = async (trips) => {
  await fs.writeFile(DATA_PATH, JSON.stringify(trips, null, 2), "utf-8");
};

app.get("/trips", async (_req, res, next) => {
  try {
    const trips = await readTrips();
    res.status(200).json(trips);
  } catch (error) {
    next(error);
  }
});

app.post("/trips", async (req, res, next) => {
  try {
    const validationError = validateTripPayload(req.body);
    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    const trips = await readTrips();
    const newTrip = {
      id: Date.now(),
      name: req.body.name.trim(),
      location: req.body.location.trim(),
      date: req.body.date.trim(),
      difficulty: req.body.difficulty.trim(),
      notes: (req.body.notes || "").trim(),
      image: (req.body.image || "").trim(),
      createdAt: new Date().toISOString(),
    };

    trips.push(newTrip);
    await writeTrips(trips);
    return res.status(201).json(newTrip);
  } catch (error) {
    next(error);
  }
});

app.put("/trips/:id", async (req, res, next) => {
  try {
    const tripId = req.params.id?.trim();
    if (!tripId) {
      return res.status(400).json({ error: "Invalid trip ID." });
    }

    const validationError = validateTripPayload(req.body);
    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    const trips = await readTrips();
    const tripIndex = trips.findIndex((trip) => String(trip.id) === tripId);

    if (tripIndex === -1) {
      return res.status(404).json({ error: "Trip not found." });
    }

    const updatedTrip = {
      ...trips[tripIndex],
      name: req.body.name.trim(),
      location: req.body.location.trim(),
      date: req.body.date.trim(),
      difficulty: req.body.difficulty.trim(),
      notes: (req.body.notes || "").trim(),
      image: (req.body.image || "").trim(),
      updatedAt: new Date().toISOString(),
    };

    trips[tripIndex] = updatedTrip;
    await writeTrips(trips);
    return res.status(200).json(updatedTrip);
  } catch (error) {
    next(error);
  }
});

app.delete("/trips/:id", async (req, res, next) => {
  try {
    const tripId = req.params.id?.trim();
    if (!tripId) {
      return res.status(400).json({ error: "Invalid trip ID." });
    }

    const trips = await readTrips();
    const nextTrips = trips.filter((trip) => String(trip.id) !== tripId);

    if (nextTrips.length === trips.length) {
      return res.status(404).json({ error: "Trip not found." });
    }

    await writeTrips(nextTrips);
    return res.status(200).json({ message: "Trip deleted successfully." });
  } catch (error) {
    next(error);
  }
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: "Internal server error." });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});