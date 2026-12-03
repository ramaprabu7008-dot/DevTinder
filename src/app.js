const express=require("express");
const Ram=require("./modules/user");
const {connectDb}=require("./Config/database");
const app=express();
app.use(express.json());
app.post("/usersignup",async(req,res)=>{

    
    const user=new Ram(req.body);
    try{
        await user.save();
        res.send("user added ");
    }catch(err){
        res.status(400).send("error saving the user:"+err.message);
    }
});

connectDb()
.then(()=>{
    console.log("Database connected");
    app.listen(7777,()=>{
    console.log("server is running on port 7777");
});
})
.catch((err)=>{
    console.log("Database connection failed",err);
}); 




