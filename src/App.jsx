import { useEffect, useState } from "react"


function App() {

  const [actors, setActors] = useState([])
  const api_url = 'https://lanciweb.github.io/demo/api/actors/'

  function getActors() {
    console.log(api_url);

    fetch(api_url)
      .then(res => res.json())
      .then(data => {
        setActors(data)
        console.log(data);
        
      })
  }

  useEffect(getActors, [])

  return (
    <>
      <ul>
        {
          actors.map(actors => (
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
