import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const register = async (req,res) => {
    try {
        const { fullname, username,email, password, confirmPassword } = req.body;
    if (!fullname || !username || !password || !email || !confirmPassword) {
        return res.status(401).json({message: "Give full details correctly"})
    }
    if (password != confirmPassword) {
        return res.status(401).json({ message: "Incorrect password" })
    }
    let user = await User.findOne({ email, role: { $ne: "bot" } });
    if (user) {
        return res.status(401).json({ message: "User already exists" })
    }
    const profilePhoto = `https://avatar.iran.liara.run/username?username=${encodeURIComponent(
      fullname
    )}`;
;
    let hashedPassword = await bcrypt.hash(password, 10)
    user = await User.create({
        fullname,
        username,
        email,
        password: hashedPassword,
        profilePhoto
    })
    return res.status(201).json({success: true, message:"User created successfully", user})
    } catch (error) {
         return res
           .satus(401)
           .json({ success: false, message: "registration error" });
    }

}
const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
         if (!user) {
           return res.status(401).json({
             success: false,
             message: "Wrong username or password",
           });
         }
        const isMatched = await bcrypt.compare(password, user.password);
        if (!isMatched) {
          return res.status(401).json({
            success: false,
            message: "Wrong username or password",
          });
        }
        const tokendata = {
            userId:user._id
        }
         if (!isMatched) {
           return res
             .status(201)
             .json({ message: "Wrong username or password" });
        }
        const token = jwt.sign(tokendata, process.env.JWT_SECRET, {
          expiresIn: "2d",
        });
        return res
          .status(201)
          .cookie("token", token, {
            httpOnly: true,
            maxAge: 1 * 24 * 60 * 60 * 1000, 
          })
            .json({
                success: true, message: "Logged in successfully", token, 
                _id :user.id,
                username: user.name,
                fullname: user.fullname,
                profilePhoto: user.profilePhoto
            });
    } catch (error) {
        console.log(error);
        return res.status(401).json({ success: false, message: "Login error" });
    }
}
const logout = async (req, res) => { 
    try {
        return res.status(201).cookie("token","").json({success:true, message:"Logout successfully "})
    } catch (error) {
        return res.satus(401).json({ message: "logout error" });
    }
};
const getOtherUsers = async (req, res) => {
    try {
        const loggedInUser = req.id;
        const otherUsers = await User.find({
            _id: { $ne: loggedInUser }, role: {$ne: "bot"} ,
        });
        return res.status(201).json({ message: "other users are ", otherUsers });

    } catch (error) {
        return res.status(401).json({message:"cannot find users "})
    }
}
const userController = {
    register,
    login,
    getOtherUsers,
    logout
}
export default userController;
//export default login;

