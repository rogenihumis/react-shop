import { CustomContext } from "./Shop";
import { useContext } from "react";

export default function BasketItem(props) {
    const { removeFromBasket, incrementCount, decrementCount } = useContext(CustomContext);
    const { offerId, title, artist, regularPrice, quantity } = props;
    return (
        <li className="collection-item">
            <b>{artist}</b> {title} x{" "}
            <i className="material-icons basket-quantity" onClick={() => decrementCount(offerId)}>
                remove
            </i>{" "}
            {quantity}{" "}
            <i className="material-icons basket-quantity" onClick={() => incrementCount(offerId)}>
                add
            </i>{" "}
            = {regularPrice * quantity}$
            <span className="secondary-content">
                <i className="material-icons basket-delete" onClick={() => removeFromBasket(offerId)}>
                    delete
                </i>
            </span>
        </li>
    );
}
