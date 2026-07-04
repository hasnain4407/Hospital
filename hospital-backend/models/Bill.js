import mongoose from "mongoose";


const billSchema = new mongoose.Schema({
  billId: { type: String, unique: true }, // Auto-ID ke liye
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
  amount: { type: Number, required: true, default: 2000 }, // Default 2000
  description: { type: String, default: "Consultation Fee" },
  status: { type: String, enum: ['Pending', 'Paid', 'Cancelled'], default: 'Pending' },
  createdAt: { type: Date, default: Date.now }
});

const Bill = mongoose.model('Bill', billSchema);
export default Bill;
