const fs=require("fs");
const path =require("path");

class TripRepository{
    constructor(){
            this.filePath = path.join(__dirname, "../data/trips.json");
}
getAllTrips(){
const data= fs.readFileSync(this.filePath,"utf-8");
return JSON.parse(data);
}
saveAllTrips(trips){
    fs.writeFileSync(this.filePath, JSON.stringify(trips,null,2));
}
}
module.exports=TripRespository;