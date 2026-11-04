
import Header from './Header'
import CardPizza from './CardPizza'
import { pizzas } from './pizzas'

function Home() {
  return (
    <>
      <Header />

      <main className="container my-4">
        <h2>Nuestras pizzas</h2>
        <p>Conocé nuestras variedades.</p>

        <div className="row">
          {pizzas.map((pizza) => (
            <div className="col-md-4 mb-4" key={pizza.id}>
              <CardPizza
                name={pizza.name}
                price={pizza.price}
                ingredients={pizza.ingredients}
                img={pizza.img}
              />
            </div>
          ))}
        </div>
      </main>
    </>
  )
}

export default Home
