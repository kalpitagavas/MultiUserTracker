const mongoose=require('mongoose');

const connectDB=async()=>{
   try{
        const connection=await mongoose.connect(process.env.URL)
        console.log(`Server connect to Mongoose ${connection.connection.host}`)
   }
   catch(err){
        console.log(`Connection failed: ${err.message}`)
        process.exit(1)
   }
   
}

module.exports=connectDB