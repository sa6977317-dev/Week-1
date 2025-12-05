import mongoose from "mongoose";

const dbConnect = async (db_url) => {
  try {
    await mongoose.connect(db_url);
    console.log("DataBase Connected");
  } catch (error) {
    console.log(error);
  }
};

export default dbConnect;
