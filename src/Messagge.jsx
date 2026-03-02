import { useParams } from "react-router-dom";

function Mesagge() {
    const params = useParams()
    return (
        <div>
            <h1>Messages</h1>
            <p>Nombre usuario: {params.name}</p>
        </div>
    )
}

export default Mesagge;