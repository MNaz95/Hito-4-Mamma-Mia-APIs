
import { useState } from 'react'

import { pizzaCart } from './pizzas'

function Cart() {

    const [cart, setCart] = useState(pizzaCart)

    const aumentarCantidad = (id) => {
        setCart(cart.map((pizza) =>
            pizza.id === id
                ? { ...pizza, count: pizza.count + 1 }
                : pizza
        ))
    }

    const disminuirCantidad = (id) => {
        setCart(
            cart
                .map((pizza) =>
                    pizza.id === id
                        ? { ...pizza, count: pizza.count - 1 }
                        : pizza
                )
                .filter((pizza) => pizza.count > 0)
        )
    }

    const total = cart.reduce((acumulador, pizza) => {
        return acumulador + pizza.price * pizza.count
    }, 0)


    return (
        <main className="container my-4">
            <h2>Carrito de compras</h2>
            <p>Estas son las pizzas de tu pedido.</p>


            {cart.map((pizza) => (

                <div
                    key={pizza.id}
                    className="d-flex align-items-center gap-4 border-bottom py-3"
                >

                    <img
                        src={pizza.img}
                        alt={`Pizza ${pizza.name}`}
                        width="150"
                    />


                    <div>
                        <h3>Pizza {pizza.name}</h3>

                        <p>Precio: ${pizza.price.toLocaleString("es-AR")}</p>

                        <p>Cantidad: {pizza.count}</p>


                        <div className="d-flex justify-content-center gap-2 mt-2">
                            <button
                                className="btn btn-outline-danger btn-sm"
                                onClick={() => disminuirCantidad(pizza.id)}
                            >
                                -
                            </button>

                            <button
                                className="btn btn-outline-success btn-sm"
                                onClick={() => aumentarCantidad(pizza.id)}
                            >
                                +
                            </button>
                        </div>

                    </div>


                </div>
            ))}

            <h3>Total: ${total.toLocaleString("es-AR")}</h3>

            <button className="btn btn-success mt-3">
                Pagar
            </button>

        </main>
    )
}

export default Cart
