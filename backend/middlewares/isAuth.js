import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
  try {
        const token = req.cookies.token;
        if (!token) {
            
            throw new Error("Token not found.");
            
        }
        const isTokenVAlid = jwt.verify(token, process.env.JWT_SECRET);
        if (!isTokenVAlid) {
            throw new Error("Invalid Token.");
        }
      req.userId = isTokenVAlid.userId
      next()
  } catch (error) {
    res.status(500).json({ message: error.message });
  }

};
export default isAuth