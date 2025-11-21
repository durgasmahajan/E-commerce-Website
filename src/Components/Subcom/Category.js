import React from "react";
import "./Subcomcss/Category.css";
import Categoryimage from "./Categoryimage";

const Category = () => {
  return (
    <>
      <p className="products-title">NEW COLLECTIONS</p>
      <div className="products-wrapper">
        <div className="main-container">
          {Categoryimage.map((group, groupIndex) => (
            <div key={groupIndex} className="sub-container">
              {group.map(({ image, title, price }, itemIndex) => (
                <div key={itemIndex} className="image-box">
                  <img src={image} alt={title} loading="lazy" />
                  <div className="product-info">
                    <p className="product-title">{title}</p>
                    <p className="product-price">{price}</p>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Category;
