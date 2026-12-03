const mongoose=require("mongoose");
const userSchema=new mongoose.Schema({
    name:{
        type:String
},
    email:{
        type:String
        
    },
    password:{
        type:String
    },  
    age:{
        type:Number
    },
    gender:{
        type:String
    },
    location:{
        type:String
    },
   
    interests:{
        type:String
    },
});
const Ram=mongoose.model("Ram",userSchema);
module.exports=Ram;