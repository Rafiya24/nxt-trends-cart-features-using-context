// Write your code here
import CartContext from '../../context/CartContext'

import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      console.log(cartList)
      const totalCost = cartList.reduce(
        (sum, each) => sum + each.quantity * each.price,
        0,
      )
      const cartLength = cartList.length

      return (
        <div>
          <h1 className="summary-head">
            Order Total: <span className="span-element">{totalCost}</span>
          </h1>
          <p className="summary-para">{cartLength} Items in cart</p>
          <button className="summart-btn">Checkout</button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
