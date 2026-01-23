//import { useState } from "react";
import "./App.css";

//Components
import InputTodo from "./components/InputTodoList";
import ListTodo from "./components/ListToDo";

function App() {
  return (
    <>
      <div className="container">
        <InputTodo />
        <ListTodo />
      </div>
    </>
  );
}

export default App;
