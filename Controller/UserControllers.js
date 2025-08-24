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

exports.getAllUsers = getAllUsers;