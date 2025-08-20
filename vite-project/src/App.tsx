import './App.css'
import Exercises01 from './components/Exercises01'
import Exercises02 from './components/Exercises02'
import Exercises03 from './components/Exercises03'
import ListPost from './components/ListPost'
import Parent_Comp from './components/Parent_Comp'
import ParentComp from './components/ParentComp'
import App_Comp from './components/App_Comp'
import Todolist from './components/Todolist'

function App() {
  return (
    <>
      <Exercises01 />
      <Exercises02 />
      <Exercises03 />
      <Parent_Comp />
      <ParentComp />
      <ListPost />
      <App_Comp />
      <Todolist />
    </>
  )
}

export default App
