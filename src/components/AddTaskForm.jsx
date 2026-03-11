import { useState } from "react"

const AddTaskForm = ({addTask}) => {

    const [title, setTitle] = useState("")

    const handleAdd = () => {
        addTask(title)
        setTitle("")
    }

    return(
        <div>
            <input value={title} onChange={(e) => setTitle(e.target.value)} />
            <button onClick={handleAdd}>Add Task</button>
        </div>
    )
}

export default AddTaskForm