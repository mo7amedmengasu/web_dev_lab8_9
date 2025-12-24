import express from 'express';
import mongoose from 'mongoose';
import myData from './models/myDataSchema.js';

const app = express();
const PORT = 3000;
app.use(express.json());

// Routes
import router from './routs/courses_routs.js';
app.use('/api', router);


mongoose.connect("mongodb://localhost:27017/web_labs").then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
    console.log('Connected to MongoDB');
}).catch(err => console.log(err));