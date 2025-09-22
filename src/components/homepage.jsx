import React, { useState, useEffect, useRef } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaFacebook, FaInstagram, FaLinkedin, FaPinterest, FaTiktok, FaXTwitter, FaYoutube } from "react-icons/fa6";
import yourVideo from '../assets/videos/nova.mp4';
import fcard1 from'../assets/videos/fcard1.mp4';
import fcard2 from'../assets/videos/fcard2.mp4';
import fcard3 from'../assets/videos/fcard3.mp4';
import '../components/ForgotPassword';
import logo from '../assets/nova_logo.png';
import bg4 from "../assets/bg/bg4.jpg";
import editorialsImg from '../assets/prefooter/EDITOR.jpg';
import eventsImg from '../assets/prefooter/EVENT.jpg';
import animationImg from '../assets/prefooter/ANIMETION.png';
import lookbooksImg from '../assets/prefooter/LOOKBOOKS.jpg';
import musicvideosImg from '../assets/prefooter/VIDEO.png';
import documentariesImg from '../assets/prefooter/DOCUMENT.jpg';
import behindScenesImg from '../assets/prefooter/BEHINDTHESECNE.jpg';
import fashionImg from '../assets/prefooter/FASION.jpg';
import interviewImg from '../assets/prefooter/INTERVIEW.jpg';
import shortfilmImg from '../assets/prefooter/SHOTFILM.jpg';
// Categories for image slider
const categories = [
  { title: 'Editorials', img: editorialsImg },
  { title: 'Events', img: eventsImg },
  { title: 'Animation', img: animationImg },
  { title: 'Lookbooks', img: lookbooksImg },
  { title: 'Music Videos', img: musicvideosImg },
  { title: 'Documentaries', img: documentariesImg },
  { title: 'Behind the Scenes', img: behindScenesImg },
  { title: 'Fashion', img: fashionImg },
  { title: 'Interviews', img: interviewImg },
  { title: 'Short Films', img: shortfilmImg }
];

// Main component
const NovaFilmIndustry = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const highlightLink = (el) => {
    document.querySelectorAll('nav a').forEach((l) => (l.style.color = 'white'));
    el.style.color = '#00ffcc';
  };

  const spotlightRef = useRef(null);

  useEffect(() => {
    const spotlight = spotlightRef.current;
    const moveSpotlight = (e) => {
      const { clientX, clientY } = e;
      if (spotlight) {
        spotlight.style.background = `
          radial-gradient(
            circle at ${clientX}px ${clientY}px,
            rgba(255, 255, 255, 0.08),
            transparent 160px
          )
        `;
      }
    };

    document.addEventListener('mousemove', moveSpotlight);
    return () => document.removeEventListener('mousemove', moveSpotlight);
  }, []);
  

  return (
    <div style={{ backgroundColor: '#000000ff', color: 'white', fontFamily: 'Arial, sans-serif' }}>
      {/* Spotlight effect */}
      <div
        ref={spotlightRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '200vw',
          height: '200vh',
          pointerEvents: 'none',
          zIndex: 2,
          mixBlendMode: 'screen',
          transition: 'background 0.1s ease',
        }}
      />

      {/* Header */}
      <header
        style={{
          backgroundColor: '#000000ff',
          color: '#fff',
          padding: '1px,20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
        }}
      >
  {/* Logo */}
  <div style={{ display: 'flex', alignItems: 'center' }}>
    <img
      src={logo}
      alt="Nova Film Logo"  
      style={{
        height: 100,
        width: 100,
        borderRadius: '50%',
      }}
    />
  </div>

  {/* Navigation + Login */}
  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
    {/* Navigation */}
   <nav style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
  {['home', 'talents',  'about', 'team', 'testimonials', 'contact', 'login'].map((id) => (
    <a
      key={id}
      href={`#${id}`}
      style={{
        fontWeight: 600,
        color: 'white',
        textDecoration: 'none',
        fontSize: '16px',
        transition: 'color 0.3s',
      }}
      onMouseOver={(e) => (e.currentTarget.style.color = '#00ffcc')}
      onMouseOut={(e) => (e.currentTarget.style.color = 'white')}
    >
      {id === 'testimonials' ? 'Reviews' : id.charAt(0).toUpperCase() + id.slice(1)}
    </a>
  ))}

  {/* Dashboard link goes to separate route/page */}
  <a
    href="/dashboard"
    style={{
      fontWeight: 500,
      color: 'white',
      textDecoration: 'none',
      fontSize: '16px',
      transition: 'color 0.3s',
    }}
    onMouseOver={(e) => (e.currentTarget.style.color = '#00ffcc')}
    onMouseOut={(e) => (e.currentTarget.style.color = 'white')}
  >
    Dashboard
  </a>
