import { Request, Response } from "express";
import { readOnly, mintBook } from "nftService/bookNFT.service.js"
import { them} from "./book_controller.js"
export const getName = async (req:Request,res:Response) => {
    try {
        const name = await readOnly();
        res.json({ name });

    } catch(error) {
        res.status(500).json({ message: "Lỗi khi lấy tên", error });
    }
}
export const mintNFT = async (req: Request, res: Response) => {
    try {
        const { to, tokenUrl } = req.body; 
        const result = await mintBook(to, tokenUrl);
        if (!result) {
            return res.status(500).json({ error: "Transaction failed" });
        }
        const db = await them(result);

        res.json({ txHash: result.hash , DB:db});
    } catch (error) {
        res.status(500).json({ message: "Lỗi khi lấy tên", error });
    }
}