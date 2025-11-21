import "./Pagescss/Kids.css";
import ProductList from "./ProductList";
import product from "./Product";

const Women = () => {
  return (
    <ProductList
      heading="Kids Collection"
      products={product.women}
      category="women"
    />
  );
};

export default Women;
