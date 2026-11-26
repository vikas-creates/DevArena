import User from "../models/user.model.js";

const getAllUsers = async (page: number, limit: number) => {
    // Replace with actual database call
    const users = await User.findAll({
        offset: (page - 1) * limit,
        limit: limit
    });
    return users;
}

export {
    getAllUsers
}