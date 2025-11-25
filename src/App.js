import {Component} from 'react'
import {Route, Switch, Redirect} from 'react-router-dom'

import LoginForm from './components/LoginForm'
import Home from './components/Home'
import Products from './components/Products'
import ProductItemDetails from './components/ProductItemDetails'
import Cart from './components/Cart'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import CartContext from './context/CartContext'

import './App.css'

class App extends Component {
  state = {
    cartList: [],
  }

  removeCartItem = id => {
    this.setState(prevState => {
      const updatedCart = prevState.cartList.filter(item => item.id !== id)
      return {cartList: updatedCart}
    })
  }

  /*onDecrementQuantity = () => {
    const {quantity} = this.state
    if (quantity > 1) {
      this.setState(prevState => ({quantity: prevState.quantity - 1}))
    }
  }*/

  incrementCartItemQuantity = id => {
    this.setState(prevState => {
      const updatedCart = prevState.cartList.map(item =>
        item.id === id ? {...item, quantity: item.quantity + 1} : item,
      )
      return {cartList: updatedCart}
    })
  }

  decrementCartItemQuantity = id => {
    this.setState(prevState => {
      const updatedCart = prevState.cartList
        .map(item => {
          if (item.id === id) {
            if (item.quantity > 1) {
              return {...item, quantity: item.quantity - 1}
            }
            return null
          }
          return item
        })
        .filter(item => item !== null)
      return {cartList: updatedCart}
    })
  }

  removeAllCartItems = () => {
    this.setState({cartList: []})
  }

  //   TODO: Add your code for remove all cart items, increment cart item quantity, decrement cart item quantity, remove cart item

  addCartItem = product => {
    console.log('clickked')
    this.setState(prevState => {
      const exists = prevState.cartList.find(item => item.id === product.id)
      if (exists) {
        const updatedCart = prevState.cartList.map(each =>
          each.id === product.id
            ? {...each, quantity: each.quantity + 1}
            : each,
        )
        return {cartList: updatedCart}
      }
      return {cartList: [...prevState.cartList, product]}
    })

    //   TODO: Update the code here to implement addCartItem
  }

  render() {
    const {cartList} = this.state

    return (
      <CartContext.Provider
        value={{
          cartList,
          addCartItem: this.addCartItem,
          removeCartItem: this.removeCartItem,
          incrementCartItemQuantity: this.incrementCartItemQuantity,
          decrementCartItemQuantity: this.decrementCartItemQuantity,
          removeAllCartItems: this.removeAllCartItems,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginForm} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/products" component={Products} />
          <ProtectedRoute
            exact
            path="/products/:id"
            component={ProductItemDetails}
          />
          <ProtectedRoute exact path="/cart" component={Cart} />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="not-found" />
        </Switch>
      </CartContext.Provider>
    )
  }
}

export default App
