import express from 'express';
import connectDb from './dataBase/dataBase.js';
import router from './routes/router.js';

const app = express();

const PORT = 3000;

app.use(express.json());

app.use('/', router)

connectDb()
.then(() =>{
    app.listen(PORT,() =>{
        console.log("yours app is running of http://localhost:3000",)
    })
}).catch((err) =>{
    console.log("data base connection error", err)
})