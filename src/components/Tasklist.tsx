/**
 * Lists & components.

Task: Build a TaskList component.

Requirements:

Create a Task type with: id (string), title (string), completed (boolean)
Hardcode an array of 4-5 tasks in App.tsx to test with (mix of completed and not)
Build a TaskList component that:
Receives the list as props
Shows a heading: "X tasks remaining" (only uncompleted ones)
Renders each task in a list
Completed tasks look visually different (your choice — strikethrough, opacity, different colour)
If the list is empty, shows: "No tasks yet"
 */

import type { TaskListProps } from "../types";
import "./TaskList.css";
const EmptyState: React.FC = () => {
  return <h5>No tasks yet</h5>;
};
const TaskItems: React.FC<{ tasks: TaskListProps }> = ({ tasks }) => {
  return tasks.map((task) => (
    <div key={`Task-${task.id}`} className="task__row">
      <h6 className={task.completed ? "task__completed" : "task__incompleted"}>
        <span className="task__icon">{task.completed ? "✓" : "✗"}</span>
        <span className="task__title">{task.title}</span>
      </h6>
    </div>
  ));
};

const TaskList = ({ tasks }: { tasks: TaskListProps }) => {
  const remainingTasks = tasks.filter((task) => !task.completed);
  const isEmpty = tasks.length === 0;
  return (
    <div className="tasklist">
      <h2>Task List</h2>
      <h5>{remainingTasks.length} tasks remaining</h5>
      {isEmpty ? <EmptyState /> : <TaskItems tasks={tasks} />}
    </div>
  );
};

export default TaskList;
