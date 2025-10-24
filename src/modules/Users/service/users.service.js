import { compareSync, hashSync } from "bcrypt";
import User from "../../../DB/models/User.model.js";
import { decryptAsymmetric, encryptAsymmetric } from "../../../utils/encryption.utils.js";
import { generateToken } from "../../../utils/token.utils.js";
import { v4 as uuidv4 } from "uuid";
//signup
export const signupService=async(req,res)=>{
    const {age,phone,password,email,name}=req.body;
  const hashPassword= hashSync(password,+process.env.SALT_ROUNDS_ASS)
const encryptPhone=encryptAsymmetric(phone)
  const  checkEmail=await User.findOne({email})  
    if(checkEmail)return res.status(404).json({message:' User already exists'})
const user =await User.create({age,phone:encryptPhone,password:hashPassword,email,name});
return res.status(201).json({message:'User created successfully',user})
};
// Login
export const loginService=async(req,res)=>{
    const{email,password}=req.body;
     const checkUser=await User.findOne({email});
    if (!checkUser)return res.status(404).json({message:'User Not Found'});
    const isPasswordMatch=compareSync(password,checkUser.password);
    if (!isPasswordMatch)return res.status(404).json({ message: "Invalid Email Or Password" });
     const accessToken = generateToken(
    { _id: checkUser._id, email: checkUser.email },
    process.env.JWT_ACCESS_SECRET_ASS,
    {
      expiresIn: "1h",
      jwtid: uuidv4(),
    })
    return res.status(201).json({message:'User signed successfully',accessToken,checkUser})
    

}
//update 
export  const updateService=async(req,res)=>{
    const {age,phone,email,name}=req.body
    const {user}=req.loggedInUser;

   const checkEmail=await User.findOne({email})
   if (checkEmail) return res.status(404).json({message:'Email already exist'});
   const updatedResult =await User.findOneAndUpdate( user._id,{age,phone,email,name},
    { new: true }
   ).select("-password");

   if (!updatedResult) {
      return res.status(409).json({ message: "User  Not Found" });
    }
    updatedResult.phone=decryptAsymmetric(user.phone)
    return res
      .status(200)
      .json({ message: " User Updated successfully ", updatedResult });
    
   
}
//Delete
export const DeleteService=async (req,res)=>{
    const {user}=req.loggedInUser;
  const deletedResult = await User.findByIdAndDelete(user._id);
  await Notes.deleteMany({receiverId:user._id})
 return res.status(200).json({message:'User deleted successfully',deletedResult})

}
//Get By _id
export const getUser=async(req,res)=>{
     const {user}=req.loggedInUser;
     const result=await User.findById(user._id).select('-password');
     result.phone=decryptAsymmetric(result.phone)
     return res.status(200).json({message:'user',result})
}