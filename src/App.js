
import './App.css';
import Header from './components/Header';
import TodoList from './components/TodoList';
import TodoItem from './components/TodoItem';


function App() {
  return (
    <div className="App">
      <Header/>
      <TodoList /> 
    </div>
  );
}

export default App;
