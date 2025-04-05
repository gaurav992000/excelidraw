import { initDraw } from "@/draw"

import { useEffect,useRef, useState } from "react"
import { Icon } from "./icon";
import { Circle, Pencil, RectangleEllipsis } from "lucide-react";
type shape="rect"|"cricle"|"pencil"

export function Canvas({roomId,socket}:{roomId:string,socket:WebSocket}){

    const canvasRef=useRef<HTMLCanvasElement>(null)
    console.log(socket);
    const[selectedtool,setselectedtool]=useState<shape>("cricle")


    useEffect(()=>{
        //@ts-ignore
        //sharing state globaly by appling on windows object
        window.selectedtool=selectedtool

    },[selectedtool])

    useEffect(()=>{
        if(canvasRef.current){
            initDraw(canvasRef.current,roomId,socket)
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



function Topbar ({selectedtool,setselectedtool}:{selectedtool:shape,setselectedtool:(s:shape)=>void}){
    return<div style={{
        position:"fixed",
        top:10,
        left:10,
     }}>
        <div style={{display:"flex",color:"white"}}>
<Icon activated={selectedtool==="pencil"} onclick={()=>{setselectedtool("pencil")}} icon={<Pencil></Pencil>}></Icon>
<Icon onclick={()=>{setselectedtool("cricle")}} activated={selectedtool==="cricle"} icon={<Circle></Circle>}></Icon>
<Icon onclick={()=>{setselectedtool("rect")}} activated={selectedtool==="rect"} icon={<RectangleEllipsis></RectangleEllipsis>}></Icon>
     </div>
     </div>

}