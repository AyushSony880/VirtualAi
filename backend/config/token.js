import jwt from "jsonwebtoken";

const generateToken = async (userId) => {
  const token = await jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
  return token;
};

export default generateToken;
