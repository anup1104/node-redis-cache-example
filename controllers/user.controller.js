const User = require("../models/user.model");
const bcrypt = require("bcrypt");
const redisClient = require("../config/redis");

exports.addUser = async (req, res) => {
	const { userName, email, password } = req.body;

	try {
		const hashedPassword = await bcrypt.hash(password, 10);

		const newUser = new User({
			userName: userName,
			email: email,
			password: hashedPassword,
		});
		await newUser.save();
		res.status(201).json({
			success: true,
			message: "User created!",
			newUser,
		});
	} catch (error) {
		console.log(error.message);
	}
};
exports.getUser = async (req, res) => {
	try {
		const cachedUsers = await redisClient.get("Users");
		if (cachedUsers) {
			return res.status(200).json({
				success: true,
				message: "Users retrived from the cache",
				users: JSON.parse(cachedUsers), // BCZ cached user will be in string so we need to convert this into JSON object from JSON string
			});
		}
		const users = await User.find();
		await redisClient.setEx("Users", 60, JSON.stringify(users)); // To convert the JSON object to the JSON string as in redis we need to store in string format
		return res.status(200).json({
			success: true,
			message: "Users retrived from database",
			users,
		});
	} catch (error) {
		console.log(error.message);
	}
};
