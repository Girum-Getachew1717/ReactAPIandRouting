import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Iphone.css";

function Iphone() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/iphones")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products || []);
      })
      .catch((err) => console.error("Error fetching iPhones:", err));
  }, []);

  return (
    <section className="iphone-page">
      <div className="container">
        <div className="iphone-page-header text-center">
          <h1>iPhone</h1>
          <p>The best iPhones for every budget.</p>
        </div>

        <div className="row justify-content-center">
          {products.map((product) => (
            <div
              key={product.product_id}
              className="col-12 col-md-6 col-lg-4 iphone-card-wrap"
            >
              <div className="iphone-card text-center">
                <h2 className="iphone-name">{product.product_name}</h2>
                <p className="iphone-brief">
                  {product.product_brief_description}
                </p>
                <p className="iphone-price">{product.Starting_price}</p>
                <div className="iphone-links">
                  <Link
                    className="learn-more"
                    to={`/iphone/${product.product_url}`}
                  >
                    Learn more
                  </Link>
                </div>
                <div className="iphone-img-wrap">
                  <img
                    src={product.product_img}
                    alt={product.product_name}
                    className="iphone-img"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <p className="text-center mt-5">
            Loading products… Make sure the API is running on port 3001.
          </p>
        )}
      </div>
    </section>
  );
}

export default Iphone;
