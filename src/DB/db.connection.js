import mongoose from "mongoose";

const dbConnection = async () => {
  try {
    await mongoose.connect(process.env.DB_URL_LOCAL_ASS, {
      serverSelectionTimeoutMS: 30000,
    });

    console.log("Database Connection  Successfully");
  } catch (err) {
    console.log(" Database Connection Failed");
  }
};

export default dbConnection;
