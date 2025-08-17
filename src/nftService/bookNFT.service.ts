
import { getbookContract, getbookContractreadonly } from "blockchains/nftcofig.js";
export const readOnly = async () => {
    const c = getbookContractreadonly();
    return await c.name();
} 
export const mintBook = async (to: string, tokenURI: string) => {
    const c = getbookContract();
    const tx =await c.mint(to, tokenURI);
    return await tx.wait();
}