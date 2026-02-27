const mongoose=require('mongoose');
const bcrypt=require('bcryptjs')
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please add a valid email'
        ],
        unique:true
    },
    password:{
        type:String,
        required:[true,'Please enter password'],
        minlength:6,
        select:false  //when user login he will not get password 
    },
    role:{
        type:String,
        enum: ['user', 'admin'],
        default:'user'
    }
},{timestamps:true})

//this function will run everytime when user is saved
userSchema.pre('save',async function(next){
    //If password is NOT modified, move to the next step
    if(!this.isModified('password')){
        return next();
    }
    //create 10 rounds of salt
    const salt = await bcrypt.genSalt(10);
    //add salt to password
    this.password = await bcrypt.hash(this.password,salt);
    next();
})

const User=mongoose.model("User",userSchema)


module.exports=User

