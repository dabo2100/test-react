export default function ProductCard() {
  let productData = {
    name: "iPhone 13 Pro Max",
    price: 500,
    imgUrl:
      "https://m.media-amazon.com/images/I/61i8Vjb17SL._AC_SY300_SX300_QL70_ML2_.jpg",
  };

  return (
    <div className="card">
      <img src={productData.imgUrl} />
      <h1>{productData.name}</h1>
      <p>{productData.price} $</p>
      <button>Buy Now</button>
    </div>
  );
}
