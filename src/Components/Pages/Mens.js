import "./Pagescss/Kids.css";
import ProductList from "./ProductList";
import product from "./Product";

const Mens = () => {
  return (
    <ProductList
      heading="Kids Collection"
      products={product.men}
      category="men"
    />
  );
};

export default Mens;