</nav>
<a
  href="/gallery"
  style={{
    fontWeight: 500,
    color: 'white',
    textDecoration: 'none',
    fontSize: '16px',
    transition: 'color 0.3s',
  }}
  onMouseOver={(e) => (e.currentTarget.style.color = '#00ffcc')}
  onMouseOut={(e) => (e.currentTarget.style.color = 'white')}
>
  Gallery
</a>

    

    {/* Login Button */}
    
  </div>
</header>

  
      {/* Hero */}
      <div style={{ position: 'relative', width: '100vw', height: '120vh', overflow: 'hidden' }}>
      {/* Video Section */}
      <video 
              style={{
  position: 'absolute',
  top: '35%',              // perfectly center vertically
  left: '50%',             // perfectly center horizontally
  transform: 'translate(-50%, -50%)',
  width: '65%',            // responsive size
  height: '65%',
  border: '8px solid #fff', // single clear border
  borderRadius: '1px',    // rounded edges
  overflow: 'hidden',      // keeps video inside border
  objectFit: 'cover',      // keeps aspect ratio

}}
        autoPlay 
        loop 
        muted
      >
        <source src={yourVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

    </div>
      <section id="home" style={{
        height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center',
        textAlign: 'center', background: `url('https://images.unsplash.com/photo-1524985069026-dd778a71c7b4') center center / cover`,
        color: 'white', padding: '0 20px'
      }}>
        <div data-aos="fade-up">
          <h1 style={{ fontSize: '4.5rem', fontWeight: 'bold', marginBottom: '20px' }}>From the industry...</h1>
          <h1 style={{ fontSize: '4.5rem', fontWeight: 'bold', marginBottom: '20px' }}>For the industry...</h1> 
          <h1 style={{ fontSize: '4.5rem', fontWeight: 'bold', marginBottom: '20px' }}>Explore the Word of Cinema....</h1> 
          <p style={{ fontSize: '1.2rem', color: '#ccc', maxWidth: '600px', margin: '0 auto 30px' }}>
            Connect with directors, actors, crew, and shooting locations. Your film journey starts here.
          </p>
 

<div
  style={{
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
   
  }}
>
  <a
    href="#talents"
    style={{
      padding: '14px 28px',
      background: 'rgba(0, 0, 0, 0.6)',
      color: '#fff',
      borderRadius: '40px',
      fontSize: '1rem',
      fontWeight: 'bold',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      boxShadow: '0 0 12px rgba(144, 0, 255, 0.4)',
      backdropFilter: 'blur(4px)',
      transition: '0.3s ease all',
      textDecoration: 'none'
    }}
    onMouseOver={(e) =>
      (e.currentTarget.style.boxShadow = '0 0 18px rgba(186, 103, 255, 0.7)')
    }
    onMouseOut={(e) =>
      (e.currentTarget.style.boxShadow = '0 0 12px rgba(144, 0, 255, 0.4)')
    }
  >
    Browse Talents
  </a>
  <a
    href="#contact"
    style={{
      padding: '14px 28px',
      background: 'rgba(0, 0, 0, 0.6)',
      color: '#fff',
      borderRadius: '40px',
      fontSize: '1rem',
      fontWeight: 'bold',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      boxShadow: '0 0 12px rgba(144, 0, 255, 0.4)',
      backdropFilter: 'blur(4px)',
      transition: '0.3s ease all',
      textDecoration: 'none'
    }}
    onMouseOver={(e) =>
      (e.currentTarget.style.boxShadow = '0 0 18px rgba(186, 103, 255, 0.7)')
    }
    onMouseOut={(e) =>
      (e.currentTarget.style.boxShadow = '0 0 12px rgba(144, 0, 255, 0.4)')
    }
  >
    Get in Touch
  </a>
</div>
 </div>
      </section>
    <section style={{
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',  // Two columns
  gap: '2rem',
  padding: '3rem',
  backgroundColor: '#000',
  color: 'white'
}}>
  {/* Feature Card 1: Zeno */}
  <div style={{
    background: 'transparent',
    padding: '1rem',
    position: 'relative',
    borderRadius: '12px',
    boxShadow: '0 10px 15px rgba(10, 255, 243, 1)',
    transition: 'all 0.3s ease'
  }} 
    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'} // Reset glow
  >
    <div style={{
      position: 'relative',
      width: '100%',
      height: '300px',
      borderRadius: '12px',
      overflow: 'hidden',
      marginBottom: '1rem',
      transition: 'transform 0.4s ease'
    }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.03)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'} >
      <video style={{
        position: 'absolute',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        borderRadius: '12px'
      }} autoPlay loop muted>
       <source src={fcard1} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div style={{
        position: 'absolute',
        top: '10px',
        right: '10px',
        background: 'rgba(7, 238, 255, 1)',
        padding: '6px 12px',
        borderRadius: '20px',
        color: 'white',
        fontSize: '0.8rem'
      }}>
       
      </div>
      
    </div>
    <h2>NOVA</h2>
    <p>The future of filmmaking isn't just a vision—it's a collaboration of ideas, technologies, and dreams working together to create something extraordinary."</p>  
</div>

  {/* Feature Card 2: Zeno Certified */}
  <div style={{
    background: 'transparent',
    padding: '1rem',
    position: 'relative',
    borderRadius: '12px',
    boxShadow: '0 10px 15px rgba(2, 250, 250, 1)',
    transition: 'all 0.3s ease'
  }} 
     onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
  >
    <div style={{
      position: 'relative',
      width: '100%',
      height: '300px',
      borderRadius: '12px',
      overflow: 'hidden',
      marginBottom: '1rem',
      transition: 'transform 0.4s ease'
    }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.03)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'} >
      <video style={{
        position: 'absolute',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        borderRadius: '12px'
      }} autoPlay loop muted>
        <source src={fcard2} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div style={{
        position: 'absolute',
        top: '10px',
        right: '10px',
        background: 'rgba(0, 255, 221, 0.9)',
        padding: '6px 12px',
        borderRadius: '20px',
        color: 'white',
        fontSize: '0.8rem'
      }}>
      </div>
      
    </div>
    <h2>Creating Beyond Boundaries</h2>
    <p>We don't just create films, we create worlds. The boundaries of storytelling are limitless when we collaborate with the brightest minds in the industry.</p>
  </div>

  {/* Add similar code for cards 3 and 4 */}
</section>

    {/* Categories */}
<SectionTitle id="talents" text="Featured Categories" />
<section
  style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    padding: '2rem',
    backdropFilter: 'blur(10px)',
    background: 'linear-gradient(135deg, rgba(255,255,255,0.02), rgba(255,255,255,0.05))',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '24px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
    margin: '2rem auto',
    maxWidth: '1200px'
  }}
