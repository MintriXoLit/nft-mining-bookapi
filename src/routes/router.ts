import {Router } from "express";
import {getbook,getbookid,them,Sua,xoa} from "../controllers/book_controller.js";
const BRouter = Router();
BRouter.get("/",getbook);
BRouter.get("/:id",getbookid);
BRouter.put("/:id",Sua);
BRouter.delete("/:id",xoa);
export default BRouter;


