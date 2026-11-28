
import { useState, useEffect } from 'react'

import napolitana from './img/napolitana.jpg'


function Pizza() {

    const [pizza, setPizza] = useState(null)


    useEffect(() => {
        fetch('http://localhost:5000/api/pizzas/p001')
            .then((respuesta) => respuesta.json())
            .then((datos) => {
                setPizza(datos)
            })
    }, [])


    return (
        <div>
            <h2>Detalle de la pizza</h2>
            <h3>{pizza ? pizza.name : "Cargando pizza..."}</h3>

            {pizza && (
                <img
                    src={napolitana}
                    alt={`Pizza ${pizza.name}`}
                    style={{ width: '300px', maxWidth: '100%' }}
                />
            )}


            {pizza && <p>Precio: ${pizza.price.toLocaleString('es-AR')}</p>}


            {pizza && (
                <div>
                    <h4>Ingredientes:</h4>
                    <ul>
                        {pizza.ingredients.map((ingrediente, index) => (
                            <li key={index}>{ingrediente}</li>
                        ))}
                    </ul>

                    <h4>Descripción:</h4>
                    <p>{pizza.desc}</p>
                </div>
            )}



        </div>
    )

}

export default Pizza
