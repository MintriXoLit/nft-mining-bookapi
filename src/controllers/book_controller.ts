import { Request, Response } from "express";
import { TransactionReceipt } from "ethers";
import { ReceiptModel } from "../models/books_model.js";
export const getbook = async (req: Request, res: Response) => {
    try {
        const books = await ReceiptModel.find();
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: "Lỗi khi lấy danh sách sách", error });
    }
}
export const them = async (result:TransactionReceipt) => {
    try {
        const newDoc = new ReceiptModel({
            hash: result.hash,
            blockNumber: result.blockNumber,
            from: result.from,
            to: result.to,
            status: result.status ? 1 : 0,
            gasUsed: result.gasUsed.toString(),
            logs: result.logs,
        });
        const newbook = new ReceiptModel(newDoc);
        await newbook.save();
        return newbook;
    } catch (error) {
        console.log("lỗi lưu database");
        return null;
    }
}
export const getbookid =async (req: Request, res: Response) => {
    try {
        const findbook = await ReceiptModel.findById(req.params.id);
        if (!findbook) {
            return res.status(404).json({ message: "Không tìm thấy sách" });
        }
        res.json(findbook);
    } catch (error)
    { res.status(404).json({ message: "kh thấy" }) };
}
export const Sua = async (req: Request, res: Response) => {
    try {
        const update = await ReceiptModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!update) {
            return res.status(404).json({ message: "Không tìm thấy sách" });
        }
      res.json(update);

    }catch(error){
        res.status(500).json({ Error: "loi" });
    }
};
export const xoa = async (req: Request, res: Response) => {
    try {
        const deletebook = await ReceiptModel.findByIdAndDelete(req.params.id)
        if (!deletebook) { return res.status(404).json({ message: "kh thay" }) };
        res.json({ messager: "xóa thành công" });
    } catch (error) {
        res.status(500).json({ error: "Lỗi khi xóa sách" });
    }
}

