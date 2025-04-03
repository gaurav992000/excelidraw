
"use client"


import { initDraw } from "@/draw";
import { useEffect, useRef, useState } from "react";
import { WS_URL } from "@/config";
import { Canvas } from "./canvas";


/// THIS PAGE MAKE A WEB SOCKET CONNECTION
export default function Roomcanvas({roomId}:{roomId:string}) {

  
const[socket,setsocket]=useState<WebSocket | null>(null)//we can difine the socket in serverside but then when socket doesnot connect well then blank page will lode in clinet side 
//In a browser environment, you should use the native WebSocket API instead of the ws package
// The ws package is specifically for Node.js server-side WebSocket implementations
// When you're working in a React client component ("use client"), you want to use the browser's built-in WebSocket API
const [isConnected, setIsConnected] = useState(false);



useEffect(()=>{
    const ws=new WebSocket(`${WS_URL}?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJjYmJlYjE3NC0wZmU1LTRiOTUtYmQ0OC02ZDY5OGQxMjBjZGIiLCJpYXQiOjE3NDM0OTY1ODB9.izRU7bRQf0zxXX28Qv0WTpsqU7q2106b0NMEKYgb-bo`)

    ws.onopen=()=>{
        setsocket(ws)
        setIsConnected(true)
        const data=JSON.stringify({
            type:"join_room",
            roomId
        })

        ws.send(data)
        // ws.send(JSON.stringify({
        //     type:"join_room",
        //     roomId
        //     //by joing room we get the own shapes
           
            
        // }))
        console.log(data);
        
    }
  
    


    ws.onclose = () => {
        setIsConnected(false);
    };

    ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        setIsConnected(false);
    };

    return () => {
        if (ws.readyState === WebSocket.OPEN) {
            ws.close();
        }
    };




},[])

if(!socket){
    return <div>
        connecting to server.....
    </div>
}
console.log(socket);


return <div>
   <Canvas roomId={roomId} socket={socket}></Canvas>
</div>
    
}