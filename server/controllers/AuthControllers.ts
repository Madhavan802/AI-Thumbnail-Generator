import { Request, Response} from "express"
import User from "../models/User.js";
import { hashPassword } from "../lib/hash.js";
import { compare } from "bcrypt";

//Controllers for User Registration

export const registerUser=async (req:Request,res:Response)=>{

    try{
        const {name,email,password}=req.body;

        //find user by email

        const user=await User.findOne({email});

        if(user){
            return res.status(400).json({
                message:'User already exists'
            })
        }

        const normalizedEmail=email.toLowerCase().trim();

        //Encrypt the password
        const hashedPassword=await hashPassword(password);

        //creating new User

        const newUser=await User.create({
            name,
            email:normalizedEmail,
            password:hashedPassword
        })

        await newUser.save();

        req.session.isLoggedIn=true;

        req.session.userId=newUser._id;
        

        return res.json({
            message:'Account created successfully',
            user:{
                _id:newUser._id,
                name:newUser.name,
                email:newUser.email
            }
        })

    }catch(error){
         
        console.log(error);
        res.status(500).json({
            message:error instanceof Error ? error.message : "Internal server Error"
        })
    }
}

//Controllers for User login

export const loginUser=async (req:Request,res:Response)=>{
      try{

        const {email,password}=req.body;

        //find user by email

        const user=await User.findOne({email});

        if(!user){
            return res.status(400).json({
                message:"Invalid email Or Password!!!"
            })
        }
         
        const isPasswordCorrect=await compare(password,user.password);

        if(!isPasswordCorrect){
            return res.status(400).json({
                message:'Invalid email or password'
            })
        }

        req.session.isLoggedIn=true;

        req.session.userId=user._id;
        

        return res.json({
            message:'Login successfully',
            user:{
                _id:user._id,
                name:user.name,
                email:user.email
            }
        })


      }catch(error){
            console.log(error);
         res.status(500).json({
            message:error instanceof Error ? error.message : "Internal server Error"
        })
      }

}

//controllers for user logout

export const logoutUser=async (req:Request,res:Response)=>{
    req.session.destroy((error:any)=>{
        if(error){
            console.log(error)
            return res.status(500).json({
                message:error.message
            })
        }
    })

    return res.json({
        message:'Logout successful'
    })
}

//Controllers for User verify 

export const verifyUser=async (req:Request,res:Response)=>{
    try{
        const {userId}=req.session;

        const user=await User.findById(userId).select('-password')

        if(!user){
            return res.status(400).json({
                message:'Invalid User'
            });
        }

        return res.json({user});
    }
    catch(error:any){
           console.log(error);

            res.status(500).json({
            message:error instanceof Error ? error.message : "Internal server Error"
        })

    }

}