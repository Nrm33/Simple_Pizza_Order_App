import React, { useState, useEffect } from "react";
import AddCart from "./AddCart";
 
export default function Order() {
  const [pizzaList, setPizzaList] = useState([]);
  const [pizzaType, setPizzaType] = useState("");
  const [pizzaSize, setPizzaSize] = useState("M");
  const [order, setOrder] = useState([]);
 
  useEffect(() => {
    fetch("/api/pizzas")
      .then(res => res.json())
      .then(data => setPizzaList(data))
      .catch(err => console.error(err));
  }, []);
 
  const selectedPizza = pizzaList.find((pizza => pizza.name === pizzaType));

 
  const price = selectedPizza?.sizes[pizzaSize]
    const handleClick = (e) => {
        e.preventDefault();
        setOrder([...order,{price, name: selectedPizza.name}]);
    }

   console.log(order)
  return (
 
 
    <div className="order-page">
      <div className="order">
        <h2>Create Order</h2>
        <form>
          <div>
           
            <div>
              <label htmlFor="pizza-type">Pizza Type</label>
              <select
                onChange={(e) => setPizzaType(e.target.value)}
                name="pizza-type"
                value={pizzaType}
              >
                <option value="">Select</option>
                {pizzaList.map((pizza) => (
                  <option key={pizza.name} value={pizza.name}>
                    {pizza.name}
                  </option>
                ))}
              </select>
            </div>          
            {selectedPizza && (
              <div>
 
                {( selectedPizza?.image) && (
                    <img
                        src={ selectedPizza.image}
                        alt={selectedPizza.name}
                    />
                )}
 
               
 
                <h3>{selectedPizza.name}</h3>
                <p>{selectedPizza.description}</p>
                <p><strong>Price: </strong> ₹{selectedPizza.sizes[pizzaSize]}</p>
              </div>
            )}
 
         
            <div>
              <label htmlFor="pizza-size">Pizza Size</label>
              <div>
                <span>
                  <input
                    onChange={(e) => setPizzaSize(e.target.value)}
                    checked={pizzaSize === "S"}
                    type="radio"
                    name="pizza-size"
                    value="S"
                    id="pizza-s"
                  />
                  <label htmlFor="pizza-s">Small</label>
                </span>
                <span>
                  <input
                    onChange={(e) => setPizzaSize(e.target.value)}
                    checked={pizzaSize === "M"}
                    type="radio"
                    name="pizza-size"
                    value="M"
                    id="pizza-m"
                  />
                  <label htmlFor="pizza-m">Medium</label>
                </span>
                <span>
                  <input
                    onChange={(e) => setPizzaSize(e.target.value)}
                    checked={pizzaSize === "L"}
                    type="radio"
                    name="pizza-size"
                    value="L"
                    id="pizza-l"
                  />
                  <label htmlFor="pizza-l">Large</label>
                </span>
              </div>
            </div>
 
            <button type="submit" onClick={handleClick}>Add to Cart</button>
          </div>
        </form>
      </div>
      <AddCart order={order}/>
    </div>
  );
}