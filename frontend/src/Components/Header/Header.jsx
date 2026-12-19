import React from "react";
import { BsCart4 } from "react-icons/bs";
import { CiHeart, CiUser } from "react-icons/ci";
import { Navigate, NavLink, Outlet, useLocation, useNavigate } from "react-router";
import { Button, Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import logo from "/src/assets/Logo/logo.png";
import Marquee from "../Marque/Marque";
import TopNav from "../TopNav/TopNav";
import Themebtn from "../Themebtn";
import styles from "./Header.module.css";
import { useAddToCart } from "../CartContext/CartContext";
import { toast } from "react-toastify";
import { ShowLogin, ShowSignup } from "../Handlelinks";

const Header = () => {
  const { cart, wishlist } = useAddToCart();
  const location = useLocation();
  const redirect = useNavigate();

  const handleLogout = async () => {
    try {
      localStorage.removeItem("token");
      toast.success("Logged out successfully!");
      redirect("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Logout failed!");
    }
  };

  return (
    <>
      <TopNav />
      <Marquee />

      {/* Header Section */}
      <div className={`${styles.mainHeaderSection} header-top`}>
        <div className={`rt-container-fluid ${styles.headerContainer}`}>
          <div className={`row align-middle m-0 ${styles.navigationMenuWrap}`}>
            <div className={styles.siteBranding}>
              <span className="site-title">
                <NavLink to="/" className="site-logo">
                  <img src={logo} alt="Logo" className={`${styles.mainLogo}`} />
                </NavLink>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <Navbar expand="lg" className={`bg-white shadow-sm py-2 sticky-top ${styles.navbar}`}>
        <Container className="py-0">
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav className="me-auto">
              <NavLink to="/" className={styles.navLink}>Home</NavLink>
              <NavLink to="/shop" className={styles.navLink}>Shop<span className={styles.hot}>Hot</span></NavLink>
              <NavLink to="/category" className={styles.navLink}>Category<span className={styles.sale}>Sale</span></NavLink>
              <NavLink to="/blog" className={styles.navLink}>Blog</NavLink>
              <NavLink to="/about" className={styles.navLink}>About</NavLink>
              <NavLink to="/contact" className={styles.navLink}>Contact</NavLink>

              {/* NavDropdown */}
              <NavDropdown title="Pages" id="navbarScrollingDropdown">
                <NavDropdown.Item as={NavLink} to="/shop">Shop</NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/category">Category</NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/blog">Blog</NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/about">About</NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/contact">Contact</NavDropdown.Item>
              </NavDropdown>
            </Nav>
            <Themebtn />

            {/* Right Side Icons & Login/Register Buttons */}
            <Nav className="ms-3 align-items-center">
              <div className={styles.menuIconWrapper}>
                <ul className="menu-icon-action d-flex align-items-center mb-0">
                  
                  {/* User Login Dropdown */}
                  <li className="rt-user-login">
                    <NavDropdown title={<CiUser size={24} className={styles.user} />} className={styles.noArrowDropdown}>
                      <ShowSignup > {/* Shows Login/Register when NOT logged in */}
                        <NavDropdown.Item as={NavLink} to="/login">Login</NavDropdown.Item>
                        <NavDropdown.Item as={NavLink} to="/register">Register</NavDropdown.Item>
                      </ShowSignup>

                      <ShowLogin> {/* Shows Logout when logged in */}
                        <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
                      </ShowLogin>
                    </NavDropdown>
                  </li>

                  {/* Wishlist Icon */}
                  <li className={`${styles.itemIcon} header-wishlist-icon`}>
                    <NavLink to="/wishlist" className="action-icon d-flex align-items-center">
                      <CiHeart size={24} className={styles.user} />
                      <span className={`${styles.itemCount}`}>{wishlist.length}</span>
                    </NavLink>
                  </li>

                  {/* Cart Icon */}
                  <li className={`${styles.itemIcon} rt-cart-float-inner`}>
                    <NavLink to="/cartpage" className="action-icon d-flex align-items-center">
                      <BsCart4 size={24} className={styles.user} />
                      <span className={`${styles.itemCount}`}>{cart.length}</span>
                    </NavLink>
                  </li>

                </ul>
              </div>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Outlet />
    </>
  );
};

export default Header;
