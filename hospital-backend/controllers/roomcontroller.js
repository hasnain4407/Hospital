import Room from "../models/Room.js";

export const getAllRoomController = async (req, res) => {
  try {
    const rooms = await Room.find().populate({
  path: 'patient_id',
  populate: { path: 'user', select: 'name email' }
});
    return res.status(200).json({ 
      success: true, 
      message: "All Rooms fetched successfully", 
      rooms: rooms || [] 
    });
  } catch (error) {
    console.log("Fetch Error:", error.message);
    return res.status(500).json({ success: false, error: error.message });
  }
};
export const getRoomController = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id).populate('patient_id', 'name');
    if (!room) return res.status(404).json({ success: false, message: "Room not found" });
    return res.status(200).json({ success: true, message: "Room Fetched Successfully", room });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
export const createRoomController = async (req, res) => {
  try {
    const roomCount = await Room.countDocuments();
    const room_number = `R-${String(roomCount + 1).padStart(3, "0")}`;
    
    const room = new Room({ ...req.body, room_number });
    await room.save();
    return res.status(201).json({ success: true, message: "Room Created Successfully", room });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to create Room", error });
  }
};
export const updateRoomController = async (req, res) => {
  try {
    let updateData = { ...req.body };
    
    // Agar room khali hai toh patient_id remove kar do
    if (updateData.availability === "Available" || !updateData.patient_id) {
      updateData.patient_id = null;
    }

    const room = await Room.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!room) return res.status(404).json({ success: false, message: "Room not found" });
    
    return res.status(200).json({ success: true, message: "Room Updated Successfully", room });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update Room", error: error.message });
  }
};
export const deleteRoomController = async (req, res) => {
  try {
    const room = await Room.findByIdAndDelete(req.params.id);
    if (!room) return res.status(404).json({ success: false, message: "Room not found" });
    return res.status(200).json({ success: true, message: "Room Deleted Successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to delete Room", error: error.message });
  }
};