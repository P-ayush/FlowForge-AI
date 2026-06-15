import dotenv from 'dotenv'
import express, { urlencoded } from 'express'
import cors from 'cors'
import sequelize from './config/database'
import routes from './routes'

dotenv.config()

const app = express()
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/api', routes)
const startServer = async () => {
    try {
        await sequelize.authenticate();

        app.listen(process.env.PORT, () => {
            console.log(`Server running on port ${process.env.PORT}`);
        });

    } catch (error) {
        console.log(error);
    }
};

startServer();