>
  {[
    ['Actors', 'Leading men and women ready for your vision.'],
    ['Directors', 'Creative minds behind every great story.'],
    ['Writers', 'Stories that move the audience and win hearts.'],
    ['Cameramen', 'Experts in visual storytelling.'],
    ['Editors', 'Perfecting every frame.'],
    ['Makeup Artists', 'Crafting on-screen magic.'],
    ['Stylists', 'Looks that define scenes.'],
    ['Producers', 'Powering projects to reality.']
  ].map(([title, desc]) => (
    <div
      key={title}
      data-aos="zoom-in"
      style={{
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '20px',
        padding: '1.5rem',
        textAlign: 'center',
        boxShadow: '0 0 20px rgba(144, 0, 255, 0.2)',
        backdropFilter: 'blur(6px)',
        transition: 'all 0.3s ease-in-out',
        color: '#fff',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 0 30px rgba(9, 238, 226, 0.96)';
        e.currentTarget.style.transform = 'translateY(-6px) scale(1.02)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 0 20px rgba(98, 232, 241, 0.6)';
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
      }}
    >
      <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#f0f0f0' }}>{title}</h3>
      <p style={{ fontSize: '0.95rem', color: '#ccc' }}>{desc}</p>
    </div>
  ))}
</section>


      {/* About */}
      <SectionTitle id="about" text="About Nova Film Industry" />
      <section data-aos="fade-up" style={sectionPadding}>
        <p style={textBlock}>
          Nova Film Industry is a platform crafted for filmmakers, actors, and cinema enthusiasts. Whether you're a fresh face or a seasoned professional, this platform helps you showcase your profile, find collaborators, and manage bookings.
        </p>
      </section>

      {/* Team */}
      <SectionTitle id="team" text="Our Team" />
      <section style={gridSectionStyle}>
        {[
          ['vijayan', 'Creative Director'],
          ['shan ', 'Project Manager'],
          ['Aarthi P.', 'Media Strategist']
        ].map(([name, role]) => (
          <div key={name} data-aos="fade-up" style={cardStyle}>
            <img src="https://via.placeholder.com/120" alt={name} style={teamImageStyle} />
            <h4 style={cardTitle}>{name}</h4>
            <p style={cardDesc}>{role}</p>
          </div>
        ))}
      </section>

      {/* Contact */}
      <SectionTitle id="contact" text="Contact Us" />
      <section data-aos="fade-up" style={sectionPadding}>
        <form style={{ maxWidth: '600px', margin: '0 auto' }}>
          <input type="text" placeholder="Your Name" required style={inputStyle} />
          <input type="email" placeholder="Your Email" required style={inputStyle} />
          <textarea placeholder="Your Message" rows="5" required style={inputStyle}></textarea>
          <button type="submit" style={submitBtn}>Send Message</button>
        </form>
      </section>

    {/* Login */}
