const employeeModel = require('../Models/employee.model');
const bcrypt = require('bcrypt');
const { generatetoken } = require("../Middleware/Auth");
// const authModel = require('../Models/Auth.model');
const mail = require("../Utils/Mail");
const generateotp = require("../Utils/generateotp");

// Register Employee
const employeeRegister = async (req, res) => {
    try {
        const user = req.body;

        const existUser = await employeeModel.findOne({ mobileNumber: user.mobileNumber });

        if (existUser) {
            const error = new Error("You are already registered");
            error.statusCode = 400;
            throw error;
        }

        const hashedpassword = await bcrypt.hash(user.password, 10);
        user.password = hashedpassword;

        const userData = await new employeeModel(user).save();
        res.status(201).send({ message: "User data created successfully", data: userData });

    } catch (err) {
        res.status(err.statusCode || 500).send({ message: err.message || "Error when creating user" });
    }
};


// Login with Password
const userLogincontroller = async (req, res) => {
    try {
        const { mobileNumber, password } = req.body;
        const existUser = await employeeModel.findOne({ mobileNumber: mobileNumber });

        if (!existUser) {
            const error = new Error("You are not registered");
            error.statusCode = 404; // not found
            throw error;
        }

        const comparePassword = await bcrypt.compare(password, existUser.password);

        if (!comparePassword) {
            const error = new Error("Incorrect credentials");
            error.statusCode = 401;
            throw error;
        }

        const token = await generatetoken(existUser._id);
        res.status(200).send({ message: "User login successfully", data: { token: token } });

    } catch (err) {
        res.status(err.statusCode || 500).send({ message: err.message || "Error when logging in" });
    }
};



// Send OTP Login
const UserLoginwithOTP = async (req, res) => {
  try {
    const { email } = req.body;
    const existUser = await employeeModel.findOne({ email:email });

    if (!existUser) {
      return res.status(404).send({ message: "You are not registered" });
      error.statusCode = 400
      throw error;
    }

    const otp = await generateotp();
    existUser.otp = otp;
    existUser.otpExpiry = new Date(Date.now() + 5 * 60 * 1000);
    await existUser.save();

    await mail(email, otp);

    return res.status(200).send({
      message: "OTP sent successfully. Please verify to continue."
    });
  } catch (error) {
    return res.status(error.statusCode || 500).send({
      message: error.message || "Error when sending OTP",
    });
  }
};

// Verify OTP
const UserverifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const existUser = await employeeModel.findOne({ email });
    if (!existUser) {
      return res.status(404).send({ message: "You are not registered" });
    }

    if (existUser.otp !== otp) {
      return res.status(400).send({ message: "Incorrect OTP" });
    }

    if (Date.now() > existUser.otpExpiry.getTime()) {
      return res.status(400).send({ message: "OTP expired" });
    }

    // OTP is valid — generate token
    const token = await generatetoken(existUser._id);

    return res.status(200).send({
      message: "OTP verified successfully",
      data: { token }
    });

  } catch (err) {
    return res.status(500).send({
      message: "Error when verifying OTP",
      error: err.message
    });
  }
};


//forgot password
const Forgotpassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).send({ message: 'Email is required' });
    }

    const user = await employeeModel.findOne({ email });
    if (!user) {
      return res.status(200).send({ message: 'If that email exists, we sent an OTP' });
    }

    const otp = generateotp();
    user.otp = otp;
    user.otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    try {
      await mail(user.email, otp);
    } catch (mailErr) {
      console.error('Error sending OTP email:', mailErr);
    }

    return res.status(200).send({ message: 'OTP sent to your email' });

  } catch (err) {
    console.error(err);
    res.status(500).send({ message: 'Server error', error: err.message });
  }
};

// Reset password

const Resetpassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const user = await employeeModel.findOne({ email });

    if (!user || !user.otp || !user.otpExpiry) {
      return res.status(400).send({ message: 'Invalid or expired OTP' });
    }

    if (user.otp !== otp) {
      return res.status(400).send({ message: 'Incorrect OTP' });
    }

    if (Date.now() > user.otpExpiry.getTime()) {
      return res.status(400).send({ message: 'OTP expired' });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    user.otp = null;
    user.otpExpiry = null;
    await user.save();

    return res.status(200).send({ message: 'Password reset successful' });

  } catch (err) {
    console.error(err);
    res.status(500).send({ message: 'Server error', error: err.message });
  }
};

// Show Profile
const showProfileController = async (req, res) => {
  try {
    const userId = req.user.id;
    const showUser = await employeeModel.findById(userId).select({ password: 0 });
    return res.status(200).send({
      message: "User profile fetched successfully",
      data: showUser
    });
  } catch (error) {
    return res.status(500).send({
      message: "Error when showing user",
      error: error.message
    });
  }
};

module.exports = {
  employeeRegister,
  userLogincontroller,
  UserLoginwithOTP,
  UserverifyOtp,
  Resetpassword,
  Forgotpassword,
  showProfileController
};




