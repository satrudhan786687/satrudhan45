const mangoose =require('mongoose');
const { type } = require('node:os');

const userSchema =new mangoose.Schema({
    name:{
        type:String,
    },
    age:{
        
            type:Number,
    },
    email:{
        type:String,
    }
});

module.exports=mangoose.model("User",userSchema);