<SectionTitle id="login" text="Login" />
<section
  data-aos="fade-up"
  style={{
    ...sectionPadding,
    background: '#111',
    maxWidth: 500,
    margin: '60px auto',
    borderRadius: '10px',
    padding: '40px',
  }}
>
  <h3 style={{ textAlign: 'center', marginBottom: 20 }}>Login to Your Account</h3>
  <input type="text" placeholder="Username or Email" required style={inputStyle} />
  <input type="password" placeholder="Password" required style={inputStyle} />
  <button type="submit" style={submitBtn}>Login</button>

  <p style={{ marginTop: 20, textAlign: 'center', color: '#ccc' }}>
    Don't have an account?{' '}
    <span
      style={{ color: 'rgba(0, 255, 200, 1)', cursor: 'pointer' }}
      onClick={() => window.location.href = '../signup'}
    >
      Register
    </span>
    
  </p>
   <p style={{ marginTop: 20, textAlign: 'center', color: '#ccc' }}>
    Click to Reset the? {' '}
    <span
      style={{ color: 'rgba(0, 255, 200, 1)', cursor: 'pointer' }}
      onClick={() => window.location.href = '../ForgotPassword'}
    >
      
      Forgot Password
    </span>
    
  </p>
</section>

{/* Footer Slider */}
{/* Footer Slider */}
<div
  style={{
  position: "relative",
    backgroundImage: `url(${bg4})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    padding: "60px 0",
    overflow: "hidden",
  }}
>
  {/* Transparent Overlay */}
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "rgba(0, 0, 0, 0)", // 60% dark transparent overlay
      backdropFilter: "blur(0px)", // Glass-like effect
    }}
  />

  {['right', 'left'].map((dir, idx) => (
    <div
      key={dir}
      style={{
        display: 'flex',
        animation: `scroll-${dir} 20s linear infinite`,
        gap: '30px',
        padding: dir === 'right' ? '0 0 0 100%' : '0 100% 0 0',
        marginTop: idx ? '40px' : '0'
      }}
    >
      {categories.map((cat, i) => (
        <div
          key={i}
          style={{
            minWidth: '160px',
            textAlign: 'center'
          }}
        >
          <img
            src={cat.img}
            alt={cat.title}
            loading="lazy"
            style={{
              borderRadius: '12px',
              width: '100%',
              height: '140px',
              objectFit: 'cover'
            }}
          />
          <h3
            style={{
              color: 'white',
              fontWeight: 250,
              fontSize: '0.95rem',
              marginTop: '8px'
            }}
          >
            {cat.title}
          </h3>
        </div>
      ))}
    </div>
  ))}

  {/* Scroll animations */}
  <style jsx>{`
    @keyframes scroll-right {
      0% { transform: translateX(0); }
      100% { transform: translateX(-100%); }
    }
    @keyframes scroll-left {
      0% { transform: translateX(0); }
      100% { transform: translateX(100%); }
    }
  `}</style>
</div>

<div
      
  style={{
    textAlign: "center",
    padding: "2rem 1rem",
    
    backgroundSize: "cover",       // makes image fill the box
    backgroundPosition: "center",  // centers the image
    backgroundRepeat: "no-repeat", // prevents tiling
  }}
>
  <h2
    style={{
      fontSize: "1.5rem",
      marginBottom: "1rem",
      color: "#fff",
      letterSpacing: "2px",
    }}
  >
    SOCIAL
  </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "2rem",
          fontSize: "2rem",
        }}
      >
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
          style={{ color: "#fff", transition: "0.3s" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#00ffff")}
          onMouseLeave={e => (e.currentTarget.style.color = "#fff")}
        >
          <FaFacebook />
        </a>

        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
          style={{ color: "#fff", transition: "0.3s" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#00ffff")}
          onMouseLeave={e => (e.currentTarget.style.color = "#fff")}
        >
          <FaInstagram />
        </a>

        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
          style={{ color: "#fff", transition: "0.3s" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#00ffff")}
          onMouseLeave={e => (e.currentTarget.style.color = "#fff")}
        >
          <FaLinkedin />
        </a>

        <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer"
          style={{ color: "#fff", transition: "0.3s" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#00ffff")}
          onMouseLeave={e => (e.currentTarget.style.color = "#fff")}
        >
          <FaPinterest />
        </a>

        <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer"
          style={{ color: "#fff", transition: "0.3s" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#00ffff")}
          onMouseLeave={e => (e.currentTarget.style.color = "#fff")}
        >
          <FaTiktok />
        </a>

        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
          style={{ color: "#fff", transition: "0.3s" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#00ffff")}
          onMouseLeave={e => (e.currentTarget.style.color = "#fff")}
        >
          <FaXTwitter />
        </a>

        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
          style={{ color: "#fff", transition: "0.3s" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#00ffff")}
          onMouseLeave={e => (e.currentTarget.style.color = "#fff")}
        >
          <FaYoutube />
        </a>
      </div>
    </div>

{/* Footer Text */}
<footer style={{ background: '#000', textAlign: 'center', padding: '40px', fontSize: '0.9rem', color: '#777' }}>
  &copy; {new Date().getFullYear()} Nova Film Industry. All rights reserved.
</footer>

<style>{`
  @keyframes scroll-right { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
  @keyframes scroll-left { 0% { transform: translateX(100%); } 100% { transform: translateX(-100%); } }
`}</style>
</div>

  );
};
// Styles
const btnStyle = {
  padding: '14px 28px', background: 'black', color: '#00ffcc', borderRadius: '40px',
  fontSize: '1rem', fontWeight: 'bold', border: '2px solid #00ffcc', textDecoration: 'none',
  transition: 'all 0.3s ease'
};
const gridSectionStyle = {
  padding: '60px 40px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: '30px'
};
const sectionPadding = { padding: '60px 40px' };
const cardStyle = {
  background: '#1a1a1a', padding: '30px', borderRadius: '12px', transition: 'transform 0.3s',
  textAlign: 'center'
};
const cardTitle = { fontSize: '1.2rem', marginBottom: '10px', color: 'white' };
const cardDesc = { color: '#aaa', fontSize: '0.95rem' };
const inputStyle = {
  width: '100%', padding: '15px', marginBottom: '20px', border: 'none',
  borderRadius: '8px', background: '#423e3eff', color: '#05f8d0ff', fontSize: '1rem'
};
const submitBtn = {
  padding: '12px 30px', background: '#14e7b9ff', color: '#000000ff',
  border: 'none', borderRadius: '8px', fontSize: '1rem', cursor: 'pointer'
};
const textBlock = {
  maxWidth: '800px', margin: 'auto', color: '#ccc', fontSize: '1.1rem', lineHeight: 1.6
};
const teamImageStyle = {
  width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', marginBottom: '15px'
};

// Section Title component
const SectionTitle = ({ id, text }) => (
  <h2 id={id} style={{
    textAlign: 'center', fontSize: '2.5rem',
    fontWeight: 700, margin: '80px 0 30px'
  }}>{text}</h2>
);
{/* Footer */}
      <footer
        style={{
          background: "#000",
          textAlign: "center",
          padding: 40,
          fontSize: "0.9rem",
          color: "#777",

        }}

      >

        &copy; {new Date().getFullYear()} Nova Film Industry. All rights reserved.
      </footer>
export default NovaFilmIndustry;
