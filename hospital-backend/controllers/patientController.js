import Patient from "../models/Patient.js"

export const getAllPatientsController = async (req, res) => {
  try {
    const patients = await Patient.find().populate('user', 'name email')
    return res.status(200).json({ success: true, message: "All Patients fetched successfully", patients });
  } catch (error) {
    return res.status(500).json({ success: false, error });
  }
};

export const getPatientController = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id).populate('user', 'name email')
    return res.status(200).json({ success: true, message: "Patient Fetched Successfully", patient });
  } catch (error) {
    return res.status(500).json({ success: false, error });
  }
};

export const createPatientController = async (req, res) => {
  try {
    const patient = new Patient(req.body);
    await patient.save();
    return res.status(201).json({ success: true, message: "Patient Created Successfully", patient });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to create Patient", error });
  }
};

export const updatePatientController = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!patient) return res.status(404).json({ success: false, message: "Patient not found" });
    return res.status(200).json({ success: true, message: "Patient Updated Successfully", patient });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update Patient", error });
  }
};

export const deletePatientController = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);
    if (!patient) return res.status(404).json({ success: false, message: "Patient not found" });
    return res.status(200).json({ success: true, message: "Patient Deleted Successfully", patient });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to delete Patient", error });
  }
};