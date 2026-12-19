import React from 'react'
import footerlogo from '/src/assets/Logo/logo.png'
import { MdOutlineEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import linkedin from '/src/assets/social-icons/linkedin.png'
import facebook from '/src/assets/social-icons/facebook.png'
import twitter from '/src/assets/social-icons/twitter.png'
import instagram from '/src/assets/social-icons/instagram.png'
import { Link } from 'react-router';
import styles from './Footer.module.css'
const Footer = () => {
  return (
    <>
    <footer id="footer" className={styles.footer}>
            <div className={styles.footerWrap}>
                <div className={styles.footerBody}>
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-2">
                                <div className={styles.footerInfor}>
                                    <div className={styles.footerLogo}>
                                        <Link to={'/'}>
                                            <img src={footerlogo} alt=""/>
                                        </Link>
                                    </div>
                                    
                                    <ul className={styles.footerInfo}>
                                        <li>
                                        
                                            <p><MdOutlineEmail />themesflat@gmail.com</p>
                                        </li>
                                        <li>
                                            
                                            <p><FaPhoneAlt />315-666-6688</p>
                                        </li>
                                    </ul>
                                    <ul className={styles.tfsocialicon}>
                                        <li><Link className="social-facebook"><img src={facebook} alt=""/></Link></li>
                                        <li><Link className="social-twiter"><img src={twitter} alt=""/></Link></li>
                                        <li><Link className="social-instagram"><img src={instagram} alt=""/></Link></li>
                                        <li><Link className="social-tiktok"><img src={linkedin} alt=""/></Link></li>
                                        
                                        
                                    </ul>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className={styles.footerMenu}>
                                    <div className="footercolblock">
                                        <div className={styles.footerheading}>
                                            Infomation
                                        </div>
                                        <div className={styles.tfCollapseContent}>
                                            <ul className="footer-menu-list">
                                                <li className="text-caption-1">
                                                    <Link className="footer-menu_item">About Us</Link>
                                                </li>
                                                <li className="text-caption-1">
                                                    <Link className="footer-menu_item">Our Stories</Link>
                                                </li>
                                                <li className="text-caption-1">
                                                    <Link className="footer-menu_item">Size Guide</Link>
                                                </li>
                                                <li className="text-caption-1">
                                                    <Link className="footer-menu_item">Contact us</Link>
                                                </li>
                                                <li className="text-caption-1">
                                                    <Link className="footer-menu_item">Career</Link>
                                                </li>
                                                <li className="text-caption-1">
                                                    <Link className="footer-menu_item">My Account</Link>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="footer-col-block">
                                        <div className={styles.footerheading}>
                                            Customer Services
                                        </div>
                                        <div className={styles.tfCollapseContent}>
                                            <ul className="footer-menu-list">
                                                <li className="text-caption-1">
                                                    <Link className="footer-menu_item">Shipping</Link>
                                                </li>
                                                <li className="text-caption-1">
                                                    <Link className="footer-menu_item">Return &amp; Refund</Link>
                                                </li>
                                                <li className="text-caption-1">
                                                    <Link to="/privacy-policy" className="footer-menu_item">Privacy Policy</Link>
                                                </li>
                                                <li className="text-caption-1">
                                                    <Link to="/term-of-use" className="footer-menu_item">Terms &amp; Conditions</Link>
                                                </li>
                                                <li className="text-caption-1">
                                                    <Link to="/FAQs" className="footer-menu_item">Orders FAQs</Link>
                                                </li>
                                                <li className="text-caption-1">
                                                    <Link className="footer-menu_item">My Wishlist</Link>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4">
                                <div className={styles.footercolblock}>
                                    <div className={styles.footerheading}>
                                        Newletter
                                    </div>
                                    <div className="tf-collapse-content">
                                        <div className="footer-newsletter">
                                            <p className={styles.textCaption1}>Sign up for our newsletter and get 10% off your first purchase</p>
                                            <div className="sib-form">
                                                <div id="sib-form-container" className="sib-form-container">
                                                    
                                                    <div id={styles.errorMessage} className={styles.sibFormMessagePanel}>
                                                        <div className={styles.sibFormMessagePanelTextCenter}>
                                                            <input type="email" name="email" id="email" placeholder="Enter your email address" required />
                                                        </div>
                                                    </div>
                                                    
                                                </div>
                                            </div>
                                            
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
            </div>
            
        </footer>
        <div className={styles.footerBottom}>
                © 2025 Naree. All rights reserved.
                </div>
        </>
  )
}

export default Footer