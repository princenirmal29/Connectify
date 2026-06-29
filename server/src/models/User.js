const mongoose=require("mongoose");
const userSchema =new mongoose.Schema({
   name:{
    type:String,
    required:true,
   },
      email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },
    headline: {
    type: String,
    default: "",
},

bio: {
    type: String,
    default: "",
},

location: {
    type: String,
    default: "",
},

company: {
    type: String,
    default: "",
},

college: {
    type: String,
    default: "",
},

profilePicture: {
    type: String,
    default: "",
},

coverPicture: {
    type: String,
    default: "",
},

skills: {
    type: [String],
    default: [],
},
},
{timestamps:true}
);

module.exports=mongoose.model("User",userSchema);