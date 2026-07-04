import Bill from "../models/Bill.js";

export const getAllBillsController = async (req, res) => {
  try {
    const bills = await Bill.find()
      .populate({ path: 'patient', populate: { path: 'user', select: 'name email' } })
      .populate({ path: 'doctor', populate: { path: 'user', select: 'name email' } })
    return res.status(200).json({ success: true, message: "All Bills fetched successfully", bills });
  } catch (error) {
    return res.status(500).json({ success: false, error });
  }
};

export const getBillController = async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id)
      .populate({ path: 'patient', populate: { path: 'user', select: 'name email' } })
      .populate({ path: 'doctor', populate: { path: 'user', select: 'name email' } })
    return res.status(200).json({ success: true, message: "Bill Fetched Successfully", bill });
  } catch (error) {
    return res.status(500).json({ success: false, error });
  }
};

export const createBillController = async (req, res) => {
  try {
    const billCount = await Bill.countDocuments();
    const billId = `BILL-${String(billCount + 1).padStart(3, "0")}`;
    
    const bill = new Bill({ ...req.body, billId });
    await bill.save();
    return res.status(201).json({ success: true, message: "Bill Created Successfully", bill });
  } catch (error) {
    return res.status(500).json({ success: false, error });
  }
};

export const updateBillController = async (req, res) => {
  try {
    const bill = await Bill.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!bill) return res.status(404).json({ success: false, message: "Bill not found" });
    return res.status(200).json({ success: true, message: "Bill Updated Successfully", bill });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update Bill", error });
  }
};

export const deleteBillController = async (req, res) => {
  try {
    const bill = await Bill.findByIdAndDelete(req.params.id);
    if (!bill) return res.status(404).json({ success: false, message: "Bill not found" });
    return res.status(200).json({ success: true, message: "Bill Deleted Successfully", bill });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to delete Bill", error });
  }
};