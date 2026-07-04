import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
  room_number: {
    type: String, 
    unique: true, 
   
  },
  availability: {
    type: String,
    enum: ["Available", "Occupied"],
    default: "Available",
  },
  patient_id: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient", 
    default: null,
  },
}, { timestamps: true });

const Room = mongoose.model("Room", roomSchema);
export default Room;