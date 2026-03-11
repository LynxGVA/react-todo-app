const TaskItem = ({title, deleteTask, id, completed, toggleTask}) => {
    return (
        <div className="task">
            <span style={{textDecoration: completed ? "line-through" : "none"}}>{title}</span>
            <input type="checkbox" checked={completed} onChange={() => toggleTask(id)} />
            <button onClick={() => deleteTask(id)}>Delete</button>
        </div>
    )
}

export default TaskItem