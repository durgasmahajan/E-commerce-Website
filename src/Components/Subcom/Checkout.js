import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Subcomcss/Checkout.css";

const Checkout = () => {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !address || !phone) {
      alert("❗ Please fill all fields.");
      return;
    }

    if (!paymentMethod) {
      alert("❗ Please select a payment method.");
      return;
    }

    const order = {
      customer: { name, address, phone },
      items: JSON.parse(localStorage.getItem("cart") || "[]"),
      payment: paymentMethod,
      date: new Date().toLocaleString(),
    };

    // Save order
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    // Clear cart
    localStorage.removeItem("cart");

    alert("✅ Order placed successfully with Cash on Delivery!");
    navigate("/");
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      <form className="checkout-form" onSubmit={handleSubmit}>
        <label>Name:</label>
        <input
          type="text"
          value={name}
          placeholder="Full Name"
          onChange={(e) => setName(e.target.value)}
        />

        <label>Address:</label>
        <textarea
          value={address}
          placeholder="Delivery Address"
          onChange={(e) => setAddress(e.target.value)}
        />

        <label>Phone:</label>
        <input
          type="tel"
          value={phone}
          placeholder="Phone Number"
          onChange={(e) => setPhone(e.target.value)}
        />

        <label>Payment Method:</label>
        <div className="payment-options">
          <label className="cod-option">
            <input
              type="radio"
              name="payment"
              value="cod"
              checked={paymentMethod === "cod"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Cash on Delivery (COD)
          </label>
        </div>

        <button type="submit" className="place-order-btn">
          Place Order
        </button>
      </form>
    </div>
  );
};

export default Checkout;

//.....................................Full Explain............................................
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Subcomcss/Checkout.css";
// React: Core React library.

// useState: React hook to manage form input values.

// useNavigate: Used to programmatically navigate to another page after order placement.

// Checkout.css: Styles for the checkout form.

// 🧾 2. Component Definition
// js
// Copy code
// const Checkout = () => {
// Defines a functional component named Checkout.

// 🧠 3. State Variables
// js
// Copy code
//   const [name, setName] = useState("");
//   const [address, setAddress] = useState("");
//   const [phone, setPhone] = useState("");
//   const [paymentMethod, setPaymentMethod] = useState("cod");
// These hold the values entered in the form:

// Variable	Purpose	Initial Value
// name	User's full name	"" (empty)
// address	Delivery address	""
// phone	User's phone number	""
// paymentMethod	Payment method (e.g., COD)	"cod"

// 🔁 4. Navigation Hook
// js
// Copy code
//   const navigate = useNavigate();
// Hook from React Router to redirect the user (used after placing the order).

// 📤 5. Handle Form Submit
// js
// Copy code
//   const handleSubmit = (e) => {
//     e.preventDefault();
// Prevents default form submission (no page reload).

// ❗ Form Validation
// js
// Copy code
//     if (!name || !address || !phone) {
//       alert("❗ Please fill all fields.");
//       return;
//     }

//     if (!paymentMethod) {
//       alert("❗ Please select a payment method.");
//       return;
//     }
// Checks if any fields are empty.

// Alerts the user if anything is missing.

// 🧾 Create the Order Object
// js
// Copy code
//     const order = {
//       customer: { name, address, phone },
//       items: JSON.parse(localStorage.getItem("cart") || "[]"),
//       payment: paymentMethod,
//       date: new Date().toLocaleString(),
//     };
// Creates an order object with:

// Customer info.

// Cart items (fetched from localStorage).

// Payment method.

// Date/time of order (toLocaleString() formats it nicely).

// 💾 Save Order to localStorage
// js
// Copy code
//     const orders = JSON.parse(localStorage.getItem("orders")) || [];
//     orders.push(order);
//     localStorage.setItem("orders", JSON.stringify(orders));
// Gets existing orders from localStorage.

// Adds the new order.

// Saves it back to localStorage.

// 🧹 Clear Cart
// js
// Copy code
//     localStorage.removeItem("cart");
// Clears the cart so it’s empty after the order is placed.

// ✅ Alert + Redirect
// js
// Copy code
//     alert("✅ Order placed successfully with Cash on Delivery!");
//     navigate("/");
// Shows success message.

// Redirects user to homepage ("/").

// 🧾 6. JSX (UI)
// js
// Copy code
//   return (
//     <div className="checkout-container">
//       <h2>Checkout</h2>
// Wrapper container.

// Page heading.

// 📋 7. Form Start
// js
// Copy code
//       <form className="checkout-form" onSubmit={handleSubmit}>
// Form element.

// Calls handleSubmit() when submitted.

// 🧍 Name Input
// js
// Copy code
//         <label>Name:</label>
//         <input
//           type="text"
//           value={name}
//           placeholder="Full Name"
//           onChange={(e) => setName(e.target.value)}
//         />
// Text input for full name.

// onChange: Updates name state when user types.

// 🏠 Address
// js
// Copy code
//         <label>Address:</label>
//         <textarea
//           value={address}
//           placeholder="Delivery Address"
//           onChange={(e) => setAddress(e.target.value)}
//         />
// Textarea for address.

// Updates address state.

// 📞 Phone Number
// js
// Copy code
//         <label>Phone:</label>
//         <input
//           type="tel"
//           value={phone}
//           placeholder="Phone Number"
//           onChange={(e) => setPhone(e.target.value)}
//         />
// Input for phone number.

// Uses type="tel" for numeric keyboard on mobile.

// 💳 Payment Method
// js
// Copy code
//         <label>Payment Method:</label>
//         <div className="payment-options">
//           <label className="cod-option">
//             <input
//               type="radio"
//               name="payment"
//               value="cod"
//               checked={paymentMethod === "cod"}
//               onChange={(e) => setPaymentMethod(e.target.value)}
//             />
//             Cash on Delivery (COD)
//           </label>
//         </div>
// Currently only shows COD.

// Uses radio input.

// When selected, updates paymentMethod state.

// 📝 You can later add other options like UPI, Card, etc.

// 🟢 Submit Button
// js
// Copy code
//         <button type="submit" className="place-order-btn">
//           Place Order
//         </button>
//       </form>
//     </div>
// Submits the form when clicked.

// Triggers handleSubmit() logic.

// ✅ Component Export
// js
// Copy code
// export default Checkout;
// Makes the Checkout component available to be used in other files.

// 🧠 Summary of Key Functions
// Part	What It Does
// useState()	Tracks input values
// useEffect() (none here)	Not used — could be added to pre-fill values
// handleSubmit()	Validates form, creates order, saves it
// localStorage	Stores/retrieves cart and orders
// navigate()	Redirects user after placing order
// radio input	Lets user choose payment method
