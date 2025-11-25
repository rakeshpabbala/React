import { useState } from "react";

export default function Login(){
  const [u,setU]=useState("");
  const [p,setP]=useState("");
  const [m,setM]=useState("");

  const login=()=>{
    if(u==="admin" && p==="1234") setM("Login Success");
    else setM("Invalid Credentials");
  };

  const page={
    height:"100vh",
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    background:"linear-gradient(135deg,#6a11cb,#2575fc)",
    fontFamily:"Arial"
  };

  const box={
    width:330,
    padding:30,
    borderRadius:12,
    background:"#ffffffcc",
    backdropFilter:"blur(6px)",
    boxShadow:"0 8px 20px rgba(0,0,0,0.2)",
    textAlign:"center"
  };

  const inputStyle={
    width:"100%",
    padding:12,
    margin:"10px 0",
    borderRadius:8,
    border:"1px solid #aaa",
    background:"#f9f9f9"
  };

  const btn={
    width:"100%",
    padding:12,
    marginTop:10,
    border:0,
    borderRadius:8,
    background:"#6a11cb",
    color:"white",
    fontWeight:"bold",
    cursor:"pointer"
  };

  return(
    <div style={page}>
      <div style={box}>
        <h2 style={{color:"#333"}}>Login</h2>
        <input style={inputStyle} value={u} onChange={e=>setU(e.target.value)} placeholder="Username"/>
        <input style={inputStyle} type="password" value={p} onChange={e=>setP(e.target.value)} placeholder="Password"/>
        <button style={btn} onClick={login}>Login</button>
        <p style={{marginTop:10,color:m==="Login Success"?"green":"red"}}>{m}</p>
      </div>
    </div>
  );
}