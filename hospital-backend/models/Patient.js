import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    hospitalId: {
      type: String,
      unique: true,
      
    },

    age: {
      type: Number,
      required: true,
    },

    gender: {
      type: String,
      required: true,
    },

    contact: {
      type: String,
      required: true,
    },

    address: {
      type: String,
    },

    disease: {
      type: String,
    },

    admittedDate: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const Patient = mongoose.model("Patient", patientSchema);
export default Patient;