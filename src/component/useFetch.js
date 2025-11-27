import { useState, useEffect } from "react";    

const useFetch = (url) => {
   const[pizzaDay, setPizzaDay] = useState();

    useEffect(() => {
        fetch("/api/pizza-of-the-day")
        .then(res => res.json())
        .then(data => setPizzaDay(data))
        .catch(err => console.error(err));
    }, []);

  return [pizzaDay];
};

export default useFetch;