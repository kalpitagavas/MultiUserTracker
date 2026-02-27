const express=require('express');
const cors=require('cors');
const connectDB = require('./config/api');
const taskRouter=require('./routes/taskRoutes')
const userRouter=require('./routes/userRoutes')
require('dotenv').config();
const app=express();

//helps to connect frontend backend without issue in connetion
app.use(cors())
app.use(express.json())

connectDB();
/**
 * @route GET/
 * @desc Check for API
 * @access Public
 */
app.get('/', (req, res) => {
    res.send('API sending');
});


app.use('/api/task',taskRouter)   //http:localhost:5000/api/task/new
app.use('/api/user',userRouter)

const port=process.env.PORT || 8000;
app.listen(port,()=>{
    console.log(`Server is Connected ${port}`)
})