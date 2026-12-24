import BasketItem from "./BasketItem";

export default function BasketList(props) {
    const { order = [], handleBasketShow = Function.prototype } = props;

    const totalPrice = order.reduce(function (accum, item) {
        return accum + item.regularPrice * item.quantity;
    }, 0);
    return (
        <ul className="collection basket-list">
            <li className="collection-item active">Your Basket</li>
            {order.length ? (
                order.map((item) => <BasketItem key={item.offerId} {...item} />)
            ) : (
                <li className="collection-item">Basket is empty</li>
            )}
            <li className="collection-item active">Finally price of all goods: {totalPrice}$</li>
            <li className="collection-item">
                <button className="btn btn-small">Buy</button>
            </li>
            <i className="material-icons basket-close" onClick={handleBasketShow}>
                close
            </i>
        </ul>
    );
}
