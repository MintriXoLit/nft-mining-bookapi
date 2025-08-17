// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
contract NFT is ERC721URIStorage, Ownable {
    uint256 public tokenCounter;
    constructor()ERC721("BNFT","Bo") Ownable(msg.sender){
        tokenCounter=0;
    }
    function mint(address to,string memory tokenUri)public onlyOwner{
        uint256 tokenid = tokenCounter;
        _safeMint(to,tokenid);
        _setTokenURI(tokenid,tokenUri);
        tokenCounter +=1;
    }
}
