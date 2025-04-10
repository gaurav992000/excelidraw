import { HTTP_BACKEND } from "@/config";
import axios from "axios";
import { log } from "console";

type Shape =
  | {
      type: "rect";
      x: number;
      y: number;
      width: number;
      height: number;
    }
  | {
      type: "circle";
      centerX: number;
      centerY: number;
      radius:number;
    };

export async function initDraw(canvas: HTMLCanvasElement, roomId: string,socket:WebSocket) {
  const ctx = canvas.getContext("2d");

  let existingShapes: Shape[] = await getExistingShapes(roomId); //here the shapes istored when the mouseup

  if (!ctx) {
    return;
  }

socket.onmessage=(event)=>{
    const message=JSON.parse(event.data)
    console.log(message);
    console.log(message.message);
    
    
    if(message.type=="chat"){
      const parsedShape = JSON.parse(message.message)
        existingShapes?.push(parsedShape.shape)//here we change in state variable so we have to render again 
        clearCanvas(existingShapes,canvas,ctx)
    }
}


  // by this canvas will be black
  // ctx.fillStyle="rgb(0,0,0)"
  // ctx.clearRect(0,0,canvas.width,canvas.height);

  // ctx.strokeRect(25, 25, 100, 100);

  //x=25,y=25 height=100,width=100

  clearCanvas(existingShapes, canvas,ctx); //this render existing shapes

  let startX = 0;
  let startY = 0;
  let clicked = false;

  canvas.addEventListener("mousedown", (e) => {
    clicked = true;
    startX = e.clientX;
    startY = e.clientY;
  });

  canvas.addEventListener("mouseup", (e) => {
    clicked = false;

    // console.log(e.clientX);
    // console.log(e.clientY);
    //when the mouseup we store the canvas  shape in array
    const width = e.clientX - startX;
    const height = e.clientY - startY;
    let shape:Shape|null=null;
//@ts-ignore
    const selectedtool=window.selectedtool
    if(selectedtool==="rect"){

       shape={
      //@ts-ignore
      type: window.selectedtool,
      x: startX,
      y: startY,
      height,
      width,
    };
    }else if(selectedtool==="circle"){
      const radius=Math.max(width,height)/2
      shape={
        type:"circle",
        radius:radius,
        centerX:startX+radius,
        centerY:startY+radius
      }

    }
    if(!shape){
      return
    }
    

    existingShapes?.push(shape)
//send the shapes to backend
if(socket.readyState===WebSocket.OPEN){
  console.log(shape);
  
  socket.send(JSON.stringify({
  type:"chat",
  message:JSON.stringify({
    shape
  }),
  roomId
}))
}else{

  console.error('WebSocket is not in OPEN state. Current state:', socket.readyState);

}



  });

  canvas.addEventListener("mousemove", (e) => {
    if (clicked) {
      const width = e.clientX - startX;
      const height = e.clientY - startY;
      clearCanvas(existingShapes,canvas,ctx);

      // ctx.clearRect(0, 0, canvas.width, canvas.height);
      // ctx.fillStyle = "rgb(0,0,0)"
      // ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.strokeStyle = "rgb(255,255,255)";
      //@ts-ignore
      const selectedtool=window.selectedtool
      
if(selectedtool==="rect"){
  ctx.strokeRect(startX, startY, width, height);
  //@ts-ignore
}else if(selectedtool===" "){
  const radius=Math.max(width,height)/2
  const centerX=startX+radius
  const centerY=startY+radius;
  
  ctx.beginPath();
  ctx.arc(centerX,centerY,radius,0,Math.PI*2);
  ctx.stroke();
  ctx.closePath()


}
      
    }
  });
}

function clearCanvas(existingShapes: Shape[], canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(0, 0, 0)"
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  existingShapes?.map((shape) => {
      if (shape.type === "rect") {
          ctx.strokeStyle = "rgba(255, 255, 255)"
          ctx.strokeRect(shape.x, shape.y, shape.width, shape.height);
      }else if(shape.type==="circle"){
        ctx.beginPath();
        ctx.arc(shape.centerX,shape.centerY,shape.radius,0,Math.PI*2)
        ctx.stroke();
        ctx.closePath();

      }
  })
}

// from here we get the existing shape which store in db
async function getExistingShapes(roomId: String) {
  const res = await axios.get(`${HTTP_BACKEND}/chats/${roomId}`);

  const messages = res.data.messages;
  console.log(messages);
  

  const shapes = messages?.map((x: { message: string }) => {
    const messageData = JSON.parse(x.message);
    return messageData.shape;
  });

  return shapes;
  console.log(shapes);
  
}




