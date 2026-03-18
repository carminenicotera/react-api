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
      <section id="actors" className="mt-5">
        <div className="container">
          <div className="cards-actors row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">

            {
              actors.map(actors => (
                <div className="col" key={ actors.id }>
                  <div className="card">
                    <h3 className="card-title p-2">{ actors.name }</h3>
                    <img className="card-img-top" src={ actors.image } alt={ actors.name } />
                    <div className="card-body">
                      <span className="personal-data">{ actors.birth_year } { actors.nationality }</span>
                      <p className="card-text">
                        { actors.biography } <br />
                        <span style={{ color: '#5f530b' }}>
                            <strong >Awards:</strong> { actors.awards }
                           </span>
                      </p>
                    </div>
                  </div>
                </div>
              ))
            }

          </div>
        </div>
      </section>
    </>
  )
}

export default App
