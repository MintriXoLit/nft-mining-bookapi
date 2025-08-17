import express from "express";
import helmet from "helmet";
import cors from "cors";
import router from "./routes/router.js";
import nftRouter from "./routes/nftBook_routers.js";
import midd from "./middlewares/midd.js";
import { connectDB } from "./config/db.js";
const app = express();
app.use(helmet());
app.use(cors());
app.use(midd);
app.use(express.json());
app.use('/blockchain', nftRouter);
app.use('/book', router);
connectDB().then(()=> { 
    app.listen(3000, () => {
        console.log(`Server is running on http://localhost:3000`);
    });
});
