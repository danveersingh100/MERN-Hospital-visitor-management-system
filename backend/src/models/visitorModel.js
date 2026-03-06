import mongoose from "mongoose";
const visitorSchema = new mongoose.Schema({
visitorName:{
type:String,
required:true,
},
phone:{
type:String,
required:true,
},
email:{
type:String,
required:true,
},
purpose:{
type:String,
required:true,
},
visitTo:{
type:String,
required:true,

},
entryTime: {
    type: Date,
    default: Date.now
  },
  exitTime: {
    type: Date
},
},{ timestamps: true })

const visitor=mongoose.model("Visitor",visitorSchema)
export default visitor