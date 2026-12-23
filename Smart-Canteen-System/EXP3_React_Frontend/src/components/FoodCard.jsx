function FoodCard({ food, onAddToCart }) {
  const isAvailable = food.availability !== false;

  return (
    <article className="food-card">
      <img
        src={food.image || '/images/idli.png'}
        alt={food.foodName}
        loading="lazy"
      />
      <div className="food-card-body">
        <div className="food-card-top">
          <h3>{food.foodName}</h3>
          <span className="price">₹{food.price}</span>
        </div>

        <div className="meta-row">
          <span className="tag">{food.category}</span>
          <span className={isAvailable ? 'avail-yes' : 'avail-no'}>
            {isAvailable ? 'Available' : 'Unavailable'}
          </span>
        </div>

        <p className="food-desc">{food.description}</p>

        <button
          type="button"
          className="btn btn-primary"
          disabled={!isAvailable}
          onClick={() => onAddToCart(food)}
        >
          {isAvailable ? 'Add to Cart' : 'Sold Out'}
        </button>
      </div>
    </article>
  );
}

export default FoodCard;
