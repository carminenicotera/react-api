import { useEffect, useState } from "react"


function App() {

  const [actors, setActors] = useState([])

  function getActors() {
    const api_url = 'https://lanciweb.github.io/demo/api/actors/'
    console.log(api_url);


    fetch(api_url)
      .then(res => res.json())
      .then(data => {
        setActors(data)
      })
  }

  useEffect(getActors, [])

  return (
    <>
      <ul>
        {
          actors?.results?.map(actors => (
            <li key={ actors.id }>
              <img src={ actors.image } alt={ actors.name } /> <br />
              { actors.name }
            </li>
          ))
        }
      </ul>
    </>
  )
}

export default App
