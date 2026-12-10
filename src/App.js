import {Component} from 'react'
import {BrowserRouter, Switch, Route, Redirect} from 'react-router-dom'

import CartContext from './context/CartContext'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './components/Login'
import Home from './components/Home'
import Cart from './components/Cart'
import './App.css'

class App extends Component {
  state = {
    cartList: [],
  }

  removeAllCartItems = () => {
    this.setState({cartList: []})
  }

  addCartItem = dish => {
    const {cartList} = this.state
    const existingDish = cartList.find(item => item.dishId === dish.dishId)
    const addedQty = dish.quantity && dish.quantity > 0 ? dish.quantity : 1

    if (existingDish) {
      const updatedList = cartList.map(item =>
        item.dishId === dish.dishId
          ? {...item, quantity: item.quantity + addedQty}
          : item,
      )
      this.setState({cartList: updatedList})
    } else {
      this.setState({
        cartList: [...cartList, {...dish, quantity: addedQty}],
      })
    }
  }

  removeCartItem = dishId => {
    const {cartList} = this.state
    const filteredList = cartList.filter(item => item.dishId !== dishId)
    this.setState({cartList: filteredList})
  }

  incrementCartItemQuantity = dishId => {
    const {cartList} = this.state
    const updatedList = cartList.map(item =>
      item.dishId === dishId ? {...item, quantity: item.quantity + 1} : item,
    )
    this.setState({cartList: updatedList})
  }

  decrementCartItemQuantity = dishId => {
    const {cartList} = this.state
    const updatedList = cartList
      .map(item =>
        item.dishId === dishId ? {...item, quantity: item.quantity - 1} : item,
      )
      .filter(item => item.quantity > 0)
    this.setState({cartList: updatedList})
  }

  render() {
    const {cartList} = this.state

    return (
      <CartContext.Provider
        value={{
          cartList,
          removeAllCartItems: this.removeAllCartItems,
          addCartItem: this.addCartItem,
          removeCartItem: this.removeCartItem,
          incrementCartItemQuantity: this.incrementCartItemQuantity,
          decrementCartItemQuantity: this.decrementCartItemQuantity,
        }}
      >
        <BrowserRouter>
          <Switch>
            <Route exact path="/login" component={Login} />
            <ProtectedRoute exact path="/" component={Home} />
            <ProtectedRoute exact path="/cart" component={Cart} />
            <Redirect to="/" />
          </Switch>
        </BrowserRouter>
      </CartContext.Provider>
    )
  }
}

export default App