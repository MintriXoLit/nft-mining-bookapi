import mongoose, { Schema, Document } from "mongoose";

export interface TransactionReceiptDoc extends Document {
  hash: string;
  blockNumber: number;
  from: string;
  to?: string;
  status: number;
  gasUsed: string;   
  logs: any[];
}

const transactionReceiptSchema: Schema = new Schema({
  hash: { type: String, required: true, unique: true }, 
  blockNumber: { type: Number, required: true },
  from: { type: String, required: true },
  to: { type: String },
  status: { type: Number, required: true },
  gasUsed: { type: String, required: true }, 
  logs: { type: Array, default: [] },
});

export const ReceiptModel = mongoose.model<TransactionReceiptDoc>(
  "TransactionReceipt",
  transactionReceiptSchema
);
