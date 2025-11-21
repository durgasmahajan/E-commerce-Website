import React, { useEffect, useState } from "react";
import "./Subcomcss/Cart.css";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);
  }, []);

  const parsePrice = (price) => {
    const num = parseFloat(price.replace(/[^0-9.]/g, ""));
    return isNaN(num) ? 0 : num;
  };

  const getItemTotal = (price, qty) => parsePrice(price) * qty;

  const updateCartInStorage = (updatedCart) => {
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCartItems(updatedCart);
  };

  const handleQuantityChange = (index, delta) => {
    const updatedCart = [...cartItems];
    updatedCart[index].quantity += delta;

    if (updatedCart[index].quantity < 1) {
      updatedCart[index].quantity = 1;
    }

    updateCartInStorage(updatedCart);
  };

  const handleRemove = (index) => {
    const updatedCart = [...cartItems];
    updatedCart.splice(index, 1);
    updateCartInStorage(updatedCart);
  };

  const cartTotal = cartItems.reduce(
    (sum, item) => sum + getItemTotal(item.price, item.quantity),
    0
  );

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p className="empty-cart">No items in cart.</p>
      ) : (
        <>
          <div className="cart-header">
            <div className="col image-col">Product</div>
            <div className="col title-col"></div>
            <div className="col size-col">Size</div>
            <div className="col price-col">Price</div>
            <div className="col quantity-col">Quantity</div>
            <div className="col total-col">Total</div>
            <div className="col remove-col"></div>
          </div>

          {cartItems.map((item, i) => (
            <div className="cart-item" key={i}>
              <div className="col image-col">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="col title-col">
                <h3>{item.title}</h3>
              </div>
              <div className="col size-col">{item.selectedSize}</div>
              <div className="col price-col">{item.price}</div>
              <div className="col quantity-col">
                <button onClick={() => handleQuantityChange(i, -1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => handleQuantityChange(i, 1)}>+</button>
              </div>
              <div className="col total-col">
                ₹{getItemTotal(item.price, item.quantity).toFixed(2)}
              </div>
              <div className="col remove-col">
                <button onClick={() => handleRemove(i)} className="remove-btn">
                  Remove
                </button>
              </div>
            </div>
          ))}

          <hr />
          <h3 className="cart-total">Cart Total: ₹{cartTotal.toFixed(2)}</h3>

          {/*  Proceed to Checkout Button */}
          <button
            className="checkout-btn"
            onClick={() => (window.location.href = "/checkout")}
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;

//......................Full Expalination......................................//

// Sure! Let's go line by line and clearly explain every part of your Cart component — what it does and why it's there.

// 🔹 Imports
// import React, { useEffect, useState } from "react";

// React: Base library for creating components.

// useState: Used to manage cart items in state.

// useEffect: Used to fetch cart data from localStorage when the component mounts.

// import "./Subcomcss/Cart.css";

// Imports the custom CSS file to style the cart page.

// 🔹 Cart Component Start
// const Cart = () => {

// Defines a functional React component named Cart.

// 🔹 State: cartItems
//   const [cartItems, setCartItems] = useState([]);

// Holds the list of products added to the cart.

// Initially an empty array.

// 🔹 Load Cart Items on Mount
//   useEffect(() => {
//     const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
//     setCartItems(savedCart);
//   }, []);

// When the component loads:

// Tries to get cart data from localStorage.

// If not found, defaults to an empty array ([]).

// Updates the state (cartItems).

// 🔹 Helper: Price String to Number
//   const parsePrice = (price) => {
//     const num = parseFloat(price.replace(/[^0-9.]/g, ""));
//     return isNaN(num) ? 0 : num;
//   };

// Takes a price string (like "₹999") and removes all characters except digits and decimal.

// Converts it to a number (parseFloat).

// If conversion fails (NaN), returns 0.

// 🔹 Helper: Get Total Price for 1 Item
//   const getItemTotal = (price, qty) => parsePrice(price) * qty;

// Calculates total price for a product:

// Parses the price string.

// Multiplies by quantity (qty).

// 🔹 Helper: Update Cart in localStorage
//   const updateCartInStorage = (updatedCart) => {
//     localStorage.setItem("cart", JSON.stringify(updatedCart));
//     setCartItems(updatedCart);
//   };

// Saves the updated cart to localStorage.

// Also updates the component state (cartItems) to re-render the UI.

// 🔹 Handle Quantity + / -
//   const handleQuantityChange = (index, delta) => {
//     const updatedCart = [...cartItems];
//     updatedCart[index].quantity += delta;

//     if (updatedCart[index].quantity < 1) {
//       updatedCart[index].quantity = 1;
//     }

//     updateCartInStorage(updatedCart);
//   };

// Increases or decreases quantity when user clicks "+" or "-".

// Prevents quantity from going below 1.

// Calls updateCartInStorage() to save changes.

// 🔹 Handle Remove Item
//   const handleRemove = (index) => {
//     const updatedCart = [...cartItems];
//     updatedCart.splice(index, 1);
//     updateCartInStorage(updatedCart);
//   };

// Removes the item at the given index from cartItems.

// Uses .splice() to remove the item.

// Saves the updated cart.

// 🔹 Calculate Cart Total
//   const cartTotal = cartItems.reduce(
//     (sum, item) => sum + getItemTotal(item.price, item.quantity),
//     0
//   );

// Loops through all cart items.

// Uses reduce() to sum the total cost of all items.

// 🔹 Render the Component
//   return (
//     <div className="cart-container">
//       <h2>Your Cart</h2>

// Main wrapper div for the cart page.

// Heading: "Your Cart".

// 🟡 Empty Cart Message
//       {cartItems.length === 0 ? (
//         <p className="empty-cart">No items in cart.</p>

// If cart is empty, shows message: “No items in cart.”

// 🟢 Cart Items Table
//       ) : (
//         <>

// If cart has items, render the full cart list.

// 🔸 Table Header
//           <div className="cart-header">
//             <div className="col image-col">Product</div>
//             <div className="col title-col"></div>
//             <div className="col size-col">Size</div>
//             <div className="col price-col">Price</div>
//             <div className="col quantity-col">Quantity</div>
//             <div className="col total-col">Total</div>
//             <div className="col remove-col"></div>
//           </div>

// Renders the column headers for the cart layout.

// Custom class names are used to control width and alignment via CSS.

// 🔸 Cart Item Rows
//           {cartItems.map((item, i) => (
//             <div className="cart-item" key={i}>

// Loops through all cart items.

// key={i} is required by React to track each item.

// 🔹 Image
//               <div className="col image-col">
//                 <img src={item.image} alt={item.title} />
//               </div>

// Shows the product image.

// 🔹 Title
//               <div className="col title-col">
//                 <h3>{item.title}</h3>
//               </div>

// Shows the product name.

// 🔹 Size
//               <div className="col size-col">{item.selectedSize}</div>

// Shows the selected size of the product.

// 🔹 Price
//               <div className="col price-col">{item.price}</div>

// Shows the individual price.

// 🔹 Quantity Controls
//               <div className="col quantity-col">
//                 <button onClick={() => handleQuantityChange(i, -1)}>-</button>
//                 <span>{item.quantity}</span>
//                 <button onClick={() => handleQuantityChange(i, 1)}>+</button>
//               </div>

// - and + buttons to decrease or increase quantity.

// Uses handleQuantityChange() function.

// 🔹 Total Price for This Item
//               <div className="col total-col">
//                 ₹{getItemTotal(item.price, item.quantity).toFixed(2)}
//               </div>

// Shows the total price for this product based on quantity.

// .toFixed(2) ensures it has 2 decimal places.

// 🔹 Remove Button
//               <div className="col remove-col">
//                 <button onClick={() => handleRemove(i)} className="remove-btn">
//                   Remove
//                 </button>
//               </div>

// Clicking this button removes the item from the cart.

// 🧾 Cart Total Section
//           <hr />
//           <h3 className="cart-total">Cart Total: ₹{cartTotal.toFixed(2)}</h3>

// Displays total price for the entire cart.

// 💳 Checkout Button
//           <button
//             className="checkout-btn"
//             onClick={() => (window.location.href = "/checkout")}
//           >
//             Proceed to Checkout
//           </button>

// When clicked, redirects to the /checkout page.

// Uses window.location.href to navigate.

// 🔚 Component End
//         </>
//       )}
//     </div>
//   );
// };

// export default Cart;

// Ends the component JSX and exports Cart so it can be used elsewhere.

// ✅ Summary Table
// Part	Purpose
// useEffect	Loads cart from localStorage when component mounts
// handleQuantityChange	Updates quantity (+ / -) for an item
// handleRemove	Removes item from cart
// getItemTotal()	Gets total for 1 product (price × quantity)
// cartTotal	Grand total of the cart
// checkout-btn	Redirects to checkout
// Conditional Rendering	Shows either empty cart message or full cart table

// import React, { useEffect, useState } from "react";
// import "./Subcomcss/Cart.css";

// const Cart = () => {
//   const [cartItems, setCartItems] = useState([]);

//   useEffect(() => {
//     const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
//     setCartItems(savedCart);
//   }, []);

//   const parsePrice = (price) => {
//     const num = parseFloat(price.replace(/[^0-9.]/g, ""));
//     return isNaN(num) ? 0 : num;
//   };

//   const getItemTotal = (price, qty) => parsePrice(price) * qty;

//   const updateCartInStorage = (updatedCart) => {
//     localStorage.setItem("cart", JSON.stringify(updatedCart));
//     setCartItems(updatedCart);
//   };

//   const handleQuantityChange = (index, delta) => {
//     const updatedCart = [...cartItems];
//     updatedCart[index].quantity += delta;

//     if (updatedCart[index].quantity < 1) {
//       updatedCart[index].quantity = 1;
//     }

//     updateCartInStorage(updatedCart);
//   };

//   const handleRemove = (index) => {
//     const updatedCart = [...cartItems];
//     updatedCart.splice(index, 1);
//     updateCartInStorage(updatedCart);
//   };

//   const cartTotal = cartItems.reduce(
//     (sum, item) => sum + getItemTotal(item.price, item.quantity),
//     0
//   );

//   return (
//     <div className="cart-container">
//       <h2>Your Cart</h2>
//       {cartItems.length === 0 ? (
//         <p className="empty-cart">No items in cart.</p>
//       ) : (
//         <>
//           <div className="cart-header">
//             <div className="col image-col">Product</div>
//             <div className="col title-col"></div>
//             <div className="col size-col">Size</div>
//             <div className="col price-col">Price</div>
//             <div className="col quantity-col">Quantity</div>
//             <div className="col total-col">Total</div>
//             <div className="col remove-col"></div>
//           </div>

//           {cartItems.map((item, i) => (
//             <div className="cart-item" key={i}>
//               <div className="col image-col">
//                 <img src={item.image} alt={item.title} />
//               </div>
//               <div className="col title-col">
//                 <h3>{item.title}</h3>
//               </div>
//               <div className="col size-col">{item.selectedSize}</div>
//               <div className="col price-col">{item.price}</div>
//               <div className="col quantity-col">
//                 <button onClick={() => handleQuantityChange(i, -1)}>-</button>
//                 <span>{item.quantity}</span>
//                 <button onClick={() => handleQuantityChange(i, 1)}>+</button>
//               </div>
//               <div className="col total-col">
//                 ₹{getItemTotal(item.price, item.quantity).toFixed(2)}
//               </div>
//               <div className="col remove-col">
//                 <button onClick={() => handleRemove(i)} className="remove-btn">
//                   Remove
//                 </button>
//               </div>
//             </div>
//           ))}

//           <hr />
//           <h3 className="cart-total">Cart Total: ₹{cartTotal.toFixed(2)}</h3>
//         </>
//       )}
//     </div>
//   );
// };

// export default Cart;
// //new update
// // import React, { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import "./Subcomcss/Cart.css";

// // const Cart = () => {
// //   const [cartItems, setCartItems] = useState([]);
// //   const [isLoggedIn, setIsLoggedIn] = useState(true); // 👈 assume logged in initially
// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     const user = localStorage.getItem("user");

// //     if (!user) {
// //       setIsLoggedIn(false);
// //       // Optional: redirect to login page
// //       // navigate("/login");
// //       return;
// //     }

// //     const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
// //     setCartItems(savedCart);
// //   }, []);

// //   const parsePrice = (price) => {
// //     const num = parseFloat(price.replace(/[^0-9.]/g, ""));
// //     return isNaN(num) ? 0 : num;
// //   };

// //   const getItemTotal = (price, qty) => parsePrice(price) * qty;

// //   const updateCartInStorage = (updatedCart) => {
// //     localStorage.setItem("cart", JSON.stringify(updatedCart));
// //     setCartItems(updatedCart);
// //   };

// //   const handleQuantityChange = (index, delta) => {
// //     const updatedCart = [...cartItems];
// //     updatedCart[index].quantity += delta;
// //     if (updatedCart[index].quantity < 1) {
// //       updatedCart[index].quantity = 1;
// //     }
// //     updateCartInStorage(updatedCart);
// //   };

// //   const handleRemove = (index) => {
// //     const updatedCart = [...cartItems];
// //     updatedCart.splice(index, 1);
// //     updateCartInStorage(updatedCart);
// //   };

// //   const cartTotal = cartItems.reduce(
// //     (sum, item) => sum + getItemTotal(item.price, item.quantity),
// //     0
// //   );

// //   // 🔒 If not logged in, show message
// //   if (!isLoggedIn) {
// //     return (
// //       <div className="cart-container">
// //         <h2>Please log in to view your cart.</h2>
// //         <button onClick={() => navigate("/login")} className="login-redirect-btn">
// //           Go to Login
// //         </button>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="cart-container">
// //       <h2>Your Cart</h2>
// //       {cartItems.length === 0 ? (
// //         <p className="empty-cart">No items in cart.</p>
// //       ) : (
// //         <>
// //           <div className="cart-header">
// //             <div className="col image-col">Product</div>
// //             <div className="col title-col"></div>
// //             <div className="col size-col">Size</div>
// //             <div className="col price-col">Price</div>
// //             <div className="col quantity-col">Quantity</div>
// //             <div className="col total-col">Total</div>
// //             <div className="col remove-col"></div>
// //           </div>

// //           {cartItems.map((item, i) => (
// //             <div className="cart-item" key={i}>
// //               <div className="col image-col">
// //                 <img src={item.image} alt={item.title} />
// //               </div>
// //               <div className="col title-col">
// //                 <h3>{item.title}</h3>
// //               </div>
// //               <div className="col size-col">{item.selectedSize}</div>
// //               <div className="col price-col">{item.price}</div>
// //               <div className="col quantity-col">
// //                 <button onClick={() => handleQuantityChange(i, -1)}>-</button>
// //                 <span>{item.quantity}</span>
// //                 <button onClick={() => handleQuantityChange(i, 1)}>+</button>
// //               </div>
// //               <div className="col total-col">
// //                 ₹{getItemTotal(item.price, item.quantity).toFixed(2)}
// //               </div>
// //               <div className="col remove-col">
// //                 <button onClick={() => handleRemove(i)} className="remove-btn">
// //                   Remove
// //                 </button>
// //               </div>
// //             </div>
// //           ))}

// //           <hr />
// //           <h3 className="cart-total">Cart Total: ₹{cartTotal.toFixed(2)}</h3>
// //         </>
// //       )}
// //     </div>
// //   );
// // };

// // export default Cart;

// // import React, { useEffect, useState } from "react";
// // import "./Subcomcss/Cart.css";
// // React: Required to use JSX.

// // useState: Hook for managing component state.

// // useEffect: Hook for running code when the component mounts.

// // CSS import: Styles the cart UI.

// // ✅ Component & State
// // js
// // Copy code
// // const Cart = () => {
// //   const [cartItems, setCartItems] = useState([]);
// // cartItems: Stores the list of items in the cart.

// // setCartItems: Updates the cart list.

// // ✅ Load Cart on Mount
// // js
// // Copy code
// //   useEffect(() => {
// //     const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
// //     setCartItems(savedCart);
// //   }, []);
// // On component mount ([] makes it run once), it:

// // Reads the cart from localStorage.

// // Parses it as JSON.

// // If nothing is found, defaults to an empty array [].

// // Sets it into cartItems.

// // ✅ Utility: Convert Price to Number
// // js
// // Copy code
// //   const parsePrice = (price) => {
// //     const num = parseFloat(price.replace(/[^0-9.]/g, ""));
// //     return isNaN(num) ? 0 : num;
// //   };
// // Converts a price string (e.g. "₹999") to a number (999).

// // Removes all non-numeric characters except the decimal point.

// // If result is invalid, defaults to 0.

// // ✅ Get Total for One Item
// // js
// // Copy code
// //   const getItemTotal = (price, qty) => parsePrice(price) * qty;
// // Returns total price for a product: price * quantity.

// // ✅ Update Cart in LocalStorage & State
// // js
// // Copy code
// //   const updateCartInStorage = (updatedCart) => {
// //     localStorage.setItem("cart", JSON.stringify(updatedCart));
// //     setCartItems(updatedCart);
// //   };
// // Updates both:

// // The localStorage version of the cart.

// // The state version (cartItems) in React.

// // ✅ Handle Quantity + / -
// // js
// // Copy code
// //   const handleQuantityChange = (index, delta) => {
// //     const updatedCart = [...cartItems];
// //     updatedCart[index].quantity += delta;

// //     if (updatedCart[index].quantity < 1) {
// //       updatedCart[index].quantity = 1;
// //     }

// //     updateCartInStorage(updatedCart);
// //   };
// // Takes in an index (which item) and a delta (±1).

// // Modifies the quantity accordingly.

// // Prevents quantity from going below 1.

// // Then saves the updated cart.

// // ✅ Remove Item from Cart
// // js
// // Copy code
// //   const handleRemove = (index) => {
// //     const updatedCart = [...cartItems];
// //     updatedCart.splice(index, 1);
// //     updateCartInStorage(updatedCart);
// //   };
// // Removes the item at the given index using .splice().

// // Updates storage and state.

// // ✅ Calculate Cart Total
// // js
// // Copy code
// //   const cartTotal = cartItems.reduce(
// //     (sum, item) => sum + getItemTotal(item.price, item.quantity),
// //     0
// //   );
// // Adds up total cost of all items using reduce().

// // ✅ Render JSX
// // js
// // Copy code
// //   return (
// //     <div className="cart-container">
// //       <h2>Your Cart</h2>
// // Container for the cart UI.

// // ✅ Empty Cart Message
// // js
// // Copy code
// //       {cartItems.length === 0 ? (
// //         <p className="empty-cart">No items in cart.</p>
// // If cartItems is empty, show message.

// // ✅ Cart Table Headers
// // js
// // Copy code
// //       ) : (
// //         <>
// //           <div className="cart-header">
// //             <div className="col image-col">Product</div>
// //             <div className="col title-col"></div>
// //             <div className="col size-col">Size</div>
// //             <div className="col price-col">Price</div>
// //             <div className="col quantity-col">Quantity</div>
// //             <div className="col total-col">Total</div>
// //             <div className="col remove-col"></div>
// //           </div>
// // Table-style header for cart items.

// // ✅ Render Each Item
// // js
// // Copy code
// //           {cartItems.map((item, i) => (
// //             <div className="cart-item" key={i}>
// // Loops through all items in cart.

// // ✅ Image Column
// // js
// // Copy code
// //               <div className="col image-col">
// //                 <img src={item.image} alt={item.title} />
// //               </div>
// // Shows the product image.

// // ✅ Title Column
// // js
// // Copy code
// //               <div className="col title-col">
// //                 <h3>{item.title}</h3>
// //               </div>
// // Product title/name.

// // ✅ Size Column
// // js
// // Copy code
// //               <div className="col size-col">{item.selectedSize}</div>
// // Selected size.

// // ✅ Price Column
// // js
// // Copy code
// //               <div className="col price-col">{item.price}</div>
// // Price of one unit.

// // ✅ Quantity Control Column
// // js
// // Copy code
// //               <div className="col quantity-col">
// //                 <button onClick={() => handleQuantityChange(i, -1)}>-</button>
// //                 <span>{item.quantity}</span>
// //                 <button onClick={() => handleQuantityChange(i, 1)}>+</button>
// //               </div>
// // Decrease/increase quantity using - and + buttons.

// // ✅ Total Price for This Item
// // js
// // Copy code
// //               <div className="col total-col">
// //                 ₹{getItemTotal(item.price, item.quantity).toFixed(2)}
// //               </div>
// // Shows total price for current item (price × quantity).

// // ✅ Remove Button
// // js
// // Copy code
// //               <div className="col remove-col">
// //                 <button onClick={() => handleRemove(i)} className="remove-btn">
// //                   Remove
// //                 </button>
// //               </div>
// // Removes this product from cart.

// // ✅ Cart Total
// // js
// // Copy code
// //           <hr />
// //           <h3 className="cart-total">Cart Total: ₹{cartTotal.toFixed(2)}</h3>
// //         </>
// //       )}
// //     </div>
// //   );
// // Shows total for all items.

// // ✅ Export
// // js
// // Copy code
// // export default Cart;
// // Makes the component usable elsewhere in your app.
