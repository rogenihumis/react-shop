import { API_URL } from "../config";
export function reducer(state, { type, payload }) {
    switch (type) {
        case "CLOSE_ALERT":
            return { ...state, alertName: "" };
        case "REMOVE_FROM_BASKET":
            return { ...state, order: state.order.filter((elem) => elem.offerId !== payload.offerId) };
        case "ADD_TO_BASKET": {
            const itemIndex = state.order.findIndex((orderItem) => orderItem.offerId === payload.offerId);
            const newAlertName = payload.title;
            if (itemIndex < 0) {
                const newItem = { ...payload, quantity: 1 };

                return { ...state, order: [...state.order, newItem], alertName: newAlertName };
            } else {
                const modifedOrderItem = state.order[itemIndex];
                modifedOrderItem.quantity += 1;
                const newOrder = state.order.map((elem, index) => {
                    if (index === itemIndex) {
                        return modifedOrderItem; //{...elem, quantity: elem.quantity + 1}
                    } else {
                        return elem;
                    }
                });

                return { ...state, order: newOrder, alertName: newAlertName };
            }
        }
        case "DECREMENT_COUNT": {
            let newQuantity = 0;
            const newOrder = state.order.map((elem) => {
                if (elem.offerId == payload.offerId && elem.quantity > 0) {
                    newQuantity = elem.quantity - 1;
                    return { ...elem, quantity: newQuantity };
                } else {
                    return elem;
                }
            });
            if (newQuantity === 0) {
                return { ...state, order: state.order.filter((elem) => elem.offerId !== payload.offerId) };
            } else {
                return { ...state, order: newOrder };
            }
        }
        case "INCREMENT_COUNT": {
            const newOrder = state.order.map((elem) => {
                if (elem.offerId == payload.offerId) {
                    return { ...elem, quantity: elem.quantity + 1 };
                } else {
                    return elem;
                }
            });
            return { ...state, order: newOrder };
        }
        case "HANDLE_BASKET_SHOW": {
            return { ...state, isBasketShow: !state.isBasketShow };
        }

        case "GET_GOODS": {
            fetch(API_URL)
                .then((response) => response.json())
                .then((data) => {
                    let newData = data.data.entries;
                    return { ...state, loading: false, goods: newData.filter((item) => item.tracks) };
                });
        }

        default:
            return state;
    }
}
