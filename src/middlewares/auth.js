const adminAuth=(req,res,next)=>{
    console.log("adimn auth is checked");
    const token="xyz";
    const isAdminAuthorized=token==="xyz";
    if(isAdminAuthorized){
        next();
    }else{
        res.status(401).send("Unauthorized");
    }
};
const userAuth=(req,res,next)=>{
    console.log("user auth is checked");
    const token="xyz";

    const isUserAuthorized=token==="xyz";
    if(isUserAuthorized){
        next();
    }else{
        res.status(401).send("Unauthorized");
    }};   
    module.exports={adminAuth,userAuth};