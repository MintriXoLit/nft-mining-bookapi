import "dotenv/config";
import { ethers,Contract,ContractTransactionResponse } from "ethers";
import abi from "./abi/book.abi.json" assert { type: "json" };
export const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
const address_contract = process.env.CONTRACT_ADDRESS;
export const Wallet = process.env.PRIVATE_KEY ? new ethers.Wallet(process.env.PRIVATE_KEY, provider) : null;
export function getbookContract(){
    if (!address_contract) throw new Error('CONTRACT_ADDRESS chưa được cấu hình trong .env');
    const conn = Wallet ?? provider;
    return new ethers.Contract(address_contract, abi, conn) as ethers.Contract & {
        name(): Promise<string>;
        symbol(): Promise<string>;
        tokenURI(tokenId: number): Promise<string>;
        mint(to: string, tokenURI: string): Promise<ethers.TransactionResponse>;
    }
}
export function getbookContractreadonly() {
    if (!address_contract) throw new Error('CONTRACT_ADDRESS chưa được cấu hình trong .env');
    return new ethers.Contract(address_contract, abi, provider) as ethers.Contract & {
        name(): Promise<string>;
        symbol(): Promise<string>;
        tokenURI(tokenId: number): Promise<string>;
        mint(to: string, tokenURI: string): Promise<ethers.TransactionResponse>;
        wait(): Promise<ethers.TransactionResponse>;
    }
}
