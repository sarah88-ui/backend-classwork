import dotenv from 'dotenv';
import express from 'express';
import { mongoose } from 'mongoose';
import userRoute from './route/user.js'

const app = express()
app.use(express.json());
    dotenv.config()
app.listen(3000, () => {
console.log(`backend is running in port ${process.env.PORT}`)
})
// username;sarah8899321_db_user
// password;T25DnDj8DLJIyupK
 
//Routes
app.use('/api/user', userRoute)

app.get('/', (req, res) =>{
    res.send('Hello JEFF')
})

mongoose.connect(process.env.MONGODB_URL)
.then(() => {
    console.log("connected to my database")
}).catch(() =>{
    console.log('cannot connect')
})