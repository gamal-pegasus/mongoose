import mongoose from "mongoose";

const noteSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
        validate: {
      validator: function (value) {
        
        return value.split(" ").map(word => 
      word.charAt(0).toUpperCase() + 
      word.slice(1).toLowerCase()     
    ).join(" "); ;
      },
      message: "The title cannot be in all capital letters or all lowercase letters!"
    } 
    },
    content:{
         type:String,
        required:true
    },
    receiverId:{
        type:mongoose.Types.ObjectId,
        ref:"user"
    }
},
{
    timestamps:true
})

const Notes=mongoose.model("Notes",noteSchema);
noteSchema.virtual("Notes",{
  ref:'Notes',
  localField:"_id",
  foreignField:"receiverId"
})

export default Notes;