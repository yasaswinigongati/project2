import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import CartContext from '../../context/CartContext'
import './index.css'

const Header = props => {
  const {restaurantName = 'UNI Resto Cafe', history} = props

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <CartContext.Consumer>
      {value => {
        const {cartList} = value
        return (
          <header className="app-header">
            <Link to="/" className="restaurant-brand-link">
              <h1 className="restaurant-name">{restaurantName}</h1>
            </Link>
            <div className="header-actions">
              <p className="my-orders-text">My Orders</p>
              <Link to="/cart" className="cart-link">
                <button
                  type="button"
                  data-testid="cart"
                  className="cart-icon-button"
                  aria-label="Cart"
                >
                  🛒
                </button>
                <span className="cart-count-badge">{cartList.length}</span>
              </Link>
              <button
                type="button"
                className="logout-button"
                onClick={onClickLogout}
              >
                Logout
              </button>
            </div>
          </header>
        )
      }}
    </CartContext.Consumer>
  )
}

export default withRouter(Header)