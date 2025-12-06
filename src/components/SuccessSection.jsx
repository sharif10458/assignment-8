import { useState, useEffect, useRef } from 'react';
import iconDoctors from '../assets/icon-doctors.png';
import iconReviews from '../assets/icon-reviews.png';
import iconPatients from '../assets/icon-patients.png';
import iconStaffs from '../assets/icon-staffs.png';

const SuccessSection = () => {
  const [counts, setCounts] = useState({
    doctors: 0,
    reviews: 0,
    patients: 0,
    staffs: 0
  });
  
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);


  const finalValues = {
    doctors: 199,
    reviews: 467,
    patients: 1900,
    staffs: 300
  };

 
  const animateCounter = (key, target) => {
    const duration = 2000; 
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCounts(prev => ({ ...prev, [key]: target }));
        clearInterval(timer);
      } else {
        setCounts(prev => ({ ...prev, [key]: Math.floor(current) }));
      }
    }, duration / steps);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCounter('doctors', finalValues.doctors);
          animateCounter('reviews', finalValues.reviews);
          animateCounter('patients', finalValues.patients);
          animateCounter('staffs', finalValues.staffs);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [hasAnimated]);

  const cards = [
    { 
      icon: iconDoctors, 
      count: counts.doctors, 
      label: 'Total Doctors',
      color: '#dbeafe'
    },
    { 
      icon: iconReviews, 
      count: counts.reviews, 
      label: 'Total Reviews',
      color: '#fef3c7'
    },
    { 
      icon: iconPatients, 
      count: counts.patients, 
      label: 'Patients',
      color: '#fce7f3'
    },
    { 
      icon: iconStaffs, 
      count: counts.staffs, 
      label: 'Total Stuffs',
      color: '#dcfce7'
    }
  ];

  return (
    <div 
      ref={sectionRef}
      style={{ 
        backgroundColor: '#f3f4f6', 
        padding: '80px 20px' 
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {}
        <h2 style={{
          fontSize: '42px',
          fontWeight: 'bold',
          color: '#111827',
          textAlign: 'center',
          marginBottom: '16px'
        }}>
          We Provide Best Medical Services
        </h2>

        {}
        <p style={{
          fontSize: '16px',
          color: '#6b7280',
          textAlign: 'center',
          marginBottom: '60px',
          maxWidth: '900px',
          margin: '0 auto 60px'
        }}>
          Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.
        </p>

        {}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '30px'
        }}>
          {cards.map((card, index) => (
            <div 
              key={index}
              style={{
                backgroundColor: 'white',
                padding: '40px 30px',
                borderRadius: '15px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                textAlign: 'center',
                transition: 'transform 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              {}
              <div style={{
                width: '80px',
                height: '80px',
                margin: '0 auto 24px',
                backgroundColor: card.color,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img 
                  src={card.icon} 
                  alt={card.label}
                  style={{
                    width: '45px',
                    height: '45px',
                    objectFit: 'contain'
                  }}
                />
              </div>

              {}
              <h3 style={{
                fontSize: '48px',
                fontWeight: 'bold',
                color: '#111827',
                marginBottom: '12px',
                fontFamily: 'monospace'
              }}>
                {card.count}+
              </h3>

              {}
              <p style={{
                fontSize: '16px',
                color: '#6b7280',
                fontWeight: '500'
              }}>
                {card.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default SuccessSection;