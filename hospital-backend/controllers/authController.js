import User from "../models/User.js";
import Doctor from "../models/Doctor.js";
import Patient from "../models/Patient.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { sendEmail } from "../middleware/SendEmail.js";


export const registerController = async (req, res) => {
  try {
    const { name, email, password, role, specialization, contact, age, gender, address, disease } = req.body;

    // 1. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already registered" });
    }

    // 2. Hash Password manually (Kyunki humne pre-save hata diya tha)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Create Basic User
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role.toLowerCase(),
    });

    let profileData = null;
    const userRole = role.toLowerCase();

    // 4. Logic for DOCTOR
    if (userRole === "doctor") {
      const count = await Doctor.countDocuments();
      profileData = await Doctor.create({
        user: user._id,
        hospitalId: `D-${String(count + 1).padStart(3, "0")}`,
        specialization,
        contact,
      });
    }

    // 5. Logic for PATIENT
    if (userRole === "patient") {
      const count = await Patient.countDocuments();
      profileData = await Patient.create({
        user: user._id,
        hospitalId: `P-${String(count + 1).padStart(3, "0")}`,
        age,
        gender,
        contact,
        address,
        disease,
      });
    }

    // 6. Send Final Response
    return res.status(201).json({
      success: true,
      message: `${role} Registered Successfully`,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      profile: profileData, // Yahan Hospital ID nazar aayegi
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: error.message });
  }
};
export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Password is incorrect",
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // ✅ COOKIE SET KARO
    res
      .status(200)
      .cookie("token", token, {
        httpOnly: true,
        secure: false, // production me true
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 din
      })
      .json({
        success: true,
        message: "Login Successful",
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const getMeController = async (req, res) => {
  try {
    let data = {
      user: req.user,
    };

    // Agar doctor hai to uska Doctor profile bhi return karo
    if (req.user.role === "doctor") {
      const doctor = await Doctor.findOne({ user: req.user._id });
      if (doctor) data.doctor = doctor;
    }

    // Agar patient hai to uska Patient profile bhi return karo
    if (req.user.role === "patient") {
      const patient = await Patient.findOne({ user: req.user._id });
      if (patient) data.patient = patient;
    }

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const logoutController = async (req, res) => {
  res.cookie("token", null, {
    httpOnly: true,
    expires: new Date(Date.now()),
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};
export const resetPasswordRequestController = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: "Please provide an email" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found with this email",
      });
    }

    const resetToken = user.getResetPasswordToken();
    await user.save({ validateBeforeSave: false });

    const resetPasswordUrl = `http://localhost:5173/reset-password/${resetToken}`;
    const message = `Aapka password reset link ye hai: \n\n ${resetPasswordUrl}`;

    await sendEmail({
      email: user.email,
      subject: "Hospital Management Password Reset",
      message,
    });

    res.status(200).json({
      success: true,
      message: `Email sent to: ${user.email}`,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};
export const resetPasswordController = async (req, res) => {
  try {
    const hashedToken = crypto
      .createHash("sha256")
      .update(req.params.token)
      .digest("hex");

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpire: { $gt: Date.now() },
    });

    if (!user)
      return res.status(400).json({ success: false, message: "Token invalid or expired" });

    if (req.body.password !== req.body.confirmPassword)
      return res.status(400).json({ success: false, message: "Passwords do not match" });

    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Password updated successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
export const updatePasswordController = async (req, res) => {
  try {
    const { oldPassword, newPassword, confirmNewPassword } = req.body

    const user = await User.findById(req.user._id).select('+password')

    const isMatch = await bcrypt.compare(oldPassword, user.password)
    if (!isMatch)
      return res.status(400).json({ success: false, message: "Old password incorrect" })

    if (newPassword !== confirmNewPassword)
      return res.status(400).json({ success: false, message: "Passwords do not match" })

    const salt = await bcrypt.genSalt(10)
    user.password = await bcrypt.hash(newPassword, salt)
    await user.save()

    res.status(200).json({ success: true, message: "Password updated successfully" })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
export const updateProfileController = async (req, res) => {
  try {
    const { name, email } = req.body
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, email },
      { new: true }
    )
    res.status(200).json({ success: true, message: "Profile updated successfully", user })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}