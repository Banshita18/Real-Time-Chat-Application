import jwt from "jsonwebtoken";
const isAuthenticated = async (req, res, next) => {
    try {
        const token = req.cookies.token;
        const decode =  jwt.verify(token, process.env.JWT_SECRET);
        if (!decode) {
            return res.status(401).json({ message: "invalid token " });
        }
        req.id = decode.userId;
        next();
        //return res.status(201).json({ message: "authenticated user", token, decode })
    } catch (error) {
        return res.status(401).json({message:"user not authenticated"})
    }
}
export default isAuthenticated;