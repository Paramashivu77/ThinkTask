import Progresstracker from "./Components/Progresstracker";
import Taskform from "./Components/Taskform";
import TaskList from "./Components/TaskList";

export default function () {
  return (
    <div>
      <h1>Task Focus</h1>
      <p>Our friendly TaskManager</p>
      <Taskform/>
      <TaskList/>
      <Progresstracker/>
      <button>clear all tasks</button>
    </div>
  )
}
