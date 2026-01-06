import { useState } from "react"
import Header from "./components/Header"
import com from "./assets/com.svg"
import boy from "./assets/boy.svg";
import "./App.css"

function App() {
  const name = "Apirak"
  const [age,setAge] = useState(20)
  const [data,setData]= useState([
    {id:1,name:"เฮง",gender:"ชาย"},
    {id:2,name:"เสก",gender:"ชาย"},
    {id:3,name:"เบส",gender:"ชาย"},
    {id:4,name:"ฟลุ๊ค",gender:"ชาย"},
  ])
  const [show,setShow]= useState(true)
  const myStyle={
    color:"red",
    fontSize:"30px"
  }

  console.table(data)
  
  function add(){
    setAge(age+1)
  }

  function Subtract(){
    setAge(age-1)
  }
  

  return(
  <div className ="App">
  <div className ="container">
  <Header/>
  <img src={com}width={100} height={100}/>

    <h1> Say hello! = {name}</h1>
  <p>Lorem ipsum dolor sit amet consectetur</p>
  <h3>อายุ = {age}</h3>

  <button onClick={add}>เพิ่ม</button>
  <button onClick={Subtract}>ลด</button>

  <div className="Header">
  <h2 style={myStyle}>จำนวนประชากร {data.length}</h2>
  <button onClick={()=>setShow(!show)}>{show? "ซ่อน":"แสดง"}</button>
  </div>
  <ul>
    {show && data.map((item) => (
      
      <li key={item.id} >{item.id} | {item.name} | {item.gender}

      <img src={boy}width={100} height={100}/>

      <div className="control">
        <button>ลบ</button>
      </div>
      </li>
    ))}
  </ul>
  </div>
  </div>
  );
}

export default App
