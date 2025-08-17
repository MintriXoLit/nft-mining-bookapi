import { Router } from "express";
import { getName, mintNFT } from "../controllers/nftBook_Controller.js"
const nftRouter = Router();
nftRouter.get('/name', getName);
nftRouter.post('/mint', mintNFT);
export default nftRouter;