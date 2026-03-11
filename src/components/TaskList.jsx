import TaskItem from "./TaskItem";

const TaskList = ({ tasks, deleteTask, toggleTask }) => {
  return (
    <div>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          title={task.title}
          id={task.id}
          deleteTask={deleteTask}
          completed={task.completed}
          toggleTask={toggleTask}
        />
      ))}
    </div>
  );
};

export default TaskList;
