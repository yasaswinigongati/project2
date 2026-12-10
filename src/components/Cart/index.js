import Header from '../Header'
import CartContext from '../../context/CartContext'
import './index.css'

const Cart = () => (
  <CartContext.Consumer>
    {value => {
      const {
        cartList,
        removeAllCartItems,
        removeCartItem,
        incrementCartItemQuantity,
        decrementCartItemQuantity,
      } = value

      const isCartEmpty = cartList.length === 0

      return (
        <div className="cart-page-container">
          <Header />
          {isCartEmpty ? (
            <div className="empty-cart-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
                alt="empty cart"
                className="empty-cart-image"
              />
              <h1 className="empty-cart-heading">Your Cart Is Empty</h1>
            </div>
          ) : (
            <div className="cart-content-container">
              <div className="cart-header-row">
                <h1 className="cart-heading">My Cart</h1>
                <button
                  type="button"
                  className="remove-all-button"
                  onClick={removeAllCartItems}
                >
                  Remove All
                </button>
              </div>
              <ul className="cart-items-list">
                {cartList.map(item => {
                  const {
                    dishId,
                    dishName,
                    dishImage,
                    dishPrice,
                    dishCurrency = 'SAR',
                    quantity,
                  } = item
                  const totalDishPrice = Number(dishPrice || 0) * quantity

                  return (
                    <li key={dishId} className="cart-item-card">
                      <img
                        src={dishImage}
                        alt={dishName}
                        className="cart-item-image"
                      />
                      <div className="cart-item-details">
                        <p className="cart-item-name">{dishName}</p>
                        <div className="quantity-controls">
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => decrementCartItemQuantity(dishId)}
                          >
                            -
                          </button>
                          <p className="cart-item-quantity">{quantity}</p>
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => incrementCartItemQuantity(dishId)}
                          >
                            +
                          </button>
                        </div>
                        <p className="cart-item-price">
                          {dishCurrency} {totalDishPrice}
                        </p>
                        <button
                          type="button"
                          className="remove-item-button"
                          onClick={() => removeCartItem(dishId)}
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default Cart