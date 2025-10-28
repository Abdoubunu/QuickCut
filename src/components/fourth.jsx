import React, { useEffect } from 'react';
import './fourth.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaFacebook, FaInstagram, FaEnvelope } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const Fourth = () => {
  useEffect(() => {
    gsap.fromTo('.blog-section .blog-card', 
      { opacity: 0, y: 50, scale: 0.95 }, 
      { 
        opacity: 1, 
        y: 0,
        scale: 1,
        duration: 1.2, 
        ease: 'power4.out',
        stagger: 0.3,
        scrollTrigger: {
          trigger: '.blog-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    gsap.fromTo('.appointment-section .appointment-content', 
      { opacity: 0, scale: 0.95 }, 
      { 
        opacity: 1, 
        scale: 1,
        duration: 1.5, 
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.appointment-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    gsap.fromTo('.footer .footer-column', 
      { opacity: 0, y: 50 }, 
      { 
        opacity: 1, 
        y: 0,
        duration: 1.2, 
        ease: 'power4.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.footer',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  return (
    <div>
      <section className="blog-section" id='blog'>
        <div className="container">
          <p className="section-subtitle">LATEST FROM OUR BLOG</p>
          <h2>Expert Grooming Tips, Style Trends, and Barbing Insights</h2>
          <div className="blog-cards">
            <div className="blog-card large">
              <img src="/beard.jpg" alt="Beard Care and Trim" />
              <div className="card-content">
                <p className="category">Beard Care and Trim</p>
                <div className="blog-info">
                  <span>16 July 2025</span>
                  <span>Comment</span>
                </div>
                <h3>The Ultimate Guide to Beard Care: Keep It Sharp And Healthy</h3>
                <div className="author">
                  <img src="/man3.jpg" alt="Alicia Tom" />
                  <span>Alicia Tom</span>
                </div>
                <button className="read-more">Read More</button>
              </div>
            </div>
            <div className="blog-column">
              <div className="blog-card small">
                <img src="/cut.jpg" alt="Hair Styles" />
                <div className="card-content">
                  <p className="category">Hair Styles</p>
                  <div className="blog-info">
                    <span>16 July 2025</span>
                    <span>Comment</span>
                  </div>
                  <h3>Top Haircut Trends For 2025: Style that Makes you Stand Out</h3>
                  <div className="author">
                    <img src="/man3.jpg" alt="Alicia Tom" />
                    <span>Alicia Tom</span>
                  </div>
                  <button className="arrow">→</button>
                </div>
              </div>
              <div className="blog-card small">
                <img src="/trim.jpg" alt="Hair Styles" />
                <div className="card-content">
                  <p className="category">Hair Styles</p>
                  <div className="blog-info">
                    <span>16 July 2025</span>
                    <span>Comment</span>
                  </div>
                  <h3>How to Maintain Fade Between Visits: Pro Tips For Longevity</h3>
                  <div className="author">
                    <img src="/man3.jpg" alt="Alicia Tom" />
                    <span>Alicia Tom</span>
                  </div>
                  <button className="arrow">→</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="appointment-section" id="appointment-section">
        <div className="appointment-wrapper">
          <h2>Schedule Your Perfect Grooming Experience Today.</h2>
          <div className="appointment-content">
            <div className="form-header">
              <div className="stars">★★★★★</div>
              <h3>Make An Appointment</h3>
            </div>
            <form>
              <input type="text" placeholder="Name" />
              <input type="tel" placeholder="phone" />
              <input type="date" placeholder="Date" />
              <select defaultValue="">
                <option value="" disabled>Time</option>
                <option value="9:00 AM">9:00 AM</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="11:00 AM">12:00 PM</option>
                <option value="11:00 AM">1:00 PM</option>
              </select>
              <select defaultValue="">
                <option value="" disabled>Services</option>
                <option value="Hair Cut">Hair Cut</option>
                <option value="Beard Trim">Beard Trim</option>
                <option value="Shave">Shave</option>
              </select>
              <select defaultValue="">
                <option value="" disabled>Choose Barber</option>
                <option value="John">John</option>
                <option value="Mike">Mike</option>
                <option value="Alex">Alex</option>
              </select>
              <button type="submit">MAKE APPOINTMENT</button>
            </form>
          </div>
        </div>
      </section>
      <footer className="footer">
        <div className="container">
          <div className="footer-wrapper">
            <div className="footer-column contact-us">
              <h4>Contact Us</h4>
              <p>☎ +234 80176 432</p>
              <p></p>
              <p>✉ Quickcutshop@gmail.com</p>
                <div className="social-icons">
                  <span className="icon"><FaFacebook /></span>
                  <span className="icon"><FaInstagram /></span>
                  <span className="icon"><FaEnvelope /></span>
                </div>

            </div>
            <div className="footer-column days">
              <h4>Days</h4>
              <p>Monday</p>
              <p>Tuesday</p>
              <p>Wednesday</p>
              <p>Thursday</p>
              <p>Friday</p>
              <p>Weekend</p>
            </div>
            <div className="footer-column times">
              <h4>Time</h4>
              <p>9:00AM - 20:00PM</p>
              <p>9:00AM - 20:00PM</p>
              <p>9:00AM - 20:00PM</p>
              <p>9:00AM - 20:00PM</p>
              <p>9:00AM - 20:00PM</p>
              <p>9:00AM - 20:00PM</p>
            </div>
            <div className="footer-column subscribe">
              <h4>Subscribe</h4>
              <p>Subscribe now to unlock exclusive offers</p>
              <form>
                <input type="email" placeholder="Your email" />
                <button type="submit">Subscribe</button>
              </form>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Fourth;