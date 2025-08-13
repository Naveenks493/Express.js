const express = require('express');
const employeeController = require('../Controllers/employee.controller');
const { verifyToken } = require("../Middleware/Auth")
const router = express.Router(); // handle the routes -api

// router.post("/employee", employeeController.createEmployeeController);

// router.get("/employee/:id", employeeController.getEmployeeController);

// router.put("/updateemployee/:id", employeeController.updateEmployeeController);

// router.delete("/deleteemployee/:id", employeeController.deleteEmployeeController);

router.post("/register", employeeController.employeeRegister);

router.post("/login", employeeController.userLogincontroller);

router.post("/otplogin", employeeController.UserLoginwithOTP);

router.post("/otpverify", employeeController.UserverifyOtp);

router.post("/forget", employeeController.Forgotpassword);

router.post("/reset", employeeController.Resetpassword);


// router.get("/profile",verifyToken, employeeController.showProfileController);

module.exports = router;