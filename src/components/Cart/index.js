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
                  const dishId = item.dishId || item.id
                  const unitPrice = item.dishPrice || item.price || 0
                  const totalDishPrice = (unitPrice * item.quantity).toFixed(2)

                  return (
                    <li key={dishId} className="cart-item-card">
                      <img
                        src={item.dishImage || item.image}
                        alt={item.dishName || item.name}
                        className="cart-item-image"
                      />
                      <div className="cart-item-details">
                        <p className="cart-item-name">
                          {item.dishName || item.name}
                        </p>
                        <div className="quantity-controls">
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => decrementCartItemQuantity(dishId)}
                          >
                            -
                          </button>
                          <span className="cart-item-quantity">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => incrementCartItemQuantity(dishId)}
                          >
                            +
                          </button>
                        </div>
                        <p className="cart-item-price">Rs {totalDishPrice}</p>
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