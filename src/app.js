const express=require("express");
const app=express();
const {adminAuth,userAuth} =require("./middlewares/auth");

app.get("/admin", adminAuth, (req, res) => {
    res.send("Admin data sent successfully");
});
app.use("/user",userAuth,(req,res)=>{
  res.send("user data sent successfully");
});
app.delete("/user",(req,res)=>{
    res.send("delete call sucessfull");
});



app.listen(7777,()=>{
    console.log("server is running on port 7777");
});

