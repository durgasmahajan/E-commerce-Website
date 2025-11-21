import React, { useState, useEffect } from "react";
import { Navbar, Container, Nav, Button } from "react-bootstrap";
import { HiOutlineShoppingCart } from "react-icons/hi2";
import { FaRegCircleUser } from "react-icons/fa6";
import { NavLink, Link, useNavigate } from "react-router-dom";
import "./Subcomcss/Topnav.css";

// Navigation links array
const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/mens", label: "Mens" },
  { to: "/women", label: "Women" },
  { to: "/kids", label: "Kids" },
];

const Topnav = () => {
  const [itemCount, setItemCount] = useState(0);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  // Load user and cart data from localStorage on mount
  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    setItemCount(count);

    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);

    const updateCartCount = () => {
      const updatedCart = JSON.parse(localStorage.getItem("cart")) || [];
      const updatedCount = updatedCart.reduce(
        (sum, item) => sum + item.quantity,
        0
      );
      setItemCount(updatedCount);
    };

    // Listen for cart updates
    window.addEventListener("cartUpdated", updateCartCount);
    return () => window.removeEventListener("cartUpdated", updateCartCount);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login"); // Redirect to login page after logout
  };

  return (
    <Navbar
      collapseOnSelect
      expand="lg"
      className="bg-body-tertiary topnav sticky-top"
    >
      <Container>
        <Navbar.Brand as={Link} to="/">
          <img
            src="https://www.meesho.com/assets/svgicons/meeshoLogo.svg"
            alt="Meesho Logo"
            className="logo"
            style={{ height: "60px", width: "60%" }}
          />
        </Navbar.Brand>

        {/* Mobile Menu Toggle */}
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />

        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="mx-auto">
            {NAV_LINKS.map(({ to, label }) => (
              <Nav.Link key={to} as={NavLink} to={to} className="me-4">
                {label}
              </Nav.Link>
            ))}
          </Nav>

          <Nav className="align-items-center">
            {user ? (
              <>
                <span className="ms-4 me-3 fw-semibold user-greeting">
                  Hi, {user.username}
                </span>
                <Button
                  variant="outline-danger"
                  className="logout-btn me-3"
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </>
            ) : (
              <Button
                as={Link}
                to="/login"
                className="login-btn ms-4 me-3 d-flex align-items-center"
              >
                <FaRegCircleUser className="me-1" />
                Login
              </Button>
            )}

            <Nav.Link
              as={NavLink}
              to="/cart"
              className="ms-2 cart-icon position-relative"
            >
              <HiOutlineShoppingCart size={28} />
              {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Topnav;

// import React, { useState, useEffect } from "react";
// useState: For managing local state (itemCount, user).

// useEffect: For running side effects (like reading from localStorage and adding event listeners).

// js
// Copy code
// import { Navbar, Container, Nav, Button } from "react-bootstrap";
// These are Bootstrap components used for building responsive navigation UI.

// js
// Copy code
// import { HiOutlineShoppingCart } from "react-icons/hi2";
// Shopping cart icon from React Icons.

// js
// Copy code
// import { FaRegCircleUser } from "react-icons/fa6";
// User icon for the login button.

// js
// Copy code
// import { NavLink, Link, useNavigate } from "react-router-dom";
// NavLink: For navigation links with active state.

// Link: For basic navigation (like logo or login).

// useNavigate: Programmatic navigation (used for redirecting after logout).

// js
// Copy code
// import "./Subcomcss/Topnav.css";
// Import the custom CSS styles for this top navigation component.

// 🔷 2. Static Nav Links
// js
// Copy code
// const NAV_LINKS = [
//   { to: "/", label: "Home" },
//   { to: "/mens", label: "Mens" },
//   { to: "/women", label: "Women" },
//   { to: "/kids", label: "Kids" },
// ];
// Defines a reusable array of navigation links shown in the center of the navbar.

// Each link has a route (to) and display text (label).

// 🔷 3. Topnav Component Start
// js
// Copy code
// const Topnav = () => {
// Functional React component named Topnav.

// 🔷 4. State Variables
// js
// Copy code
//   const [itemCount, setItemCount] = useState(0);
// Stores the total number of items in the cart.

// js
// Copy code
//   const [user, setUser] = useState(null);
// Stores the currently logged-in user info (from localStorage).

// js
// Copy code
//   const navigate = useNavigate();
// Allows redirecting the user (e.g., to login after logout).

// 🔷 5. Load User & Cart on Mount
// js
// Copy code
//   useEffect(() => {
// Runs once when the component mounts.

// js
// Copy code
//     const cart = JSON.parse(localStorage.getItem("cart")) || [];
// Loads cart from localStorage. If not present, uses an empty array.

// js
// Copy code
//     const count = cart.reduce((sum, item) => sum + item.quantity, 0);
//     setItemCount(count);
// Calculates total quantity of items in cart and saves it in state.

// js
// Copy code
//     const storedUser = JSON.parse(localStorage.getItem("user"));
//     setUser(storedUser);
// Loads the current user from localStorage (if logged in).

// 🌀 Cart Update Listener
// js
// Copy code
//     const updateCartCount = () => {
// Defines a function to recalculate cart quantity whenever the cart is updated.

// js
// Copy code
//       const updatedCart = JSON.parse(localStorage.getItem("cart")) || [];
//       const updatedCount = updatedCart.reduce(
//         (sum, item) => sum + item.quantity,
//         0
//       );
//       setItemCount(updatedCount);
//     };
// Same logic as above: re-read cart and update count.

// js
// Copy code
//     window.addEventListener("cartUpdated", updateCartCount);
// Listens for a custom browser event cartUpdated, so cart count updates immediately when items are added.

// js
// Copy code
//     return () => window.removeEventListener("cartUpdated", updateCartCount);
// Cleans up the event listener when the component unmounts.

// 🔷 6. Logout Handler
// js
// Copy code
//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setUser(null);
//     navigate("/login"); // Redirect to login page after logout
//   };
// Removes user from localStorage (logs them out), resets state, and navigates to login page.

// 🔷 7. Returned JSX (Navbar UI)
// js
// Copy code
//   return (
//     <Navbar
//       collapseOnSelect
//       expand="lg"
//       className="bg-body-tertiary topnav sticky-top"
//     >
// Bootstrap Navbar component.

// collapseOnSelect: Closes the menu on mobile after clicking a link.

// expand="lg": Responsive — collapses into hamburger menu below lg screens.

// sticky-top: Makes it stick to the top of the page on scroll.

// 🧱 Inside <Container> — full width content wrapper
// jsx
// Copy code
//       <Container>
// 🔹 Logo
// jsx
// Copy code
//         <Navbar.Brand as={Link} to="/">
//           <img
//             src="https://www.meesho.com/assets/svgicons/meeshoLogo.svg"
//             alt="Meesho Logo"
//             className="logo"
//             style={{ height: "60px", width: "60%" }}
//           />
//         </Navbar.Brand>
// Logo image inside a link to the homepage (/).

// Uses Meesho’s logo from a URL.

// Styled with a custom CSS class and inline size.

// 🔹 Mobile Menu Toggle (Hamburger)
// jsx
// Copy code
//         <Navbar.Toggle aria-controls="responsive-navbar-nav" />
// Shows the hamburger menu on small screens.

// 🔹 Navigation Links & User Section
// jsx
// Copy code
//         <Navbar.Collapse id="responsive-navbar-nav">
// Contains everything that collapses/expands in mobile view.

// 📍 Center Nav Links
// jsx
// Copy code
//           <Nav className="mx-auto">
//             {NAV_LINKS.map(({ to, label }) => (
//               <Nav.Link key={to} as={NavLink} to={to} className="me-4">
//                 {label}
//               </Nav.Link>
//             ))}
//           </Nav>
// Maps over the NAV_LINKS array to render all navigation items (Home, Mens, Women, Kids).

// NavLink is used so the active page gets the active styling.

// me-4 is a Bootstrap class for right margin.

// 📍 Right Side (Login/Logout + Cart)
// jsx
// Copy code
//           <Nav className="align-items-center">
// Right-aligned nav section (cart icon and user login/logout).

// 👤 If User is Logged In:
// jsx
// Copy code
//             {user ? (
//               <>
//                 <span className="ms-4 me-3 fw-semibold user-greeting">
//                   👋 Hi, {user.username}
//                 </span>
// Greets the user by their username.

// jsx
// Copy code
//                 <Button
//                   variant="outline-danger"
//                   className="logout-btn me-3"
//                   onClick={handleLogout}
//                 >
//                   Logout
//                 </Button>
// Logout button styled with Bootstrap’s outline-danger (red border), calls handleLogout.

// 🚪 If User is Not Logged In:
// jsx
// Copy code
//               <Button
//                 as={Link}
//                 to="/login"
//                 className="login-btn ms-4 me-3 d-flex align-items-center"
//               >
//                 <FaRegCircleUser className="me-1" />
//                 Login
//               </Button>
// Login button with user icon.

// Links to /login.

// 🛒 Cart Icon
// jsx
// Copy code
//             <Nav.Link
//               as={NavLink}
//               to="/cart"
//               className="ms-2 cart-icon position-relative"
//             >
//               <HiOutlineShoppingCart size={28} />
//               {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
//             </Nav.Link>
// Cart icon that links to the cart page (/cart).

// itemCount > 0: Only show badge if cart has items.

// cart-badge: Likely a small red circle showing item count, styled in CSS.

// 🔚 End of Component
// jsx
// Copy code
//     </Navbar.Collapse>
//   </Container>
// </Navbar>
// Closes the Navbar, Container, and finally the component itself.

// js
// Copy code
// export default Topnav;
// Exports the Topnav component so it can be imported and used elsewhere in the app.

// ✅ Summary Table
// Part	Purpose
// useEffect	Load cart and user from localStorage, and listen for cart updates
// itemCount	Number of items in cart, shown in badge
// user	Shows greeting and logout if logged in; login button if not
// NAV_LINKS	List of main navigation links (Home, Mens, etc.)
// handleLogout	Clears user and redirects to login
// cartUpdated Event	Keeps cart count in sync when other components update it
// react-bootstrap	Provides responsive Navbar and layout components
