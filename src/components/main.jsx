import React, { useEffect } from 'react';
import './main.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Main = () => {
  useEffect(() => {
    gsap.fromTo('.hero-content', 
      { opacity: 0, y: 50 }, 
      { 
        opacity: 1, 
        y: 0, 
        duration: 1.5, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    gsap.fromTo('.confidence .text-part', 
      { opacity: 0, x: -50 }, 
      { 
        opacity: 1, 
        x: 0, 
        duration: 1, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.confidence',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
    gsap.fromTo('.confidence .image-part', 
      { opacity: 0, x: 50 }, 
      { 
        opacity: 1, 
        x: 0, 
        duration: 1, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.confidence',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    gsap.fromTo('.mastering .image-part', 
      { opacity: 0, x: -50 }, 
      { 
        opacity: 1, 
        x: 0, 
        duration: 1, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.mastering',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
    gsap.fromTo('.mastering .text-part', 
      { opacity: 0, x: 50 }, 
      { 
        opacity: 1, 
        x: 0, 
        duration: 1, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.mastering',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main>
      <section className="hero-section" id='hero-section'>
        <div className="overlay"></div>
        <div className="hero-content container">
          <div className="text-content">
            <h1>Experience The Art of Grooming With Precision & Style.</h1>
            <p>Where classic cuts meets modern style. Get sharp, clean grooming blended just for you.</p>
            <button 
              className="book-btn" 
              onClick={() => handleScrollTo('appointment-section')}
            >
              Book Appointment
            </button>
          </div>
        </div>
      </section>
      <section className="confidence" id='about'>
        <div className="container">
          <div className="content-wrapper">
            <div className="text-part">
              <p className="since">SINCE 2016</p>
              <h2>Crafting Confidence, One Cut at a Time.</h2>
              <p>At our barbershop, it's more than a haircut - it's an experience rooted in precision, style and tradition.</p>
              <p>With skilled barbers and a passion for grooming, we help you look sharp and feel your best everytime.</p>
              <ul className="checks">
                <li><span className="check">✓</span> Consistent high-quality grooming services.</li>
                <li><span className="check">✓</span> Trusted by hundreds of happy clients.</li>
                <li><span className="check">✓</span> Clean, comfortable and modern space.</li>
              </ul>
              <button 
                className="book-btn" 
                onClick={() => handleScrollTo('appointment-section')}
              >
                Book Appointment
              </button>
            </div>
            <div className="image-part">
              <img src="/barber.jpg" alt="Barber at work" id='imag' />
            </div>
          </div>
        </div>
      </section>
      <section className="mastering">
        <div className="container">
          <div className="content-wrapper">
            <div className="image-part">
              <img src="/client.jpg" alt="Barber and client" />
            </div>
            <div className="text-part">
              <p className="experience">9 YEAR OF EXPERIENCE</p>
              <h2>Mastering the Art of Grooming</h2>
              <p>With over 9 years in the barbing industry, we've perfected every cut, shave and style to deliver top-tier service that speaks for itself. Your look is in expert hands.</p>
              <p className="founder">Barber Founder</p>
              <p className="name">John Moses</p>
              <button 
                className="story-btn" 
                onClick={() => handleScrollTo('brand-story')}
              >
                Read our Brand's story
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Main;