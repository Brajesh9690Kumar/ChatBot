// import mongoose from "mongoose";

// const userSchema=new mongoose.Schema({
//     sender:{
//         type:String,
//         required:true,
       
//     },
//     text:{
//         type:String,
//         required:true
//     },
//     timstamp:{
//         type:Date,
//         default:Date.now
//     }
// })
// const User=mongoose.model("User",userSchema)
// export default User;

import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  sender: { type: String, required: true },
  text: { type: String, required: true }
});

// यह चेक करेगा कि पहले से model बना हुआ है या नहीं
const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
