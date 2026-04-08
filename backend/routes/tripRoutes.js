const express =require ("express");

function createTripRoutes(tripController){
const router =express.Router();

router.get("/",(req,res)=> tripController.getAllTrips(req,res));
router.post("/",(req,res) =>tripController.addTrip(req,res));

return router;
}
module.exports=createTripRoutes;