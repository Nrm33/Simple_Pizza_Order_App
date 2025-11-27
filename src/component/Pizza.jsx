
const Pizza = (props) => {
    return (
        <div className="pizza">
            <h2>{props.name}</h2>
            <p>Price: ${props.price}</p>
            <p>{props.description}</p>
            <img src={props.image} alt="image" />
            
        </div>
    );
}

export default Pizza;