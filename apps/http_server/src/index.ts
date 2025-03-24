
import express from "express"
import jwt from "jsonwebtoken"
import { middleware } from "./middelware";
import { jwt_secret } from "backend_common/config";
import { userschema,SigninSchema,CreatRoomSchema } from "common/types";
import { prismaClient } from "@repo/db/client";

const app=express();
app.use(express.json())


app.post("/signup",async(req,res)=>{
    const Parsedata=userschema.safeParse(req.body)
    if(!Parsedata.success){
      res.json({
            message:"iconcorrect inputs"
        })
        return

    }
    try{
   const user=    await prismaClient.user.create({
        data:{
            Name:Parsedata.data.username,
            Password:Parsedata.data.password,
           email:Parsedata.data.email
        }
    })

    res.json({
        userId:user.id
     })

}catch(e){
res.status(403).json({
    message:"user alreadey exist"
})
}

    
    
})


app.post("/signin", async (req, res) => {
    const parsedData = SigninSchema.safeParse(req.body);
    if (!parsedData.success) {
        res.json({
            message: "Incorrect inputs"
        })
        return;
    }

    // TODO: Compare the hashed pws here
    const user = await prismaClient.user.findFirst({
        where: {
            email: parsedData.data.email,
            Password: parsedData.data.password
        }
    })

    if (!user) {
        res.status(403).json({
            message: "Not authorized"
        })
        return;
    }

    const token = jwt.sign({
        userId: user?.id
    }, jwt_secret);

    res.json({
        token
    })
})

app.post("/room",middleware,(req,res)=>{
    const data=CreatRoomSchema.safeParse(req.body)
    if(!data.success){
      res.json({
            message:"iconcorrect inputs"
        })
        return

    }

})
app.listen(3001)