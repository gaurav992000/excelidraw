import { NextFunction ,Request,Response} from "express";
import jwt from "jsonwebtoken";
import { jwt_secret } from "backend_common/config";

export function middleware(req:Request,res:Response,next:NextFunction){
    const token=req.headers["authorization"]
 
   
    const decoded = jwt.verify(token as string, jwt_secret);

    if(decoded){
        //@ts-ignore
        req.userId=decoded.userId
         //@ts-ignore
        console.log(req.userId);
        
        next()
    }
    else{
        res.send(404).json({
            message:"you are not logged in"
        })
    }


}