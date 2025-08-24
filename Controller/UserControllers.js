const UserModel = require('../Model/UserModel');

const getAllUsers = async (req, res, next) => {
    let users;
    //fetching all users from database
    try {
        users = await UserModel.find();
    } catch (err) {
        console.log(err);
    }
    //if no users found
    if (!users) {
        return res.status(404).json({ message: "No Users Found" });
    }
    //if users found
    return res.status(200).json({ users });
};

const addUsers = async (req, res, next) => {
    const { name, gmail, age, address } = req.body;
    let users;
    //checking if user already exists
    try {
        users = new UserModel({name, gmail, age, address});
        await users.save();
    } catch (err) { 
        console.log(err);
    }
    //if user not added
    if (!users) {
        return res.status(404).send({ message: "Unable To Add" });
    }
    //if user added
    return res.status(200).json({ users });
}

//Get by id
const getById = async (req, res, next) => {
    const id = req.params.id;
    let user;
    try {
        user = await UserModel.findById(id);
    } catch (err) { 
        console.log(err);
    }   
    //if no user found
    if (!user) {
        return res.status(404).json({ message: "No User Found" });
    }
    //if user found
    return res.status(200).json({ user});
};

//update user details
const updateUser = async (req, res, next) => {
    const id = req.params.id;
    const { name, gmail, age, address } = req.body;
    let user;
    try {
        user = await UserModel.findByIdAndUpdate(id, { name, gmail, age, address });
        user = await user.save();
    } catch (err) { 
        console.log(err);
    }   
    //if no user found
    if (!user) {
        return res.status(404).json({ message: "Unable To Update By this ID" });
    }
    //if user found
    return res.status(200).json({ user});
};  

//delete user
const deleteUser = async (req, res, next) => {
    const id = req.params.id;   

    let user;
    try {
        user = await UserModel.findByIdAndDelete(id);
    } catch (err) { 
        console.log(err);
    }  
    //if no user found
    if (!user) {
        return res.status(404).json({ message: "Unable To Delete By this ID" });
    }
    //if user found
    return res.status(200).json({ message: "User Successfully Deleted" });
}


exports.getAllUsers = getAllUsers;
exports.addUsers = addUsers;
exports.getById = getById;
exports.updateUser = updateUser;
exports.deleteUser = deleteUser;