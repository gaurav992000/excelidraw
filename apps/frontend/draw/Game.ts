import { getExistingShapes } from "./Http";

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
      radius: number;
    };
export class Game {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  socket: WebSocket;
  roomId: string;
  existingShapes: Shape[];
  clicked: boolean;
  startX: number;
  startY: number;
  selectedtool = "circle";

  constructor(canvas: HTMLCanvasElement, socket: WebSocket, roomId: string) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d")!;
    this.socket = socket;
    this.roomId = roomId;
    this.existingShapes = [];
    this.init();
    this.initMouseHandlers();
    this.initHandlers();
    this.clicked = false;
    this.startX = 0;
    this.startY = 0;
  }
  settool(tool: "circle" | "pencil" | "rect") {
    this.selectedtool = tool;
  }


  async init() {
    this.existingShapes = await getExistingShapes(this.roomId);
    console.log(this.existingShapes);
    this.clearCanvas();
}

destroy() {
    this.canvas.removeEventListener("mousedown", this.mouseDownHandler)

    this.canvas.removeEventListener("mouseup", this.mouseUpHandler)

    this.canvas.removeEventListener("mousemove", this.mouseMoveHandler)
}

initHandlers() {
    this.socket.onmessage = (event) => {
        const message = JSON.parse(event.data);

        if (message.type == "chat") {
            const parsedShape = JSON.parse(message.message)
            this.existingShapes.push(parsedShape.shape)
            this.clearCanvas();
        }
    }
}

clearCanvas() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.fillStyle = "rgba(0, 0, 0)"
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.existingShapes.map((shape) => {
        if (shape.type === "rect") {
            this.ctx.strokeStyle = "rgba(255, 255, 255)"
            this.ctx.strokeRect(shape.x, shape.y, shape.width, shape.height);
        } else if (shape.type === "circle") {
            console.log(shape);
            this.ctx.beginPath();
            this.ctx.arc(shape.centerX, shape.centerY, Math.abs(shape.radius), 0, Math.PI * 2);
            this.ctx.stroke();
            this.ctx.closePath();                
        }
    })
}
//@ts-ignore
mouseDownHandler = (e) => {
    this.clicked = true
    this.startX = e.clientX
    this.startY = e.clientY
}
//@ts-ignore
mouseUpHandler = (e) => {
    this.clicked = false
    const width = e.clientX - this.startX;
    const height = e.clientY - this.startY;

    const selectedtool = this.selectedtool;
    let shape: Shape | null = null;
    if (selectedtool === "rect") {

        shape = {
            type: "rect",
            x: this.startX,
            y: this.startY,
            height,
            width
        }
    } else if (selectedtool === "circle") {
        const radius = Math.max(width, height) / 2;
        shape = {
            type: "circle",
            radius: radius,
            centerX: this.startX + radius,
            centerY: this.startY + radius,
        }
    }

    if (!shape) {
        return;
    }

    this.existingShapes.push(shape);

    this.socket.send(JSON.stringify({
        type: "chat",
        message: JSON.stringify({
            shape
        }),
        roomId: this.roomId
    }))
}

//@ts-ignore
mouseMoveHandler = (e) => {
    if (this.clicked) {
        const width = e.clientX - this.startX;
        const height = e.clientY - this.startY;
        this.clearCanvas();
        this.ctx.strokeStyle = "rgba(255, 255, 255)"
        const selectedtool = this.selectedtool;
        console.log(selectedtool)
        if (selectedtool === "rect") {
            this.ctx.strokeRect(this.startX, this.startY, width, height);   
        } else if (selectedtool === "circle") {
            const radius = Math.max(width, height) / 2;
            const centerX = this.startX + radius;
            const centerY = this.startY + radius;
            this.ctx.beginPath();
            this.ctx.arc(centerX, centerY, Math.abs(radius), 0, Math.PI * 2);
            this.ctx.stroke();
            this.ctx.closePath();                
        }
    }
}

initMouseHandlers() {
    this.canvas.addEventListener("mousedown", this.mouseDownHandler)

    this.canvas.addEventListener("mouseup", this.mouseUpHandler)

    this.canvas.addEventListener("mousemove", this.mouseMoveHandler)    

}






//   initMouseHandlers() {
//     this.canvas.addEventListener("mousedown", (e) => {});

//     this.canvas.addEventListener("mouseup", (e) => {
//       this.clicked = false;
//       const width = e.clientX - this.startX;
//       const height = e.clientY - this.startY;

//       // @ts-ignore
//       const selectedtool = this.selectedtool;
//       let shape: Shape | null = null;
//       if (selectedtool === "rect") {
//         shape = {
//           type: "rect",
//           x: this.startX,
//           y: this.startY,
//           height,
//           width,
//         };
//       } else if (selectedtool === "circle") {
//         const radius = Math.max(width, height) / 2;
//         shape = {
//           type: "circle",
//           radius: radius,
//           centerX: this.startX + radius,
//           centerY: this.startY + radius,
//         };
//       }

//       if (!shape) {
//         return;
//       }
//       console.log(shape);

//       // this.existingShapes.push(shape);

//       this.socket.send(
//         JSON.stringify({
//           type: "chat",
//           message: JSON.stringify({
//             shape,
//           }),
//           roomId: this.roomId,
//         })
//       );
//     });

//     this.canvas.addEventListener("mousemove", (e) => {
//       if (this.clicked) {
//         const width = e.clientX - this.startX;
//         const height = e.clientY - this.startY;
//         this.clearCanvas();
//         this.ctx.strokeStyle = "rgba(255, 255, 255)";
//         const selectedtool = this.selectedtool;
//         console.log(selectedtool);
//         if (selectedtool === "rect") {
//           this.ctx.strokeRect(this.startX, this.startY, width, height);
//         } else if (selectedtool === "circle") {
//           const radius = Math.max(width, height) / 2;
//           const centerX = this.startX + radius;
//           const centerY = this.startY + radius;
//           this.ctx.beginPath();
//           this.ctx.arc(centerX, centerY, Math.abs(radius), 0, Math.PI * 2);
//           this.ctx.stroke();
//           this.ctx.closePath();
//         }
//       }
//     });
//   }
// }
}