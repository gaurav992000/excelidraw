

import Roomcanvas from "@/components/Roomcanvas";
import Canvas from "@/components/Roomcanvas";

//MAKE THIS THE SERVER COMPONENT BY MOVING THE LOGIC TO THE COMPONTENT/CANVAS BECAUSE ASYNC FUNCTION CANT BE A SERVER COMPONENT
// import { initDraw } from "@/draw";
// import { useEffect, useRef } from "react";
export default async function canvasPage({params}:{
    params:{
        roomId:string
    }
}) {
const roomId=(await params).roomId
console.log(roomId);


return <Roomcanvas roomId={roomId}></Roomcanvas>

    // const CanvasRef = useRef<HTMLCanvasElement>(null);


    //first time the canvas is empty 
    // useEffect(() => {

    //     if (CanvasRef.current) {
    //         const canvas = CanvasRef.current;
    //         initDraw(canvas)

    //         const ctx = canvas.getContext("2d")

           
    //     }




    // }, [CanvasRef])


    // return <div>
    //   <canvas></canvas>
    // </div>
}