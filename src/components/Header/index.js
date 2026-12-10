import {AiOutlineShoppingCart} from 'react-icons/ai'
import './index.css'

const Header = ({restaurantName, cartCount}) => (
  <header className="nav-header">
    <h1 className="restaurant-heading">{restaurantName}</h1>
    <div className="orders-container">
      <p className="my-orders-text">My Orders</p>
      <div className="cart-icon-wrapper">
        <AiOutlineShoppingCart className="cart-icon" />
        <span className="cart-count-badge">{cartCount}</span>
      </div>
    </div>
  </header>
)

export default Header