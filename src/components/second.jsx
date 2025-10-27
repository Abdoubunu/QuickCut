import React, { useEffect } from 'react';
import './second.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaCut, FaGem  } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const Second = () => {
  useEffect(() => {
    gsap.fromTo('.services .service-card', 
      { opacity: 0, y: 50, scale: 0.95 }, 
      { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        duration: 1, 
        ease: 'power3.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.services',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    gsap.fromTo('.testimonials .testimonial-card', 
      { opacity: 0, y: 50, scale: 0.95 }, 
      { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        duration: 1, 
        ease: 'power3.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.testimonials',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    gsap.fromTo('.packages .package-card', 
      { opacity: 0, y: 50, scale: 0.95 }, 
      { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        duration: 1.2, 
        ease: 'power4.out',
        stagger: 0.3,
        scrollTrigger: {
          trigger: '.packages',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  return (
    <div>
      <section className="services" id='offers'>
        <div className="container">
          <p className="section-subtitle">WHAT WE OFFERING</p>
          <h2>Services Designed to Keep you Looking Sharp</h2>
          <div className="service-cards">
            <div className="service-card">
              <img src="/cut.jpg" alt="Cut" />
              <h3>Cut</h3>
            </div>
            <div className="service-card">
              <img src="/wash.jpg" alt="Hair Wash" />
              <h3>Hair Wash</h3>
            </div>
            <div className="service-card">
              <img src="/trim.jpg" alt="Trim" />
              <h3>Trim</h3>
            </div>
          </div>
        </div>
      </section>
      <section className="testimonials" id='testimonials'>
        <div className="container">
          <p className="section-subtitle">TESTIMONIAL</p>
          <h2>What Our Clients Say</h2>
          <div className="testimonial-cards">
            <div className="testimonial-card">
              <img src="/man1.jpg" alt="Carl Johnson" />
              <h3>Carl Johnson</h3>
              <p>Business owner</p>
              <div className="stars">★★★★★</div>
              <p>"I've been getting my cuts here for a year, and every time they deliver clean fades, great service, and the barbers know what they're doing."</p>
            </div>
            <div className="testimonial-card">
              <img src="/man3.jpg" alt="Wayne Trisha" />
              <h3>Wayne Trisha</h3>
              <p>Project Manager</p>
              <div className="stars">★★★★★</div>
              <p>"These guys are the real deal, skilled, friendly and consistent."</p>
            </div>
            <div className="testimonial-card">
              <img src="/man2.jpg" alt="Carl Johnson" />
              <h3>Carl Johnson</h3>
              <p>Business owner</p>
              <div className="stars">★★★★★</div>
              <p>"I've been getting my cuts here for a year, and every time they deliver clean fades, great service, and the barbers know what they're doing."</p>
            </div>
            <div className="testimonial-card">
              <img src="/man4.jpg" alt="Wayne Trisha" />
              <h3>Wayne Trisha</h3>
              <p>Project Manager</p>
              <div className="stars">★★★★★</div>
              <p>"These guys are the real deal, skilled, friendly and consistent."</p>
            </div>
          </div>
        </div>
      </section>
      <section className="packages">
        <div className="container">
          <p className="section-subtitle">PRICING PLAN</p>
          <h2>Affordable Grooming Packages Tailored for You</h2>
          <div className="package-cards">
            <div className="package-card regular">
              <div className="icon"><FaCut /></div>
              <h3>Regular package</h3>
              <div className="package-item">
                <span className="service">Kid's Haircut</span>
                <span className="price">N2500</span>
              </div>
              <div className="package-item">
                <span className="service">Scissor Cut</span>
                <span className="price">N4000</span>
              </div>
              <div className="package-item">
                <span className="service">Beard Trim</span>
                <span className="price">N4000</span>
              </div>
              <div className="package-item">
                <span className="service">Buzz Cut</span>
                <span className="price">N5000</span>
              </div>
            </div>
            <div className="package-card premium">
              <div className="icon"><FaGem /></div>

              <h3>Premium package</h3>
              <div className="package-item">
                <span className="service">Fade Haircut</span>
                <span className="price">N10000</span>
              </div>
              <div className="package-item">
                <span className="service">Line Up</span>
                <span className="price">N15000</span>
              </div>
              <div className="package-item">
                <span className="service">Hot Towel Shave</span>
                <span className="price">N30000</span>
              </div>
              <div className="package-item">
                <span className="service">Classic Haircut</span>
                <span className="price">N50000</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Second;