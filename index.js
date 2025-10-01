// import express from 'express'
const  express  = require('express');
const helmet = require('helmet');
const cors =  require('cors');
const cookieparser =require('cookie-parser')
const mongoose = require('mongoose');

const app = express();


mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log('Database Connected !...')
}). catch(err =>{
 console.log(err)
}
)
app.use(cors());
app.use(helmet());
const PORT = process.env.PORT || 5000;
app.use(express.json());
app.use(cookieparser());
app.use(express.urlencoded({extended:true}));

app.get('/', (req, res)=>{
res.json({message:' Requset has been Seen'})
console.log (' Response  seen');
})

app.listen( PORT, ()=>{

    console.log(`server is running on port: ${PORT} ...`)
})