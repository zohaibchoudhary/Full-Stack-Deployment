import express from 'express';
import dotenv from 'dotenv'
import cors from 'cors'
import connectDB from './db.js';

dotenv.config({})

// connectDB()

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors({
    origin: '*',
    credentials: true
}))

app.get('/api/data', (req, res) => {
    
    return res.json({
        data: {
            id: '4765',
            fullName: 'John doe',
            age: 24
        }
    });
});


app.listen(PORT, () => {
    console.log(`Server is sprinting at http://localhost:${PORT}`);
});