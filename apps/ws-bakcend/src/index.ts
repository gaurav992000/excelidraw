
import { WebSocketServer,WebSocket } from "ws";
import jwt, { JwtPayload } from "jsonwebtoken"
import { jwt_secret } from "backend_common/config";
import{ userschema,SigninSchema,CreatRoomSchema} from "common/types"
import { json } from "express";

import { prismaClient } from "@repo/db/client";

const ws=new WebSocketServer({port:8082});
interface User{
    ws:WebSocket,
    rooms:string[],
    userId:string
}

const User:User[]=[]


function checkUser(token:string):string | null{
   try{
    const decoded=jwt.verify(token,jwt_secret);

    if(typeof decoded=="string"){
        return null;
    }
    if(!decoded || !decoded.userId){
        return null;
    }
return decoded.userId



   }catch(e){
    return null
   }
    
}


ws.on('connection',function connection(ws,request){
    const url=request.url;

    if(!url){
        return
    }
    const queryParams=new URLSearchParams(url.split('?')[1]);
    const token=queryParams.get('token')||""
    const userId=checkUser(token)

    if(userId==null){
        ws.close()
        return null
    }
User.push({
    userId,
    rooms:[],
    ws
})


ws.on('message', async function message(data){
   
    
   let parsedData:any;
if(typeof data!=="string"){
    parsedData=JSON.parse(data.toString())
}
else{
    // @ts-ignore
    parsedData=JSON.parse(data.toString())
}
console.log(parsedData);

    if(parsedData.type==="join_room"){
        const user=User.find(x=>x.ws===ws);
        user?.rooms.push(parsedData.roomId)
    }

if(parsedData.type==="leave_room"){
    const user=User.find(x=>x.ws===ws);
    if(!user){
        return
    }

    user.rooms=user?.rooms.filter(x=>x===parsedData.room)
}

if(parsedData.type==="chat"){
    const roomId=parsedData.roomId;
    const message=parsedData.message;


    await prismaClient.chat.create({
        data:{
            roomId:Number(roomId),
            message,
            userId
        }
    })

    User.forEach(user=>{
        if(user.rooms.includes(roomId)){
            user.ws.send(JSON.stringify({
                type:"chat",
                message:message,
                roomId
            }))
        }
    })
} 


})

})











