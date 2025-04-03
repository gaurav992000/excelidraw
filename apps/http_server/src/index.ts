
import express from "express"
import jwt from "jsonwebtoken"
import { middleware } from "./middelware";
import { jwt_secret } from "backend_common/config";
import { userschema,SigninSchema,CreatRoomSchema } from "common/types";
import { prismaClient } from "@repo/db/client";
import cors from "cors"
const app=express();
app.use(express.json())
app.use(cors())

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
//@ts-ignore
app.post("/room", middleware, async (req, res) => {
    // @ts-ignore
    console.log(req.userId);
    //@ts-ignore
    if (!req.userId) {
        return res.status(403).json({ message: "Not authenticated" });
    }
    
    const parsedData = CreatRoomSchema.safeParse(req.body);
    if (!parsedData.success) {
        res.json({
            message: "Incorrect inputs"
        })
        return;
    }
    // @ts-ignore: TODO: Fix this
    const userId = req.userId;

    try {
        const room = await prismaClient.room.create({
            data: {
                slug: parsedData.data.name,
                adminId: userId
            }
        })

        res.json({
            roomId: room.id
        })
    } catch(e) {
        res.status(411).json({
            message: "Room already exists with this name"
        })
    }
})

// by this end point we get the old chats

app.get("/chats/:roomId", async (req, res) => {
    try {
        const roomId = Number(req.params.roomId);
        console.log(req.params.roomId);
        const messages = await prismaClient.chat.findMany({
            where: {
                roomId: roomId
            },
            orderBy: {
                id: "desc"
            },
            take: 1000
        });

        res.json({
            messages
        })
    } catch(e) {
        console.log(e);
        res.json({
            messages: []
        })
    }
    
})




app.get("/room/:slug",async (req ,res)=>{
    const slug=req.params.slug;
    const room=await prismaClient.room.findFirst({
        where:{
            slug
        }
    })
    res.json({
        room
    })
})
    




app.listen(3001)