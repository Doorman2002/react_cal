import { useState } from "react"

export default function Calculator(){
    

    function calculate(){
        try{
            for(let i=0; i<num.length;i++){
                console.log(i)
                if (num.includes("+")){
                    let split=num.split("+")
                    const result=parseFloat(split[0])+parseFloat(split[1])
                    setNum(result.toString())

                }
                if (num.includes("-")){
                    let split=num.split("-")
                    const result=parseFloat(split[0]) -parseFloat(split[1])
                    setNum(result.toString())
                }
                  if (num.includes("*")){
                    let split=num.split("*")
                    const result=parseFloat(split[0]) *parseFloat(split[1])
                    setNum(result.toString())
                }
                  if (num.includes("/")){
                    let split=num.split("/")
                    const result=parseFloat(split[0]) /parseFloat(split[1])
                    setNum(result.toString())
                }
                  if (num.includes("^")){
                    let split=num.split("^")
                    const result=parseFloat(split[0]) **parseFloat(split[1])
                    setNum(result.toString())
                }
                if (num.includes("%")){
                    let strip=num.split("%")
                    let result=parseFloat(strip[0])*100
                    console.log(strip)
                    console.log(result)
                    setNum(result.toString());

                }
            }
                
        }
        catch(error){
            setNum(error);
            console.log(error);

        }

    }
    const [num,setNum]=useState('')
  

    function backspace(){
        return setNum(num.slice(0,-1))
    }
    function handleClick(digit){
        setNum((value)=>(value+digit))
    }
    return (
        <>
        <div>
            <div>{/* conditional statement */}
                
                <input type="text" 
                readOnly
                onChange={(event)=>{event.target.value}}
                value={num ==''? '0':num}/>
            </div>

            <div>
                <button onClick={()=>{setNum("")}}>C</button>
                <button onClick={backspace}>BS</button>
                <button onClick={()=>{handleClick("%")}}>%</button>
                <button onClick={calculate}>=</button>
            </div>

             <div>
                <button onClick={()=>{handleClick("7")}}>7</button>
                <button onClick={()=>{handleClick("8")}}>8</button>
                <button onClick={()=>{handleClick("9")}}>9</button>
                <button onClick={()=>{handleClick("*")}}>*</button>
            </div>

            <div>
                <button onClick={()=>{handleClick("4")}}>4</button>
                <button onClick={()=>{handleClick("5")}}>5</button>
                <button onClick={()=>{handleClick("6")}}>6</button>
                <button onClick={()=>{handleClick("-")}}>-</button>
            </div>

            <div>
                <button onClick={()=>{handleClick("1")}}>1</button>
                <button onClick={()=>{handleClick("2")}}>2</button>
                <button onClick={()=>{handleClick("3")}}>3</button>
                <button onClick={()=>{handleClick("+")}}>+</button>
            </div>

            <div>
                <button onClick={()=>{handleClick("^")}}>^</button>
                <button onClick={()=>{handleClick("0")}}>0</button>
                <button onClick={()=>{handleClick(".")}}>.</button>
                <button onClick={()=>{handleClick("/")}}>/</button>
            </div>

        </div>
        
        </>
    )
}