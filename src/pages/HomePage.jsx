import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

function HomePage() {

    const [characters, setCharacters] = useState(null)

    useEffect(() => {
        axios.get("https://characters-api.edu.ironhack.com/characters")
            .then((response) => {
                setCharacters(response.data)
            })
            .catch((e) => {
                console.log("Error getting characters from the API...");
            })
    }, [])

    if (characters === null) {
        return <h2>Loading...</h2>
    }

    return (
        <>
            <h2>Number of characters: {characters.length}</h2>

            {characters.map((characterObj, index) => {
                return (
                    <div key={index} className="box">
                        <p>{characterObj.name}</p>
                        <p>Occupation: {characterObj.occupation}</p>
                        <p>Weapon: {characterObj.weapon}</p>

                        <Link to={`/characters/${characterObj.id}`}>
                            <button>More details</button>
                        </Link>

                    </div>
                )
            })}
        </>
    )
}

export default HomePage