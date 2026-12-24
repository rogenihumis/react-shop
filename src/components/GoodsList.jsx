import GoodsItem from "./GoodsItem";

export default function GoodsList(props) {
    
    
    const { goods = [] } = props;

    return goods.lenght ? (
        <h3>Nothing here</h3>
    ) : (
        <div className="goods">
            {goods.map((item) => (
                <GoodsItem key={item.offerId} {...item} />
            ))}
        </div>
    );
}
