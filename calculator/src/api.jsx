import { useState } from "react";
export default function Api(){
const [name,setName]=useState("")
const [email,setEmail]=useState("")
async function handleSubmit(e) {
e.preventDefault();
const data={name,email}
try {
    await fetch("http://127.0.0.1:8000/",
   {method : "POST",
    headers:{'Content-Type':"application/json",},

    body:JSON.stringify(data),})

    // const result =await response.json();
    setName("")
    setEmail("")

}  
  catch(error){
    console.Console.log(error)
  }
}
return(
    <div>
        <h2>Patient form</h2>
        <form onSubmit={handleSubmit}>

        <div>


            <label htmlFor="name">Patient name</label>
            <input type="text"
            onChange={(e)=>{setName(e.target.value)}}
            value={name} />
        <br />
            <label htmlFor="email">Email</label>
            <input type="text"
            value={email}
            onChange={(e)=>{setEmail(e.target.value)}} />
            <br />
            <button type="submit">submit</button>
        </div>

        </form>



    </div>
)

}