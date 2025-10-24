import mongoose from "mongoose";

const userschema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    phone:{
         type:String,
        required:true
    },

    age:{
          type:Number,
        required:true,
        min:[18,"Age must be at least 18 years old"],
        max :[60, "Age must be at most 70 years old"],

    }


},
{
    timestamps:true

});

const User=mongoose.model("user",userschema);

export default User;