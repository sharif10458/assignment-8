import doctorImage from '../assets/doctor-banner.jpg';

const Banner = () => {
  return (
    <div style={{ padding: '40px 20px', backgroundColor: '#f3f4f6' }}>
      {}
      <div style={{
        backgroundColor: '#e5e7eb',
        border: '2px solid white',
        borderRadius: '20px',
        padding: '60px 40px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        
        {}
        <h1 style={{
          fontSize: '48px',
          fontWeight: 'bold',
          color: '#111827',
          textAlign: 'center',
          marginBottom: '20px',
          lineHeight: '1.2'
        }}>
          Dependable Care, Backed by Trusted<br />Professionals.
        </h1>

        {}
        <p style={{
          fontSize: '16px',
          color: '#4b5563',
          textAlign: 'center',
          marginBottom: '40px',
          maxWidth: '800px',
          margin: '0 auto 40px',
          lineHeight: '1.6'
        }}>
          Our platform connects you with verified, experienced doctors across various specialities — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
        </p>

        {}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '60px'
        }}>
          <input 
            type="text" 
            placeholder="Search any doctor..."
            style={{
              width: '500px',
              padding: '15px 20px',
              fontSize: '16px',
              border: '1px solid #d1d5db',
              borderRadius: '50px',
              outline: 'none'
            }}
          />
          <button style={{
            backgroundColor: '#2563eb',
            color: 'white',
            padding: '15px 30px',
            fontSize: '16px',
            fontWeight: '600',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer'
          }}>
            Search Now
          </button>
        </div>

        {}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '30px',
          flexWrap: 'wrap'
        }}>
          <img 
            src={doctorImage} 
            alt="Doctor 1" 
            style={{
              width: '350px',
              height: '250px',
              objectFit: 'cover',
              borderRadius: '15px',
              border: '3px solid white'
            }}
          />
          <img 
            src={doctorImage} 
            alt="Doctor 2" 
            style={{
              width: '350px',
              height: '250px',
              objectFit: 'cover',
              borderRadius: '15px',
              border: '3px solid white'
            }}
          />
        </div>

      </div>
    </div>
  );
};

export default Banner;