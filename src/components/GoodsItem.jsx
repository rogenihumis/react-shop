import { CustomContext } from "./Shop";
import { useContext } from "react";

export default function GoodsItem(props) {
    const { addToBasket } = useContext(CustomContext);
    const {
        regularPrice,
        offerId,
        tracks: [{ title, albumArt, artist }]
    } = props;

    return (
        <div className="card" id={offerId}>
            <div className="card-image">
                <img src={albumArt} alt={artist} />
            </div>
            <div className="card-content">
                <span className="card-title">{artist}</span>
                <p>{title}</p>
            </div>
            <div className="card-action">
                <button className="btn" onClick={() => addToBasket({ offerId, title, artist, regularPrice })}>
                    Купить
                </button>
                <span className="right" style={{ fontSize: "1.8rem" }}>
                    {regularPrice}$
                </span>
            </div>
        </div>
    );
}
