import {Response,Request, NextFunction } from "express"

export const  logger=((req:Request,res:Response,next:NextFunction)=>{
    const time = new Date().toLocaleDateString();
    console.log('${time} ${req.method} ${req.url}');
    next();
})
export default logger;