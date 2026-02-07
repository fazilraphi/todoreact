import "./App.css";
import Navbar from "./components/Navbar";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { v4 as uuidv4 } from "uuid";

import { useState,useEffect } from "react";
function App() {
  const [todo, settodo] = useState("");
  const [todos, settodos] = useState([]);
const [showFinished, setshowFinished] = useState(true)
//for local storage 
useEffect(() => {
  let todoString = localStorage.getItem("todos"); 
  if (todoString) {
    let todos = JSON.parse(localStorage.getItem("todos")) 
    settodos(todos)
   }
   
  }, [])





 const saveToLS = (params) => {
  localStorage.setItem("todos", JSON.stringify(todos));
   
 }
 const toggleFinished = () => {
  setshowFinished(!showFinished)
 }

  const handleEdit = (e,id) => {
    let t= todos.filter(i=> {return i.id===id;})
    settodo(t[0].todo);
    let newtodos= todos.filter(item=> {return item.id!==id;});
   
    settodos(newtodos);
   saveToLS()
   
   
  };
  const handleDelete = (e,id) => {
   const confirmed = window.confirm(
      "Are you sure you want to delete this todo?"
    );

    if (!confirmed) return;
    let newtodos= todos.filter(item=> {return item.id!==id;});
   
    settodos(newtodos);
    saveToLS()
  };
  const handleSave = () => {
    settodos([...todos, { id:uuidv4(),todo,isCompleted:false}]);
    settodo("");
   saveToLS()
  };
  const handleChange = (e) => {
    settodo(e.target.value);
    
  };
  const handleCheckbox = (e) => {
    let id= e.target.name ;
    let index= todos.findIndex(item=> {return item.id===id;});
    let newtodos= [...todos];
    newtodos[index].isCompleted= !newtodos[index].isCompleted;
    settodos(newtodos);
   saveToLS()
  }

  return (
    <>
      <Navbar />
      <div className="conatiner md : mx-auto md: w-1/2 my-5 bg-violet-100 p-5 rounded-xl min-h-[80vh]">
        <div className="addtodo text-lg font-semibold flex gap-5 mb-5 mt-2">
          <h2>Add Todo</h2>
          <input onChange={handleChange} value={todo}
            className=" w-1/2 text-lg font-semibold p-1 text-sm"
            type="text"
          />
          <button  onClick={handleSave} disabled={todo.length<5} className="bg-blue-200 px-3 rounded-md text-sm">
            Save
          </button>
        </div>
        <input onChange={toggleFinished} type="checkbox" checked={showFinished} /> kitha Finsh Hua
        <div className="h-[1px] bg-black w-1/2 mx-auto my-2"></div>
        <h1 className="font-bold text-xl">Your Todo</h1>
        <div className="todos">
          {todos.length===0 && <div className="text-center font-bold p-20 text-5xl"><h1>GET A JOB LIL BRO</h1></div>}
          {todos.map(item=>{

         return (showFinished || !item.isCompleted) && <div key={item.todo} className="todo flex md :w-1/2 gap-5 justify-between p-3 rounded-lg my-4 ">
          <div className="flex gap-5">
          <input name={item.id} onChange={handleCheckbox} type="checkbox" value={item.isCompleted} className="cursor-pointer"/>
          <div className={item.isCompleted? "line-through" : ""}>{item.todo}</div>
</div>
          <div className="buttons flex gap-2 py-2 h-full ">
            <button onClick={(e)=>{handleEdit(e,item.id)}} className="bg-blue-200 px-3 py-1 rounded-md text-sm font-semibold">
              <FaEdit />
            </button>
            <button onClick={(e)=>{handleDelete(e,item.id)}} className="bg-blue-200 px-3 py-1 rounded-md text-sm font-semibold">
              <MdDelete />
            </button>
          </div>
        </div>
        })}
        </div>
        
      </div>
    </>
  );
}

export default App;
