const userModel = require('../Models/user.Model')





const userCreateController = async(req,res) =>{
    const userData = req.body
    const storeData = new userModel(userData)
    await storeData.save()
   
 res.status(201).send("data submitted")
}

const showUserController = async(req,res)=>{

try{
// const showUser = await userModel.find():


const id = req.params.id
// const showUser= await userModel.findById(id)
const showUser = await userModel.findOne({email:"naveen123@gmail.com"})
res.status(200).send({data:showUser})
}catch(error){
    res.status(500).send("error when get users")
}
}


const updateUserController = async(req,res)=>{
    try{
        // const id= req.params.id;
        // const updateUser = await userModel.findByIdAndUpdate(id,{name:"kokki kumar uuuhhh"}, {new:true});
        const {name , email} = req.body;
        const updateUser = await userModel.findOneAndUpdate({email:email}, {name:name} ,{new:true});
        res.status(200).send({data: updateUser})
    }
    catch(error){
        res.ststus(500).send("error when updated user")
    }
}

const deleteUserController = async (req,res)=>{
    try{
        const {email}= req.body;
        // console.log("email",email)
        // const deleteUser = await userModel.findOneAndDelete({email:email})
        const id = req.params.id;
        const deleteUser = await userModel.findByIdAndDelete(id)
        res.status(200).send({data:deleteUser})
    } catch (error){
        res.status(500).send("error deleting time occurs")
    }

}

module.exports={
    userCreateController,
    showUserController,
    updateUserController,
    deleteUserController,
}

// // Create Employee
// const createEmployeeController = async (req, res) => {
//   try {
//     const employeeData = req.body;
//     const storeData = new Employee(employeeData);
//     await storeData.save();
//     res.status(201).send("Employee data submitted");
//   } catch (error) {
//     res.status(400).send("Error while creating employee");
//   }
// };

// // Get Employee
// const getEmployeeController = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const employee = await Employee.findById(id);
//     res.status(200).send({ data: employee });
//   } catch (error) {
//     res.status(500).send("Error while getting employee");
//   }
// };

// // Update Employee
// const updateEmployeeController = async (req, res) => {
//   try {
//     const { name, email } = req.body;
//     const updatedEmployee = await Employee.findOneAndUpdate(
//       { email },
//       { name },
//       { new: true }
//     );
//     res.status(200).send({ data: updatedEmployee });
//   } catch (error) {
//     res.status(500).send("Error when updating employee");
//   }
// };

// // Delete Employee
// const deleteEmployeeController = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const deletedEmployee = await Employee.findByIdAndDelete(id);
//     res.status(200).send({ data: deletedEmployee });
//   } catch (error) {
//     res.status(500).send("Error during deletion");
//   }
// };

// module.exports = {
//   createEmployeeController,
//   getEmployeeController,
//   updateEmployeeController,
//   deleteEmployeeController,
// };

