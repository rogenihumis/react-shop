import { createContext } from "react";
import BasketList from "./BasketList";
import { useState, useEffect } from "react";

import { API_URL } from "../config";
import Preloader from "./Preloader";
import GoodsList from "./GoodsList";
import Cart from "./Cart";
import Alert from "./Alert";
export const CustomContext = createContext();

export default function Shop() {
    const [goods, setGoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const [order, setOrder] = useState([]);
    const [isBasketShow, setBasketShow] = useState(false);
    const [alertName, setAlertName] = useState("");

    const addToBasket = (item) => {
        const itemIndex = order.findIndex((orderItem) => orderItem.offerId === item.offerId);

        if (itemIndex < 0) {
            const newItem = { ...item, quantity: 1 };
            setOrder((prev) => [...prev, newItem]);
        } else {
            const modifedOrderItem = order[itemIndex];
            modifedOrderItem.quantity += 1;
            const newOrder = order.map((elem, index) => {
                if (index === itemIndex) {
                    return modifedOrderItem; //{...elem, quantity: elem.quantity + 1}
                } else {
                    return elem;
                }
            });
            setOrder(newOrder);
        }
        setAlertName(item.title);
    };

    const removeFromBasket = (id) => {
        const newOrder = order.filter((elem) => elem.offerId !== id);
        setOrder(newOrder);
    };

    const decrementCount = (id) => {
        let newQuantity = 0;
        const newOrder = order.map((elem) => {
            if (elem.offerId == id && elem.quantity > 0) {
                newQuantity = elem.quantity -= 1;

                return { ...elem, quantity: newQuantity };
            } else {
                return elem;
            }
        });
        if (newQuantity === 0) {
            removeFromBasket(id);
        } else {
            setOrder(newOrder);
        }
    };

    const incrementCount = (id) => {
        const newOrder = order.map((elem) => {
            if (elem.offerId == id) {
                return { ...elem, quantity: elem.quantity + 1 };
            } else {
                return elem;
            }
        });
        setOrder(newOrder);
    };
    const alertClose = () => {
        setAlertName("");
    };

    useEffect(function getGoods() {
        fetch(API_URL)
            .then((response) => response.json())
            .then((data) => {
                let newdata = data.data.entries;
                setGoods(newdata.filter((item) => item.tracks));
                setLoading(false);
            });
    }, []);

    const handleBasketShow = () => {
        setBasketShow((prev) => !prev);
    };
    const value = {
        order,
        addToBasket,
        handleBasketShow,
        removeFromBasket,
        incrementCount,
        decrementCount,
        alertClose,
        alertName
    };

    return (
        <CustomContext.Provider value={value}>
            <main className="container content">
                <Cart quantity={order.length} />
                {loading ? <Preloader /> : <GoodsList goods={goods} />}

                {isBasketShow && <BasketList order={order} handleBasketShow={handleBasketShow} />}

                {alertName && <Alert />}
            </main>
        </CustomContext.Provider>
    );
}
