import Notes from "../../../DB/models/Notes.model.js";
//create
export const createNoteService = async (req, res) => {
  const { title, content } = req.body;
  if (!title && content) {
    return res
      .status(404)
      .json({ message: "Please enter the title or content." });
  }
  if (title == title.toUpperCase() || title == title.toLowerCase()) {
    return res.status(404).json({
      message:
        "The title cannot be in all capital letters or all lowercase letters.",
    });
  }
  const { user } = req.loggedInUser;
  const newNote = new Notes({ title, content, receiverId: user._id });
  await newNote.save();
  return res
    .status(201)
    .json({ message: "note  created successfully", newNote });
};
// update
export const updateNoteService = async (req,res) => {
  const { title, content } = req.body;
  const { noteId } = req.params;
  const { user } = req.loggedInUser;
  const note = await Notes.findById(noteId);
  if (!note) return res.status(404).json({ message: "Note not found" });
  if (user._id.toString() !== note.receiverId.toString())
    return res
      .status(404)
      .json({ message: "Not authorized to update this not" });
  if (title) note.title = title;
  if (content) note.title = content;
  await note.save();
  return res.status(200).json({ message: "Updated Note successfully", note });
};
// Replace
export const replaceNoteService = async (req, res) => {
   const {noteId}=req.params;
   const _id=req.loggedInUser.user._id
   console.log(_id);
   ;
   const{title,content}=req.body;
   const note=await Notes.findById(noteId);
   if(!note)return res.status(404).json({message:"Note Not found"});
   if(_id.toString()!==note.receiverId.toString())return res.status(403).json({message:'"Not authorized to replace this note"'});
   await Notes.replaceOne(
      { _id: noteId },
      { title, content, receiverId:_id }
    );
    return res.status(200).json({ message: "Note replaced successfully",note});
};
//  update All Notes Title
export const updateAllNotesTitleService = async (req, res) => {
  try {
    const userId = req.loggedInUser.user._id; 
    const { title } = req.body;

    if (!title ) {
      return res.status(400).json({ message: "New title is required" });
    }

    const result = await Notes.updateMany(
      { receiverId: userId }, 
      { $set: { title  } }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "No notes found for this user" });
    }

    return res.status(200).json({
      message: "All notes updated successfully",
      modifiedCount: result.modifiedCount,
    });
  } catch (error) {
    return res.status(500).json({ message: "Something broke!!", error: error.message });
  }
};
// Delete
export const deleteNoteService=async (req,res)=>{
    const{noteId}=req.params;
    const _id=req.loggedInUser.user._id
    const deletedNote = await Notes.findOneAndDelete({
      _id: noteId,
      receiverId:_id, 
    });
      if (!deletedNote) {
      return res.status(404).json({
        message: "Note not found or you are not authorized to delete it",})
    }
      return res.status(200).json({message: "Note deleted successfully",deletedNote,});
};
// Pagi nated Notes
export const  getPaginatedNotesService=async(req,res)=>{
    const _id=req.loggedInUser.user._id;
    let { page, limit } = req.query;
    page=parseInt(page);
    limit=parseInt(limit);
     const skip = (page - 1) * limit;
     const totalNotes = await Notes.countDocuments({ receiverId: _id });
     if (skip >= totalNotes)return res.status(404).json({message: "No notes found for this page"})
     const notes=await Notes.find({receiverId:_id}).sort({createdAt:-1}).skip(skip).limit(limit) ;
    const totalPages = Math.ceil(totalNotes / limit);
    return res.status(200).json({
      page,
      limit,
      totalPages,
      totalNotes,
      notes,
    });

};
// get note by id 
export const getNoteByIdService=async (req,res)=>{
    const{noteId}=req.params;
    const{user}=req.loggedInUser;
    const result=await Notes.findOne({
          _id: noteId,
      receiverId:user._id, 
    })
    if(!result)return res.status(404).json({message:'Note not found or you are not authorized to view it'})
    return res.status(200).json({message:'Note',result})
};
// get Note By Content
export const getNoteByContentService = async (req, res) => {
    const { content } = req.query;             
    const { user } = req.loggedInUser;        
    if (!content) {
      return res.status(400).json({ message: "Content query is required" });
    }
    const note = await Notes.find({
      receiverId: user._id,
      content: content
    });
    if (!note) {
      return res.status(404).json({
        message: "No note with this content found for you."
      });
    }
    return res.status(200).json({
      message: "Note found successfully",
      count:note.length,
      data:note
    })
};
// Retrieves notes and user
export const  noteWithUserService=async (req,res)=>{
    const {user}=req.loggedInUser;
    const notes=await Notes.find({
        receiverId:user._id
    }).select("title receiverId createdAt").populate("receiverId","email -_id").lean()
    if (!notes||notes.length===0)return res.status(404).json({message:'Your notes were not found'})
    return res.status(200).json({message:'successful',data:notes})
};
// aggregate title
export const aggregateTitleService=async(req,res)=>{
    const {title}=req.query;
    const{user}=req.loggedInUser;
    const result=await Notes.aggregate([
        {
        $match:{
            receiverId:user._id,
            title:{$regex:title, $options:"i"}
        }},
       { $lookup:{
            from:"users",
            localField:"receiverId",
            foreignField:"_id",
            as:"UserInfo"
        }},
      { $unwind: "$UserInfo" },
      {
    $project: {
      title: 1,
      content: 1,
      createdAt: 1,
      "UserInfo.name": 1,
      "UserInfo.email": 1
    }
  },
])
if(result.length===0)return res.status(404).json({message:"No notes found for this user"})
return res.status(200).json({data:result,count:result.length})
};
// DELETE
export const deleteNotesService=async(req,res)=>{
    const{user}=req.loggedInUser;
    const notes=await Notes.deleteMany({receiverId:user._id})

    return res.status(200).json({message:'Deleted successfully',notes})
};
