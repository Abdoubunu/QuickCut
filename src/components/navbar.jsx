import React, { useState, useEffect } from 'react';
import './navbar.css';
import { gsap } from 'gsap';
import { FaBars, FaTimes, FaPhone } from 'react-icons/fa'; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    gsap.fromTo('.navbar', 
      { y: -100, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );

    if (isOpen) {
      gsap.fromTo('.mobile-menu', 
        { x: '100%', opacity: 0 }, 
        { 
          x: '0%', 
          opacity: 1, 
          duration: 0.6, 
          ease: 'power3.out',
          onComplete: () => {
            document.body.style.overflow = 'hidden'; 
          }
        }
      );
      gsap.fromTo('.menu-overlay', 
        { opacity: 0 }, 
        { opacity: 0.5, duration: 0.3, ease: 'power1.out' }
      );
    } else {
      gsap.to('.mobile-menu', 
        { 
          x: '100%', 
          opacity: 0, 
          duration: 0.6, 
          ease: 'power3.out',
          onComplete: () => {
            document.body.style.overflow = 'auto';
          }
        }
      );
      gsap.to('.menu-overlay', { opacity: 0, duration: 0.3, ease: 'power1.out' });
    }
  }, [isOpen]);

  const handleMenuItemClick = () => {
    setIsOpen(false);
    document.body.style.overflow = 'auto';
    gsap.to('.menu-overlay', { opacity: 0, duration: 0.3, ease: 'power1.out' });
  };

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      handleMenuItemClick(); 
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="logo">QUICKCUT SHOP</div>
        <div className="nav-links">
          <a href="#hero-section" onClick={(e) => { e.preventDefault(); handleScrollTo('hero-section'); }}>Home</a>
          <a href="#about" onClick={(e) => { e.preventDefault(); handleScrollTo('about'); }}>About us</a>
          <a href="#offers" onClick={(e) => { e.preventDefault(); handleScrollTo('offers'); }}>Offers</a>
          <a href="#testimonials" onClick={(e) => { e.preventDefault(); handleScrollTo('testimonials'); }}>Testimonials</a>
          <a href="#styles" onClick={(e) => { e.preventDefault(); handleScrollTo('styles'); }}>Styles</a>
          <a href="#blog" onClick={(e) => { e.preventDefault(); handleScrollTo('blog'); }}>Blog</a>
        </div>
        <div className="nav-actions">
          <span><FaPhone /> +23470684624</span>
          <div className="language">
            <img src="/flag.png" alt="UK Flag" />
          </div>
          <button 
            className="book-btn" 
            onClick={(e) => { e.preventDefault(); handleScrollTo('appointment-section'); }}
          >
            Book Appointment
          </button>
        </div>
        <button className="menu-toggle" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
      {isOpen && (
        <>
          <div className="menu-overlay" onClick={handleMenuItemClick}></div>
          <div className="mobile-menu">
            <button className="close-btn" onClick={handleMenuItemClick}>
              <FaTimes />
            </button>
            <a href="#hero-section" onClick={(e) => { e.preventDefault(); handleScrollTo('hero-section'); handleMenuItemClick(); }}>Home</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); handleScrollTo('about'); handleMenuItemClick(); }}>About us</a>
            <a href="#offers" onClick={(e) => { e.preventDefault(); handleScrollTo('offers'); handleMenuItemClick(); }}>Offers</a>
            <a href="#testimonials" onClick={(e) => { e.preventDefault(); handleScrollTo('testimonials'); handleMenuItemClick(); }}>Testimonials</a>
            <a href="#styles" onClick={(e) => { e.preventDefault(); handleScrollTo('styles'); handleMenuItemClick(); }}>Styles</a>
            <a href="#blog" onClick={(e) => { e.preventDefault(); handleScrollTo('blog'); handleMenuItemClick(); }}>Blog</a>
            <span><FaPhone /> +23470684624</span>
            <div className="language">
              <img src="/flag.png" alt="UK Flag" />
              English
            </div>
            <button 
              className="book-btn" 
              onClick={(e) => { e.preventDefault(); handleScrollTo('appointment-section'); handleMenuItemClick(); }}
            >
              Book Appointment
            </button>
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;