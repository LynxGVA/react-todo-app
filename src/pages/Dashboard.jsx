import Layout from "../components/Layout"
import TaskList from "../components/TaskList"
import { useEffect, useState } from "react"
import AddTaskForm from "../components/AddTaskForm"

const Dashboard = () => {

    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem("tasks")
        return saved ? JSON.parse(saved) : []
    })

    const [filter, setFilter] = useState("all")

    const filteredTasks = tasks.filter(task => {
        if (filter === "active") return !task.completed
        if (filter === "completed") return task.completed
        return true
    })

    const activeCount = tasks.filter(task => !task.completed).length

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks))
    })

    const addTask = (title) => {
        const newTask = {
            id: Date.now(),
            title: title
        }

        setTasks([...tasks, newTask])
    }

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id))
    }

    const toggleTask = (id) => {
        setTasks(tasks.map(task => task.id === id ? {...task, completed: !task.completed} : task))
    }

    return (
        <div className="container"> 
            <Layout>
                <h1>Dashboard</h1>
                <button onClick={() => setFilter("all")}>All</button>
                <button onClick={() => setFilter("active")}>Active</button>
                <button onClick={() => setFilter("completed")}>Completed</button>
                <p>{activeCount} tasks left</p>
                <AddTaskForm addTask={addTask} />
                <TaskList tasks={filteredTasks} deleteTask={deleteTask} toggleTask={toggleTask}/>
            </Layout>
        </div>
    )
}

export default Dashboard