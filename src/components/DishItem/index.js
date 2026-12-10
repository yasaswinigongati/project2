import {Component} from 'react'
import CartContext from '../../context/CartContext'
import './index.css'

class DishItem extends Component {
  state = {
    quantity: 0,
  }

  onIncrement = () => {
    this.setState(prevState => ({quantity: prevState.quantity + 1}))
  }

  onDecrement = () => {
    this.setState(prevState => ({
      quantity: prevState.quantity > 0 ? prevState.quantity - 1 : 0,
    }))
  }

  render() {
    const {dishDetails} = this.props
    const {quantity} = this.state

    const {
      dishId,
      dishName,
      dishPrice,
      dishCurrency,
      dishDescription,
      dishImage,
      dishCalories,
      dishAvailability,
      addonCat,
    } = dishDetails

    const hasAddons = Array.isArray(addonCat) && addonCat.length > 0

    return (
      <CartContext.Consumer>
        {value => {
          const {addCartItem} = value

          const onClickAddToCart = () => {
            addCartItem({
              dishId,
              dishName,
              dishPrice,
              dishCurrency,
              dishImage,
              quantity,
            })
          }

          return (
            <li className="dish-item-card">
              <div className="dish-info">
                <h1 className="dish-name">{dishName}</h1>
                <p className="dish-price">
                  {dishCurrency} {dishPrice}
                </p>
                <p className="dish-description">{dishDescription}</p>

                {dishAvailability ? (
                  <>
                    <div className="dish-qty-controller">
                      <button
                        type="button"
                        className="dish-qty-btn"
                        onClick={this.onDecrement}
                      >
                        -
                      </button>
                      <p className="dish-qty-count">{quantity}</p>
                      <button
                        type="button"
                        className="dish-qty-btn"
                        onClick={this.onIncrement}
                      >
                        +
                      </button>
                    </div>
                    {quantity > 0 && (
                      <button
                        type="button"
                        className="add-to-cart-button"
                        onClick={onClickAddToCart}
                      >
                        ADD TO CART
                      </button>
                    )}
                  </>
                ) : (
                  <p className="not-available-text">Not available</p>
                )}

                {hasAddons && (
                  <p className="customizations-text">Customizations available</p>
                )}
              </div>

              <p className="dish-calories">{dishCalories} calories</p>
              <img src={dishImage} alt={dishName} className="dish-image" />
            </li>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default DishItem