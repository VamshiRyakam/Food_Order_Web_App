import { useContext } from 'react';
import logo from '../assets/logo.jpg'
import Button from './UI/Button';
import CartContext from '../Store/CartContext';
import UserProgressContext from '../Store/UserProgressContext';

export default function Header(){
    const userProgressCtx = useContext(UserProgressContext);
    const cartCtx = useContext(CartContext);
    const totalItems = cartCtx.items.reduce((total , item) => {
        return total = total + item.quantity;
    }, 0);
    function handleCartClick(){
        userProgressCtx.showCart();
    }
    return (
        <header id="main-header" >
            <div id="title">
                <img src={logo} alt="A restaurant" />
                <h1>REACTFOOD</h1>
            </div>
            <nav>
                <Button textOnly onClick={handleCartClick}>Cart ({totalItems})</Button>
            </nav>
        </header>
    );
}