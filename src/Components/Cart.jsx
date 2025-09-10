import { useContext } from "react";
import Modal from "./UI/Modal";
import CartContext from "../Store/CartContext";
import Button from "./UI/Button";
import { currencyFormatter } from "../util/formatting";
import UserProgressContext from "../Store/UserProgressContext";
import CartItem from "./CartItem";

export default function Cart(){
    const userProgressCtx = useContext(UserProgressContext)
    const cartCtx = useContext(CartContext);
    const totalPrice = cartCtx.items.reduce((total , item)=> total + item.price*item.quantity ,0);

    function handleCartClose(){
        userProgressCtx.hideCart();
    }
    function handleGotoCheckout(){
        userProgressCtx.showCheckout();
    }
    return (
        <Modal className="cart" open={userProgressCtx.progress === 'cart'} onClose={userProgressCtx.progress === 'cart' ? handleCartClose : null}>
            <h2>Your Cart</h2>
            <ul>
                {cartCtx.items.map(item =>
                <CartItem key={item.id} 
                name={item.name} 
                quantity={item.quantity} 
                price={item.price} 
                onDecrease={()=>{cartCtx.removeItem(item.id)}}
                onIncrease={()=>{cartCtx.addItem(item)}} 
                />
                )}
            </ul>
            <p className="cart-total">{currencyFormatter.format(totalPrice)}</p>
            <p className="modal-actions">
                <Button textOnly onClick={handleCartClose}>Close</Button>
                {cartCtx.items.length>0 && <Button onClick={handleGotoCheckout}>Go to Checkout</Button>}
            </p>
        </Modal>
    );
}