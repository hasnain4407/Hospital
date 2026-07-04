import mongoose from "mongoose";
import crypto from 'crypto'
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // select: false hata dein abhi ke liye check karne ko
    role: { type: String, enum: ["admin", "doctor", "patient"], default: "patient" },
    // Schema mein yeh fields add karo
resetPasswordToken: { type: String },
resetPasswordExpire: { type: Date },
}, { timestamps: true });

// HASHING WALA PURA PRE-SAVE BLOCK DELETE KAR DEIN

// Sirf Compare Password rehne dein
userSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};



// Method add karo
userSchema.methods.getResetPasswordToken = function () {
  const resetToken = crypto.randomBytes(20).toString('hex')
  this.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex')
  this.resetPasswordExpire = Date.now() + 15 * 60 * 1000 // 15 minutes
  return resetToken
}

export default mongoose.model("User", userSchema);