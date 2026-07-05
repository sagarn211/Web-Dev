const userModel = require("../models/user.model");

//Create user
module.exports.createUser = async (data) => {
    return await userModel.create(data);
};

//Get profile
module.exports.getProfile = async(userId) => {
    return await userModel.findById(userId).populate("badges");
};

//Get user by id
module.exports.getUserById = async (userId) => {
    return await userModel.findById(userId).populate("badges");
};

//Update Profil
module.exports.updateProfile = async (userId, data) =>{
    return await userModel.findByIdAndUpdate(
        userId,
        data,
        { new: true }
    );
};

//NearBY users
module.exports.getNearByUsers = async (lat ,lng , radius = 5000) => {
    return await userModel.find({
        location: {
            $near: {
                $geometry: {
                    type: "Point",
                    coordinates: [lng, lat],
                },
                $maxDistance: radius,
            },
        },
    }).select("-otp")
};
