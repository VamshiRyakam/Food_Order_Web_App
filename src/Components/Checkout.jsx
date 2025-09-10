import { useContext } from "react";
import { currencyFormatter } from "../util/formatting.js";
import Modal from "./UI/Modal";
import CartContext from "../Store/CartContext";
import Input from "./UI/Input";
import Button from "./UI/Button";
import UserProgressContext from "../Store/UserProgressContext";
import useHttp from "../hooks/useHttp.js";
import Error from "./Error.jsx";

const requestConfig = {
    method : 'POST',
    headers : {
        'Content-Type' : 'application/json'
    }
};


export default function Checkout({ }){
    const cartCtx = useContext(CartContext);
    const userProgressCtx = useContext(UserProgressContext);

    const { data, isLoading, error, sendRequest, clearData } = useHttp('http://localhost:3000/orders', requestConfig);

    const cartTotal = cartCtx.items.reduce((totalPrice,item)=>
        totalPrice + item.quantity * item.price,0);
    function handleClose(){
        userProgressCtx.hideCheckout();
    }
    function handleSubmit(event){
        event.preventDefault();

        const fd = new FormData(event.target);
        const customerData = Object.fromEntries(fd.entries());

        sendRequest(JSON.stringify({
                    order : {
                        items : cartCtx.items ,
                        customer : customerData
                    }
                })
            );
    }
    function handleFinish(){
        userProgressCtx.hideCheckout();
        cartCtx.clearCart();
        clearData();
    }
    
    let actions = (
        <>
            <Button type='button' textOnly onClick={handleClose}>
            Close
            </Button>
            <Button  >Submit Order</Button>
        </>
    );
    if(isLoading){
        actions = <span>Sending Order Data...</span>
    }
    if(data && !error){
        return <Modal open={userProgressCtx.progress === 'checkout'} onClose={handleClose} >
            <h2>Succes</h2>
            <p>Your Order is submitted Succesfully.</p>
            <p className="modal-actions">
                <Button onClick={handleFinish} >Okay</Button>
            </p>

        </Modal>
    }

    return(
        
        <Modal open={userProgressCtx.progress === 'checkout'} onClose={handleClose}>
            <form onSubmit={handleSubmit}>
                <h2>Checkout</h2>
                <p>Total Amount : {currencyFormatter.format(cartTotal)} </p>
                <Input label="Full Name" id="name" type="text" /> 
                <Input label="E-mail Address" id='email' type='email' />
                <Input label="Street" id="street" type="text" /> 
                <div className="control-row">
                    <Input label="Postal Code" id="postal-code" type="text" /> 
                    <Input label="City" id="city" type="text" /> 
                </div>
                {error && <Error title="Failed to submit Order data" message={error} />}
                <p className="modal-actions">
                    {actions}
                </p>

            </form>
        </Modal>
    );
}