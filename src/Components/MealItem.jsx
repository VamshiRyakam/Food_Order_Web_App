import { currencyFormatter } from "../util/formatting.js";
import CartContext from "../Store/CartContext.jsx";
import { useContext } from "react";
import Button from "./UI/Button.jsx";
export default function MealItem({ meal }){
    const cartCtx = useContext(CartContext);
    function handleAddItem(){
        cartCtx.addItem(meal);
    }
    return (
        <li className="meal-item">
            <article>
                <img src={`http://localhost:3000/${meal.image}`} alt={meal.name} />
                <div>
                    <h3>{meal.name}</h3>
                    <p className="meal-item-price">{currencyFormatter.format(meal.price)}</p>
                    <p className="meal-item-description">{meal.description}</p>
                </div>
                <div className="meal-item-actions">
                    <Button onClick={handleAddItem}>Add to cart</Button>
                </div>

            </article>
        </li>
    );
}