import { initDraw } from "@/draw"

import { useEffect,useRef, useState } from "react"
import { Icon } from "./icon";
import { Circle, Pencil, RectangleEllipsis } from "lucide-react";
import { Game } from "@/draw/Game";

 export type tool="rect"|"circle"|"pencil"

export function Canvas({roomId,socket}:{roomId:string,socket:WebSocket}){

    const canvasRef=useRef<HTMLCanvasElement>(null)
   
    const[game,setgame]=useState<Game>()
    const[selectedtool,setselectedtool]=useState<tool>("circle")


    useEffect(()=>{
        game?.settool(selectedtool)
       
       

    },[selectedtool,game])

    useEffect(()=>{
        if(canvasRef.current){
            const g=new Game(canvasRef.current,socket,roomId);
           
            
            setgame(g)
              return()=>{
            g.destroy()
        }
        }

      
    },[canvasRef])


    
    return  <div style={{
        height:"100vh",
        overflow:"hidden"
    }}
       >
 <canvas ref={canvasRef} width={2000} height={1000}></canvas>
 <Topbar selectedtool={selectedtool} setselectedtool={setselectedtool} ></Topbar>
 
        </div>
       
   

}



function Topbar ({selectedtool,setselectedtool}:{selectedtool:tool,setselectedtool:(s:tool)=>void}){
    return<div style={{
        position:"fixed",
        top:10,
        left:10,
     }}>
        <div style={{display:"flex",color:"white"}}>
<Icon activated={selectedtool==="pencil"} onclick={()=>{setselectedtool("pencil")}} icon={<Pencil></Pencil>}></Icon>
<Icon onclick={()=>{setselectedtool("circle")}} activated={selectedtool==="circle"} icon={<Circle></Circle>}></Icon>
<Icon onclick={()=>{setselectedtool("rect")}} activated={selectedtool==="rect"} icon={<RectangleEllipsis></RectangleEllipsis>}></Icon>
     </div>
     </div>

}