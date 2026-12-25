import { createContext, useReducer } from "react";
import { reducer } from "./reducer";
export const ShopContext = createContext();

const initialState = {
    goods: [],
    loading: true,
    order: [],
    isBasketShow: false,
    alertName: ""
};

export const ContextProvider = ({ children }) => {
    const [state, dispatch] = useReducer(reducer, initialState);
    const value = { ...state, universeFunction: dispatch };

    return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};
