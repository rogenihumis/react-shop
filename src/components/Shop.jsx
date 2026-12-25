import { ShopContext } from "./context";
import { useContext } from "react";

import BasketList from "./BasketList";
import { useEffect } from "react";

import Preloader from "./Preloader";
import GoodsList from "./GoodsList";
import Cart from "./Cart";
import Alert from "./Alert";

export default function Shop() {
    const { universeFunction, goods, loading, isBasketShow, order, handleBasketShow, alertName } =
        useContext(ShopContext);

    useEffect(() => universeFunction({ type: "GET_GOODS" }), []);

    return (
        <main className="container content">
            <Cart quantity={order.length} />
            {loading ? <Preloader /> : <GoodsList goods={goods} />}

            {isBasketShow && <BasketList order={order} handleBasketShow={handleBasketShow} />}

            {alertName && <Alert />}
        </main>
    );
}
