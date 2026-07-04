import Doctor from "../models/Doctor.js";

export const getAllDoctorsController = async (req, res) => {
  try {
    const doctors = await Doctor.find().populate('user', 'name email')
    return res.status(200).json({ success: true, message: "All Doctors fetched successfully", doctors });
  } catch (error) {
    return res.status(500).json({ success: false, error });
  }
};

export const getDoctorController = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).populate('user', 'name email')
    return res.status(200).json({ success: true, message: "Doctor Fetched Successfully", doctor });
  } catch (error) {
    return res.status(500).json({ success: false, error });
  }
};

export const createDoctorController = async (req, res) => {
  try {
    const { userId, specialization, contact } = req.body;

    // 1. Check karein ke ye user exist karta hai ya nahi
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // 2. Hospital ID generate karein (Wahi logic jo Register mein tha)
    const count = await Doctor.countDocuments();
    const hospitalId = `D-${String(count + 1).padStart(3, "0")}`;

    // 3. Doctor Profile create karein
    const newDoctor = await Doctor.create({
      user: userId,
      hospitalId,
      specialization,
      contact,
    });

    res.status(201).json({
      success: true,
      message: "Doctor Profile Created Successfully",
      doctor: newDoctor
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateDoctorController = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!doctor) return res.status(404).json({ success: false, message: "Doctor not found" });
    return res.status(200).json({ success: true, message: "Doctor Updated Successfully", doctor });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update Doctor", error });
  }
};

export const deleteDoctorController = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);
    if (!doctor) return res.status(404).json({ success: false, message: "Doctor not found" });
    return res.status(200).json({ success: true, message: "Doctor Deleted Successfully", doctor });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to delete Doctor", error });
  }
};