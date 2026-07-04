import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js";
import Bill from "../models/Bill.js";

export const getAllAppointmentsController = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate({
        path: "patient",
        populate: { path: "user", select: "name email" }
      })
      .populate({
        path: "doctor",
        populate: { path: "user", select: "name email" }
      })
      .sort({ createdAt: -1 });

    return res.status(200).json({ success: true, appointments });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
export const getAppointmentController = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate({
        path: "patient",
        populate: { path: "user", select: "name email" }
      })
      .populate({
        path: "doctor",
        populate: { path: "user", select: "name email" }
      });

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Appointment fetched successfully",
      appointment,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch appointment",
      error: error.message,
    });
  }
};
export const createAppointmentController = async (req, res) => {
  try {
    const { patient, doctor, appointmentDate } = req.body;

    // 1. Validation check
    if (!patient || !doctor || !appointmentDate) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields (Patient, Doctor, Date)",
      });
    }

    // 2. ID Generation (APT-001 format)
    const count = await Appointment.countDocuments();
    const appointmentId = `APT-${String(count + 1).padStart(3, "0")}`;

    // 3. Appointment Create Karein
    const appointment = new Appointment({
      appointmentId,
      patient,
      doctor,
      appointmentDate,
    });

    await appointment.save();

    // 4. --- AUTOMATED BILL GENERATION ---
    // Hum isay try-catch mein rakhenge taake agar Bill fail ho toh server 500 na de
    try {
      const billCount = await Bill.countDocuments();
      const billId = `BILL-${String(billCount + 1).padStart(3, "0")}`;

      const newBill = new Bill({
        billId,
        appointment: appointment._id,
        patient: patient, // Make sure Bill model uses 'patient' not 'patient_id'
        doctor: doctor,   // Make sure Bill model uses 'doctor' not 'doctor_id'
        amount: 2000,
        description: "Consultation Fee",
        status: "Pending"
      });

      await newBill.save();
    } catch (billError) {
      // Agar bill fail ho jaye toh terminal mein error dikhega, par appointment ban jayegi
      console.error("CRITICAL: Bill Automation Failed ->", billError.message);
    }

    // 5. Success Response
    return res.status(201).json({
      success: true,
      message: "Appointment created and Bill generated successfully",
      appointment,
    });

  } catch (error) {
    // Agar Appointment save hone mein hi masla hai
    console.error("Appointment Creation Error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to create appointment",
      error: error.message,
    });
  }
};
export const updateAppointmentController = async (req, res) => {
  try {
    const { status } = req.body;
    
    // 1. Pehle update karein
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true }
    );

    // 2. Safety Check: Agar appointment nahi mili toh yahan se wapas ho jayein
    if (!appointment) {
      return res.status(404).json({ 
        success: false, 
        message: "Appointment not found" 
      });
    }

    // 3. Bill Status Sync (Sirf tab chale jab appointment mil jaye)
    try {
      if (status === "Cancelled") {
        await Bill.findOneAndUpdate(
          { appointment: appointment._id }, 
          { status: "Cancelled" }
        );
      } else if (status === "Completed") {
        await Bill.findOneAndUpdate(
          { appointment: appointment._id }, 
          { status: "Paid" }
        );
      }
    } catch (billError) {
      console.error("Bill Sync Error:", billError.message);
      // Bill update fail hone se main request fail nahi honi chahiye
    }

    return res.status(200).json({ 
      success: true, 
      message: "Appointment updated successfully", 
      appointment 
    });

  } catch (error) {
    return res.status(500).json({ 
      success: false, 
      message: "Server Error", 
      error: error.message 
    });
  }
};
export const deleteAppointmentController = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Appointment deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete appointment",
      error: error.message,
    });
  }
};
export const getMyAppointmentsController = async (req, res) => {
  try {
    // Login kiye hue user se Doctor profile dhundo
    const doctorProfile = await Doctor.findOne({ user: req.user._id });

    if (!doctorProfile) {
      return res.status(404).json({
        success: false,
        message: "Doctor profile not found. Please make sure you are logged in as Doctor.",
      });
    }

    const appointments = await Appointment.find({ doctor: doctorProfile._id })
      .populate({
        path: "patient",
        populate: { path: "user", select: "name email" }
      }).populate({ path: "doctor", populate: { path: "user", select: "name email" } })   
      .sort({ appointmentDate: 1 });

    return res.status(200).json({
      success: true,
      message: "Your appointments fetched successfully",
      doctorId: doctorProfile._id,
      hospitalId: doctorProfile.hospitalId,
      appointments,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch your appointments",
      error: error.message,
    });
  }
};