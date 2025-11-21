import { useParams } from "react-router-dom";
import product from "./Product";
import { useState } from "react";
import "./Pagescss/ProductDetails.css";

const ProductDetails = () => {
  const { category, index } = useParams();
  // const navigate = useNavigate();

  const productList = product[category];
  const selected = productList?.[parseInt(index)];

  const [selectedSize, setSelectedSize] = useState(null);
  const [mainImage, setMainImage] = useState(selected?.image);
  const [showPopup, setShowPopup] = useState(false); //  for item added
  const [showLoginAlert, setShowLoginAlert] = useState(false); //  for login alert

  if (!selected) return <h2>Product Not Found</h2>;

  const handleBuyNow = () => {
    if (!selectedSize) {
      alert("Please select a size.");
      return;
    }

    // login check )
    const user = localStorage.getItem("user");

    if (!user) {
      setShowLoginAlert(true);
      setTimeout(() => setShowLoginAlert(false), 2500);
      return;
    }

    const item = {
      ...selected,
      selectedSize,
      category,
      index: parseInt(index),
      quantity: 1,
    };

    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItemIndex = existingCart.findIndex(
      (cartItem) =>
        cartItem.index === item.index &&
        cartItem.category === item.category &&
        cartItem.selectedSize === item.selectedSize
    );

    if (existingItemIndex !== -1) {
      existingCart[existingItemIndex].quantity += 1;
    } else {
      existingCart.push(item);
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));

    //  Dispatch event so Topnav updates immediately
    window.dispatchEvent(new Event("cartUpdated"));

    //  Show success popup
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };

  return (
    <div className="product-details-wrapper">
      {/*  Popup for cart addition */}
      {showPopup && (
        <div className="popup-alert success">🛒 Item added to cart!</div>
      )}

      {/* Popup for login required */}
      {showLoginAlert && (
        <div className="popup-alert warning">⚠️ Please log in to continue</div>
      )}

      <div className="image-section">
        <img src={mainImage} alt={selected.title} className="product-image" />
        <div className="thumbnail-container">
          {selected.thumbnails?.map((thumb, i) => (
            <img
              key={i}
              src={thumb}
              alt={`thumbnail-${i}`}
              className="thumbnail"
              onClick={() => setMainImage(thumb)}
            />
          ))}
        </div>
      </div>

      <div className="details-section">
        <h2 className="product-titlee">{selected.title}</h2>
        <p className="product-pricee">{selected.price}</p>
        <div className="product-description">
          <h4>Product Description</h4>
          <p>
            This is a high-quality product selected from our {category}{" "}
            collection. Stylish, comfortable, and affordable.
          </p>
        </div>
        <div className="offer-section">
          <span className="offer-text">{selected.offer}</span>
        </div>

        <div className="size-selector">
          <h4>Select Size:</h4>
          <div className="size-options">
            {selected.sizes?.map((size, i) => (
              <button
                key={i}
                className={`size-btn ${
                  selectedSize === size ? "selected" : ""
                }`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="product-buttons">
          <button className="buy-now" onClick={handleBuyNow}>
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

//..................Full explain code.........................//
// import { useParams, useNavigate } from "react-router-dom";
// useParams: React Router hook to access URL parameters like category and index.

// useNavigate: React Router hook used for programmatic navigation, though it's imported here but not used.

// js
// Copy code
// import product from "./Product";
// Imports a product object or array (likely a JSON-like structure) containing product data, grouped by category.

// js
// Copy code
// import { useState } from "react";
// Imports React’s useState hook to manage component-level state.

// js
// Copy code
// import "./Pagescss/ProductDetails.css";
// Imports CSS styles for this component. Likely defines styles for layout, buttons, alerts, etc.

// 🔹 FUNCTION COMPONENT START
// js
// Copy code
// const ProductDetails = () => {
// Defines the main functional component named ProductDetails.

// 🔹 GETTING URL PARAMETERS
// js
// Copy code
//   const { category, index } = useParams();
// Destructures category and index from the URL.

// Example: /products/shoes/2 → category = "shoes", index = "2"

// js
// Copy code
//   const navigate = useNavigate();
// Hook to navigate programmatically. Not used in this code, but may be left for future use.

// 🔹 SELECTING PRODUCT BASED ON PARAMS
// js
// Copy code
//   const productList = product[category];
//   const selected = productList?.[parseInt(index)];
// productList: Gets the array of products from the selected category.

// selected: Picks the specific product by converting index (from URL) to a number.

// ?. prevents errors if productList is undefined.

// 🔹 LOCAL STATE VARIABLES
// js
// Copy code
//   const [selectedSize, setSelectedSize] = useState(null);
// Tracks the selected size (e.g., M, L, XL). Initially null.

// js
// Copy code
//   const [mainImage, setMainImage] = useState(selected?.image);
// Tracks which image is displayed as the main product image. Defaults to product's main image.

// js
// Copy code
//   const [showPopup, setShowPopup] = useState(false);
// Controls visibility of the "Item added to cart" success message.

// js
// Copy code
//   const [showLoginAlert, setShowLoginAlert] = useState(false);
// Controls visibility of the login alert if the user tries to buy without logging in.

// 🔹 CHECK IF PRODUCT EXISTS
// js
// Copy code
//   if (!selected) return <h2>Product Not Found</h2>;
// Defensive check: if selected is undefined (invalid category/index), show error message.

// 🔹 BUY NOW HANDLER FUNCTION
// js
// Copy code
//   const handleBuyNow = () => {
// Triggered when the user clicks Buy Now.

// js
// Copy code
//     if (!selectedSize) {
//       alert("Please select a size.");
//       return;
//     }
// Requires the user to select a size. Otherwise, shows an alert and exits.

// js
// Copy code
//     const user = localStorage.getItem("user");
// Checks if a user is logged in (stored in localStorage).

// js
// Copy code
//     if (!user) {
//       setShowLoginAlert(true);
//       setTimeout(() => setShowLoginAlert(false), 2500);
//       return;
//     }
// If not logged in, show the login warning popup for 2.5 seconds.

// 🔹 CREATE ITEM OBJECT TO STORE IN CART
// js
// Copy code
//     const item = {
//       ...selected,
//       selectedSize,
//       category,
//       index: parseInt(index),
//       quantity: 1,
//     };
// Constructs the item to add to the cart. Includes:

// product info

// selected size

// category

// product index

// initial quantity = 1

// 🔹 ADD TO CART IN LOCAL STORAGE
// js
// Copy code
//     const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
// Loads existing cart from localStorage. If none exists, use an empty array.

// js
// Copy code
//     const existingItemIndex = existingCart.findIndex(
//       (cartItem) =>
//         cartItem.index === item.index &&
//         cartItem.category === item.category &&
//         cartItem.selectedSize === item.selectedSize
//     );
// Checks if item with same index, category, and size already exists in the cart.

// js
// Copy code
//     if (existingItemIndex !== -1) {
//       existingCart[existingItemIndex].quantity += 1;
//     } else {
//       existingCart.push(item);
//     }
// If it exists, increase quantity by 1.

// Else, add new item to the cart.

// js
// Copy code
//     localStorage.setItem("cart", JSON.stringify(existingCart));
// Save the updated cart back to localStorage.

// js
// Copy code
//     window.dispatchEvent(new Event("cartUpdated"));
// Dispatches a custom browser event. Likely used in Topnav or another component to update the cart UI immediately.

// js
// Copy code
//     setShowPopup(true);
//     setTimeout(() => setShowPopup(false), 2000);
// Shows success popup ("item added") for 2 seconds.

// 🔹 RENDERED JSX STRUCTURE
// jsx
// Copy code
//     <div className="product-details-wrapper">
// Main wrapper for the whole component.

// ✅ POPUPS
// jsx
// Copy code
//       {showPopup && (
//         <div className="popup-alert success">🛒 Item added to cart!</div>
//       )}
// Shows "item added" popup if showPopup is true.

// jsx
// Copy code
//       {showLoginAlert && (
//         <div className="popup-alert warning">⚠️ Please log in to continue</div>
//       )}
// Shows "please log in" warning if showLoginAlert is true.

// 🖼️ IMAGE SECTION
// jsx
// Copy code
//       <div className="image-section">
//         <img src={mainImage} alt={selected.title} className="product-image" />
// Main product image (changes when thumbnail is clicked).

// jsx
// Copy code
//         <div className="thumbnail-container">
//           {selected.thumbnails?.map((thumb, i) => (
//             <img
//               key={i}
//               src={thumb}
//               alt={`thumbnail-${i}`}
//               className="thumbnail"
//               onClick={() => setMainImage(thumb)}
//             />
//           ))}
//         </div>
// Shows list of thumbnails.

// Clicking a thumbnail sets it as the mainImage.

// ℹ️ DETAILS SECTION
// jsx
// Copy code
//       <div className="details-section">
//         <h2 className="product-titlee">{selected.title}</h2>
//         <p className="product-pricee">{selected.price}</p>
// Displays product title and price.

// jsx
// Copy code
//         <div className="product-description">
//           <h4>Product Description</h4>
//           <p>
//             This is a high-quality product selected from our {category}{" "}
//             collection. Stylish, comfortable, and affordable.
//           </p>
//         </div>
// Shows a generic description. You could replace this with dynamic content.

// jsx
// Copy code
//         <div className="offer-section">
//           <span className="offer-text">{selected.offer}</span>
//         </div>
// Shows any special offer for the product (e.g., "20% Off").

// 📏 SIZE SELECTOR
// jsx
// Copy code
//         <div className="size-selector">
//           <h4>Select Size:</h4>
//           <div className="size-options">
//             {selected.sizes?.map((size, i) => (
//               <button
//                 key={i}
//                 className={`size-btn ${
//                   selectedSize === size ? "selected" : ""
//                 }`}
//                 onClick={() => setSelectedSize(size)}
//               >
//                 {size}
//               </button>
//             ))}
//           </div>
//         </div>
// Shows available sizes (e.g., S, M, L).

// Highlights selected size.

// Clicking a size updates the selectedSize state.

// 🛒 BUY BUTTON
// jsx
// Copy code
//         <div className="product-buttons">
//           <button className="buy-now" onClick={handleBuyNow}>
//             Buy Now
//           </button>
//         </div>
// The Buy Now button triggers handleBuyNow function on click.

// 🔚 COMPONENT END
// js
// Copy code
//     </div>
//   );
// };

// export default ProductDetails;
// Closes the main container and exports the component for use elsewhere in your app.

// ✅ SUMMARY
// Feature	What It Does
// useParams	Reads category and index from the URL
// State hooks	Tracks selected size, image, and alerts
// handleBuyNow()	Adds product to cart, handles login check, updates localStorage
// JSX Layout	Renders product image, details, size options, and buttons

// import { useParams, useNavigate } from "react-router-dom";
// import product from "./Product";
// import { useState } from "react";
// import "./Pagescss/ProductDetails.css";

// const ProductDetails = () => {
//   const { category, index } = useParams();
//   const navigate = useNavigate();

//   const productList = product[category];
//   const selected = productList?.[parseInt(index)];

//   const [selectedSize, setSelectedSize] = useState(null);
//   const [mainImage, setMainImage] = useState(selected?.image);
//   const [showPopup, setShowPopup] = useState(false); // 👈 popup state

//   if (!selected) return <h2>Product Not Found</h2>;

//   const handleBuyNow = () => {
//     if (!selectedSize) {
//       alert("Please select a size.");
//       return;
//     }

//     const item = {
//       ...selected,
//       selectedSize,
//       category,
//       index: parseInt(index),
//       quantity: 1,
//     };

//     const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

//     const existingItemIndex = existingCart.findIndex(
//       (cartItem) =>
//         cartItem.index === item.index &&
//         cartItem.category === item.category &&
//         cartItem.selectedSize === item.selectedSize
//     );

//     if (existingItemIndex !== -1) {
//       existingCart[existingItemIndex].quantity += 1;
//     } else {
//       existingCart.push(item);
//     }
//     localStorage.setItem("cart", JSON.stringify(existingCart));
//     // 👇 Dispatch event so Topnav updates immediately
//     window.dispatchEvent(new Event("cartUpdated"));
//     // ✅ Show popup and hide after 2 seconds
//     setShowPopup(true);
//     setTimeout(() => setShowPopup(false), 2000);
//     // Optional: navigate after delay if needed
//     // navigate("/cart");
//   };
//   return (
//     <div className="product-details-wrapper">
//       {/* ✅ Popup */}
//       {showPopup && <div className="popup-alert">🛒 Item added to cart!</div>}

//       <div className="image-section">
//         <img src={mainImage} alt={selected.title} className="product-image" />
//         <div className="thumbnail-container">
//           {selected.thumbnails?.map((thumb, i) => (
//             <img
//               key={i}
//               src={thumb}
//               alt={`thumbnail-${i}`}
//               className="thumbnail"
//               onClick={() => setMainImage(thumb)}
//             />
//           ))}
//         </div>
//       </div>

//       <div className="details-section">
//         <h2 className="product-titlee">{selected.title}</h2>
//         <p className="product-pricee">{selected.price}</p>
//         <div className="product-description">
//           <h4>Product Description</h4>
//           <p>
//             This is a high-quality product selected from our {category}{" "}
//             collection. Stylish, comfortable, and affordable.
//           </p>
//         </div>
//         <div className="offer-section">
//           <span className="offer-text">{selected.offer}</span>
//         </div>

//         <div className="size-selector">
//           <h4>Select Size:</h4>
//           <div className="size-options">
//             {selected.sizes?.map((size, i) => (
//               <button
//                 key={i}
//                 className={`size-btn ${
//                   selectedSize === size ? "selected" : ""
//                 }`}
//                 onClick={() => setSelectedSize(size)}
//               >
//                 {size}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="product-buttons">
//           <button className="buy-now" onClick={handleBuyNow}>
//             Buy Now
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductDetails;
