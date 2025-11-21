import "./Pagescss/Kids.css";

import ProductList from "./ProductList";
import product from "./Product";

const Kids = () => {
  return (
    <ProductList
      heading="Kids Collection"
      products={product.kids}
      category="kids"
    />
  );
};

export default Kids;
