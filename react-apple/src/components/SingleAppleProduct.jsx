import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./SingleAppleProduct.css";

function SingleAppleProduct() {
  const { productID } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3001/iphones/${productID}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data.product || null);
      })
      .catch((err) => console.error("Error fetching product:", err));
  }, [productID]);

  if (!product) {
    return (
      <section className="single-product-page">
        <div className="container text-center">
          <p>Loading product…</p>
          <Link to="/iphone">← Back to iPhone</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="single-product-page">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-12 col-md-6 text-center text-md-left single-product-info">
            <h1>{product.product_name}</h1>
            <p className="brief">{product.product_brief_description}</p>
            <p className="price">{product.Starting_price}</p>
            <p className="range">{product.Price_range}</p>
            <p className="description">{product.product_description}</p>
            <Link className="back-link" to="/iphone">
              ← Back to all iPhones
            </Link>
          </div>
          <div className="col-12 col-md-6 text-center">
            <img
              src={product.product_img}
              alt={product.product_name}
              className="single-product-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default SingleAppleProduct;
