import React, { useEffect } from 'react';
import './third.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Third = () => {
  useEffect(() => {
    gsap.fromTo('.video-section .overlay-content', 
      { opacity: 0, y: 50 }, 
      { 
        opacity: 1, 
        y: 0,
        duration: 1.5, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.video-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    gsap.fromTo('.portfolio .portfolio-card', 
      { opacity: 0, y: 50, scale: 0.95 }, 
      { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        duration: 1, 
        ease: 'power3.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.portfolio',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    gsap.fromTo('.team .team-card', 
      { opacity: 0, y: 50, scale: 0.95 }, 
      { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        duration: 1, 
        ease: 'power3.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.team',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  return (
    <div>
      <section className="video-section">
        <video autoPlay muted loop playsInline className="background-video">
          <source src="/vid.mp4" type="video/mp4" />
        </video>
        <div className="overlay"></div>
        <div className="overlay-content">
        </div>
      </section>
      <section className="portfolio" id='styles'>
        <div className="container">
          <p className="section-subtitle">PORTFOLIO</p>
          <h2>Our Craftsmanship in Every Cut</h2>
          <p className="subtitle">Take a look at some of our finest grooming work precision, style, and personality captured in every haircut.</p>
          <button className="explore-btn">Explore all Hairstyle Styles</button>
          <div className="portfolio-cards">
            <div className="portfolio-card">
              <img src="/sharp.jpg" alt="Sharp Fade Masterpiece" />
              <p>Sharp Fade Masterpiece</p>
            </div>
            <div className="portfolio-card">
              <img src="/sculp.jpg" alt="Modern Beard Sculpting" />
              <p>Modern Beard Sculpting</p>
            </div>
            <div className="portfolio-card">
              <img src="/classic.jpg" alt="Classic Gentleman's Cut" />
              <p>Classic Gentleman's Cut</p>
            </div>
          </div>
        </div>
      </section>
      <section className="team">
        <div className="container">
          <p className="section-subtitle">MEET THE EXPERTS</p>
          <h2>Skilled Barbers Crafting Your Perfect Look.</h2>
          <div className="team-cards">
            <div className="team-card">
              <img src="/man2.jpg" alt="Eddie Murphy" />
              <h3>Eddie Murphy</h3>
              <p>Master Barber</p>
              <div className="icon">🟢</div>
            </div>
            <div className="team-card">
              <img src="/man3.jpg" alt="Jason Matty" />
              <h3>Jason Matty</h3>
              <p>Master Barber</p>
              <div className="icon">🟢</div>
            </div>
            <div className="team-card">
              <img src="/man4.jpg" alt="Geremy Ding" />
              <h3>Geremy Ding</h3>
              <p>Master Barber</p>
              <div className="icon">🟢</div>
            </div>
            <div className="team-card">
              <img src="/man3.jpg" alt="Eddie Wilcox" />
              <h3>Eddie Wilcox</h3>
              <p>Master Barber</p>
              <div className="icon">🟢</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Third;