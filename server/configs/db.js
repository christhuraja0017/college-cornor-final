import mongoose from "mongoose";

const connectDB=async ()=>{
    try{
        mongoose.connection.on('connected',()=>console.log('Database connected'))
        await mongoose.connect(`${process.env.MONGODB_URL}/CollegeCornor`)
    }
    catch(err){
        console.log(err.message); 
    }
}

export default connectDB;