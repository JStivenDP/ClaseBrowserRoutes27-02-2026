import { useParams } from "react-router-dom";

function Dashboard() {
    const {id} = useParams()
    return (
        <div>
            <h1>Dashboard</h1>
            <p>Id usuario: {id}</p>
        </div>
    )
}

export default Dashboard;