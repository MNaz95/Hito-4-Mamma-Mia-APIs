
import { useState, useEffect } from 'react'

import Header from './Header'
import CardPizza from './CardPizza'

import napolitana from './img/napolitana.jpg'
import espanola from './img/espanola.jpg'
import salame from './img/salame.jpg'
import cuatroEstaciones from './img/cuatro_estaciones.jpg'
import bacon from './img/bacon.jpg'
import polloPicante from './img/pollo_picante.jpg'

const imagenesPizzas = {
  p001: napolitana,
  p002: espanola,
  p003: salame,
  p004: cuatroEstaciones,
  p005: bacon,
  p006: polloPicante
}

function Home() {
  const [pizzasAPI, setPizzasAPI] = useState([])


  useEffect(() => {
    fetch('http://localhost:5000/api/pizzas')
      .then((respuesta) => respuesta.json())

      .then((datos) => {
        setPizzasAPI(datos)
      })

  }, [])



  return (
    <>
      <Header />

      <main className="container my-4">
        <h2>Nuestras pizzas</h2>
        <p>Conocé nuestras variedades.</p>

        <div className="row">

          {pizzasAPI.map((pizza) => (

            <div className="col-md-4 mb-4" key={pizza.id}>
              <CardPizza
                name={pizza.name}
                price={pizza.price}
                ingredients={pizza.ingredients}
                img={imagenesPizzas[pizza.id] || pizza.img}
              />
            </div>
          ))}
        </div>
      </main>
    </>
  )
}

export default Home
