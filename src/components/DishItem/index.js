import './index.css'

const DishItem = ({dishDetails, quantity, onIncrement, onDecrement}) => {
  const {
    dishId,
    dishName,
    dishPrice,
    dishImage,
    dishCurrency,
    dishCalories,
    dishDescription,
    dishAvailability,
    dishType,
    addonCat,
  } = dishDetails

  return (
    <li className="dish-card">
      <div className="dish-info-section">
        <div className={`dish-type-box ${dishType === 2 ? 'veg' : 'non-veg'}`}>
          <span
            className={`dish-type-dot ${
              dishType === 2 ? 'veg-dot' : 'non-veg-dot'
            }`}
          />
        </div>

        <div className="dish-details">
          <h1 className="dish-name">{dishName}</h1>
          <p className="dish-price">
            {dishCurrency} {dishPrice}
          </p>
          <p className="dish-description">{dishDescription}</p>

          {dishAvailability ? (
            <div className="quantity-controller">
              <button
                type="button"
                className="control-btn"
                onClick={() => onDecrement(dishId)}
              >
                -
              </button>
              <p className="quantity-count">{quantity}</p>
              <button
                type="button"
                className="control-btn"
                onClick={() => onIncrement(dishId)}
              >
                +
              </button>
            </div>
          ) : (
            <p className="not-available-text">Not available</p>
          )}

          {addonCat && addonCat.length > 0 && (
            <p className="customizations-text">Customizations available</p>
          )}
        </div>
      </div>

      <div className="dish-meta-section">
        <p className="dish-calories">{dishCalories} calories</p>
        <img src={dishImage} alt={dishName} className="dish-image" />
      </div>
    </li>
  )
}

export default DishItem
