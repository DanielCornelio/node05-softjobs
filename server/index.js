import express from 'express';
import 'dotenv/config';
import cors from 'cors';

import usersRoutes from './src/routes/usersRoutes.js';
import authRouter from './src/routes/authRouter.js';
import { reporteConsulta } from './src/middleware/verifyTokenMiddleware.js';

const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json());
app.use(cors());

app.use(reporteConsulta);
app.use(usersRoutes);
app.use(authRouter);


app.get('/', (req, res) => {
    res.send('Welcome to SoftJobs API');
})


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})