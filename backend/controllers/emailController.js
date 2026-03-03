
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const { generateOtp } = require('../Email/GenerateOtp');
const { sendOtpEmail } = require('../Email/Send-Otp');
exports.sendOtp = async (req, res) => {
    try {
        const { name, email } = req.body || {};
        if (!email) {
            return res.status(400).json({ message: "Email is required" });
        }
        let user = await User.findOne({ email });
        if (!user) {
            if (!name) {
                return res.status(400).json({ message: "Name is required" });
            }
            user = await User.create({ name, email });
        }
        const otp = generateOtp();
        user.otp = otp;
        user.otpExpiry = Date.now() + 5 * 60 * 1000; // 5 minutes
        await user.save();
        await sendOtpEmail(email, otp);
        res.status(200).json({
            success: true, 
            message: "OTP sent successfully",
            name: user.name,
 });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
exports.verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body || {};
        if (!email || !otp) {
            return res.status(400).json({ message: "Email and OTP are required" });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        if (user.otp !== otp || !user.otp) {
            return res.status(400).json({ message: "Invalid OTP" });
        }
        if (user.otpExpiry < Date.now()) {
            return res.status(400).json({ message: "OTP has expired" });
        }
        user.otp = undefined;
        user.otpExpiry = undefined;
        await user.save();
        const token = jwt.sign({ userId: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.status(200).json({ success: true, message: "OTP verified successfully", token });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}