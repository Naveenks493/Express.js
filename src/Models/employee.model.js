// const mongoose = require("mongoose");

// const employeeSchema = new mongoose.Schema({  // schema is a structure and field types
//   name: {
//     type: String,
//     required:true
//   },
//   designation: {
//     type: String,
//     required:true
//   },
//   email: {
//     type: String,
//     required:true
//   },
//   joinedOn: {
//     type: Date,
//     required:true
//   },
//   phone:{
//     type:Number,
//     required:true
//   }
// }); 
// const employeeModel = mongoose.model("Employee", employeeSchema) //store in a collection and interact
// module.exports = employeeModel;


const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
    },

    mobileNumber: {
        type: Number,
        required: true,
    },

    password: {
        type: String,
        required: true,
    },

    otp:{
        type: String,
    },

    otpExpiry: {
        type: Date
    }
}, {
    collection: "Registered"
});

const UserModel = mongoose.model("Registered", userSchema);

module.exports = UserModel;