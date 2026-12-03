
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); 
const mongoose=require('mongoose');
const connectDb=async()=>{
    await mongoose.connect("mongodb+srv://ramaprabu7008_db_user:Ramprabu11@ramnodejs.pltbpcn.mongodb.net/DevTinder");
};
module.exports={connectDb};