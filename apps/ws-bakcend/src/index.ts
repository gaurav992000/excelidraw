
import { WebSocketServer } from "ws";
import jwt, { JwtPayload } from "jsonwebtoken"
import { jwt_secret } from "backend_common/config";
import{ userschema,SigninSchema,CreatRoomSchema} from "common/types"

const ws=new WebSocketServer({port:8080});

ws.on('connection',function connection(ws,request){
    const url=request.url;

    if(!url){
        return
    }
    const queryParams=new URLSearchParams(url.split('?')[1]);
    const token=queryParams.get('token')||""
    const decoded=jwt.verify(token,jwt_secret)

    if(!decoded|| (decoded as JwtPayload).userId){
        ws.close();
        return
    }
})


ws.on('message',function message(ws){
    ws.send("pong")
})