import dotenv from "dotenv";
import app from "./src/app.js";
import connectToDb from "./src/configs/db.js";
dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectToDb();
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.log("failed to start the server,",error.message)
    }
}
startServer();
