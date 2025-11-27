import { useState, useEffect, use } from "react";
import useFetch from "./useFetch";
const Footer = () => {
    const[pizzaDay, setPizzaDay] = useState();

    useEffect(() => {
        fetch("/api/pizza-of-the-day")
        .then(res => res.json())
        .then(data => setPizzaDay(data))
        .catch(err => console.error(err));
    }, []);
    // const pizzaDay = useFetch("/api/pizza-of-the-day");
    // console.log(pizzaDay)
    return (
       <div>
            <h2>{pizzaDay?.name}</h2>
            <p>{pizzaDay?.description}</p>
            <img src={pizzaDay?.image} alt={pizzaDay?.name} />
       </div>
    );
}

export default Footer;