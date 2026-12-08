import { User } from "../models/user.model.js";

const registeruser = async (req, res) => {
  try {
    const { username, password, email } = req.body;
    // basic validation

    if (!username || !password || !email) {
      return res.status(400).json({ message: "ALL fields are required" });
    }

    const existinguser = await User.findOne({
      email: email.toLowerCase(),
    });
    if (existinguser) {
      return res.status(400).json({
        message: "user with this email already exists",
      });
    }
    // create user
    const user = await User.create({
      username,
      password,
      email: email.toLowerCase(),
      loggedIn: false,
    });
    res.status(201).json({
      message: "User registered successfully",
      user: { id: user._id, email: user.email, username: user.username },
    });
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
const loginuser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }
    //checking whether the user exists or not

    const user = await User.findOne({
      email: email.toLowerCase(),
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    user.loggedIn = true;
    await user.save();

    res.status(200).json({
      message: "User logged in successfully",
      user: { id: user._id, email: user.email, username: user.username },
    });
  } catch (error) {
    console.error("Error logging in user:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const logoutuser = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      res.status(404).json({ message: "user not found" });
    }

    res.status(200).json({ message: "user logout successfully" });
  } catch (error) {
    res.status(500).json({ message: "internal server error" });
  }
};

export { registeruser, loginuser, logoutuser };
