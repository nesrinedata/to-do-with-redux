import React from 'react';
import { useDispatch } from 'react-redux';
import { doneTask, removeTask } from '../redux/todoSlice/TodoSlice';
import EditTask from './EditTask';

const TodoItem = ({ todo }) => {
    const Dispatch = useDispatch();
  return (
    <div className={`todo-item ${todo.isDone ? "done" : "not-done"}`}>
      <div className="text">
        <h2>{todo.title}</h2>
        <p>{todo.description}</p>
      </div>
      <span onClick={()=>Dispatch(doneTask({id:todo.id}))}>{todo.isDone ? "Done" : "Not Done"}</span>
    <EditTask id={todo.id}/>
    <button onClick={()=>Dispatch(removeTask({id:todo.id}))}>Remove</button>
    </div>
  );
};

export default TodoItem;
