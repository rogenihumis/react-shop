import { ShopContext } from "./context";
import { useContext } from "react";

export default function Cart(props) {
    const { handleBasketShow } = useContext(ShopContext);
    const { quantity = 0 } = props;
    //console.log(quantity)

    return (
        <div className="cart blue darken-2 white-text" onClick={handleBasketShow}>
            <i className="material-icons">shopping_basket</i>
            {quantity ? <span className="cart-quantity">{quantity}</span> : null}
        </div>
    );
}
