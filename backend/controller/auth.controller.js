import User from "../models/user.model.js";
import validator from "validator";
import bcrypt from "bcryptjs";
import generateToken from "../config/token.js";
export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      throw new Error("Provide required credentials...");
    }
    if (!validator.isEmail(email)) {
      throw new Error("Invalid Email...!");
    }
    if (!validator.isStrongPassword(password)) {
      throw new Error("Enter Strong Password...!");
    }
    const isEmailExist = await User.findOne({ email });
    if (isEmailExist) {
      throw new Error("user already exist");
    }
    const hashPassword = bcrypt.hashSync(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashPassword,
    });
    const jwtToken = await generateToken(user._id);
    res.cookie("token", jwtToken, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "strict",
      secure: false,
    });
    res.status(200).send(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Provide required credentials..." });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: "Invalid Email...!" });
    }

    if (!validator.isStrongPassword(password)) {
      return res.status(400).json({ message: "Enter Strong Password...!" });
    }

    const isEmailExist = await User.findOne({ email });
    if (!isEmailExist) {
      return res.status(401).json({ message: "Invalid Credentials...!" });
    }

    const isPasswordMatch = bcrypt.compareSync(password, isEmailExist.password);
    if (!isPasswordMatch) {
      return res.status(401).json({ message: "Invalid Credentials...!" });
    }

    const jwtToken = await generateToken(isEmailExist._id);
    res.cookie("token", jwtToken, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "strict",
      secure: false,
    });
    res.status(200).json(isEmailExist);
  } catch (error) {
    return res
      .status(500)
      .json({ message: error.message || "Internal Server Error" });
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie("token");
    res.status(200).send("Log out successfully...");
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
