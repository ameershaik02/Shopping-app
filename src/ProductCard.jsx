const ProductCard = ({name, price, image, stockAvailable, addToCart}) => {

    const product = {
        name,
        price,
        image,
        stockAvailable
    };

    return (
        <>
        <div>
            <img src={image} alt="product-Image"></img>
            <div>
                <h2>ProductName: {name}</h2>
                <h3>Price: {price}</h3>
                <h5>StockAvailable: {stockAvailable}</h5>
                <button className="addCart" onClick={() => addToCart(product)}>addToCart</button>
            </div>
        </div>
        </>
    )
}
export default ProductCard;