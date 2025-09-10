import { createContext, useReducer } from "react";

export const CartContext = createContext({
    items: [],
    addItem: (item) => {},
    removeItem: (id) => {},
    clearCart: () => {}
});

function cartReducer(state, action) {
    if (action.type === 'ADD_ITEM') {
        const exsistingCartItemIndex = state.items.findIndex(
            (item) => item.id === action.item.id
        );
        const updatedItems = [...state.items];
        if (exsistingCartItemIndex > -1) {
            const existingItem = state.items[exsistingCartItemIndex];
            const updatedItem = {
                ...existingItem,
                quantity: existingItem.quantity + 1,
            };
            updatedItems[exsistingCartItemIndex] = updatedItem;
        } else {
            updatedItems.push({ ...action.item, quantity: 1 });
        }
        return { ...state, items: updatedItems };
    }

    if (action.type === 'REMOVE_ITEM') {
        const exsistingCartItemIndex = state.items.findIndex(
            (item) => item.id === action.id
        );
        const exixstingItem = state.items[exsistingCartItemIndex];
        const updatedItems = [...state.items];

        if (exixstingItem.quantity === 1) {
            updatedItems.splice(exsistingCartItemIndex, 1);
        } else {
            const updatedItem = {
                ...exixstingItem,
                quantity: exixstingItem.quantity - 1,
            };
            updatedItems[exsistingCartItemIndex] = updatedItem;
        }
        return { ...state, items: updatedItems };
    }

    if(action.type === 'CLEAR_CART'){
        return {...state, items:[]};
    }


    return state;
}

export function CartContextProvider({ children }) {
    const [cart, dispatchCartAction] = useReducer(cartReducer, { items: [] });

    function addItem(item) {
        dispatchCartAction({ type: 'ADD_ITEM', item });
    }
    function removeItem(id) {
        dispatchCartAction({ type: 'REMOVE_ITEM', id });
    }
    function clearCart(){
        dispatchCartAction({ type: 'CLEAR_CART' })
    }

    const cartContext = {
        items: cart.items,
        addItem,
        removeItem,
        clearCart
    };


    return (
        <CartContext.Provider value={cartContext}>
            {children}
        </CartContext.Provider>
    );
}
export default CartContext;