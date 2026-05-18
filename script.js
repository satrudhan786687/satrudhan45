
const express=require('express');
const app=express();


const mangoose=require('mongoose'); 
const User = require('./model/User');  


app.use(express.json()); 

mangoose.connect("mongodb+srv://satrudhan786687_db_user:satru4545@programming.dtrgs8w.mongodb.net/?appName=programming")
.then(()=>{
    console.log("connected to database");
})

app.post("/students/add",async(req,res)=>{
    try {
        const user = new User(req.body);

        await user.save();

        res.send(user);
        
        
    } catch (err) {
        res.send(err);
    }
    

})

//to read data from the database
app.get("/students",async(req,res)=>{
    try {
        const user = await User.find();
        res.send(user);
    } catch (err) {
        res.send(err);
    }   

})


app.listen(4000,()=>{
    console.log("server is started");
});