const AddCart = ({ order = [] }) => {
  const totalPrice = order.reduce((sum, item) => {
    return sum + item.price;
  }, 0);

  return (
    <div>
      <h2>Cart Items</h2>

      {order.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {order.map((item, index) => (
            <p key={index}>
              {item.name} - ₹{item.price}
            </p>
          ))}

          <hr />
          <h3>Total Price: ₹{totalPrice}</h3>
        </>
      )}
    </div>
  );
};

export default AddCart;
