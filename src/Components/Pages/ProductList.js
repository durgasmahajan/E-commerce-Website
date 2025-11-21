import React from "react";
import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";
import "./Pagescss/Kids.css";

const ProductList = ({ heading, products, category }) => {
  return (
    <div>
      <h1 className="heading">{heading}</h1>
      <div className="kids-container">
        {products.map(({ image, title, price }, idx) => (
          <Link
            to={`/product/${category}/${idx}`}
            key={idx}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <Card className="kids-card">
              <div className="image-wrapper">
                <Card.Img variant="top" src={image} />
              </div>
              <Card.Body>
                <Card.Title>{title}</Card.Title>
                <Card.Text>{price}</Card.Text>
              </Card.Body>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
