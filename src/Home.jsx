import { useNavigate } from "react-router-dom";
function Home() {
    const navigate = useNavigate();
    const irDash=()=>{
        navigate('/dash/123')
    }
    return (
        <div>
            <h1>HOME</h1>
            <button onClick={irDash}>Dashboard</button>
        </div>
    )
}

export default Home;