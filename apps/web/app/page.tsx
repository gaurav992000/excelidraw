"use client"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function(){

const [roomId,SetRoomId]=useState("")

const router=useRouter()

  return (
    <div style={{
      display:"flex",
      justifyContent:"center",
      alignItems:"center",
      height:"100vh",
      width:"100vw"
    }}>
<div> <input style={{
  padding:10
}} value={roomId} onChange={(e)=>{SetRoomId(e.target.value)}} type="text" placeholder="roomId" ></input>


</div>


<button style={{padding:10}} onClick={()=>{
  router.push(`/room/${roomId}`)
}}>join room</button>
     
    </div>

  )
}