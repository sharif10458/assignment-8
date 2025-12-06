import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { doctorsData } from '../data/doctors';

const DoctorsSection = () => {
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();
  
  const displayedDoctors = showAll ? doctorsData : doctorsData.slice(0, 6);

  const handleViewDetails = (id) => {
    navigate(`/doctor/${id}`);
  };

  return (
    <div style={{ padding: '80px 20px', backgroundColor: '#f9fafb' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {}
        <h2 style={{
          fontSize: '42px',
          fontWeight: 'bold',
          color: '#111827',
          textAlign: 'center',
          marginBottom: '16px'
        }}>
          Our Best Doctors
        </h2>

        {}
        <p style={{
          fontSize: '16px',
          color: '#6b7280',
          textAlign: 'center',
          marginBottom: '60px',
          maxWidth: '800px',
          margin: '0 auto 60px',
          lineHeight: '1.6'
        }}>
          Our platform connects you with verified, experienced doctors across various specialities — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
        </p>

        {}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '30px',
          marginBottom: '50px'
        }}>
          {displayedDoctors.map((doctor) => (
            <div key={doctor.id} style={{
              backgroundColor: 'white',
              borderRadius: '15px',
              overflow: 'hidden',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s'
            }}>
              {}
              <div style={{
                width: '100%',
                height: '250px',
                backgroundColor: 'white',
                overflow: 'hidden',
                padding: '20px' 
              }}>
                <img 
                  src={doctor.image} 
                  alt={doctor.name}
                  style={{
                    width: '100%',
                    height: '100%',
                     objectFit: 'contain',
                    borderRadius: '10px'
                  }}
                />
              </div>

              {}
              <div style={{ padding: '20px' }}>
                
                {}
                <div style={{
                  display: 'flex',
                  gap: '10px',
                  marginBottom: '16px'
                }}>
                  <span style={{
                    backgroundColor: '#d1fae5',
                    color: '#065f46',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>Available</span>
                  <span style={{
                    backgroundColor: '#dbeafe',
                    color: '#1e40af',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>{doctor.experience}</span>
                </div>

                <h3 style={{
                  fontSize: '20px',
                  fontWeight: 'bold',
                  color: '#111827',
                  marginBottom: '8px'
                }}>{doctor.name}</h3>
                
                <p style={{
                  fontSize: '14px',
                  color: '#6b7280',
                  marginBottom: '12px'
                }}>{doctor.education}</p>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '16px',
                  paddingBottom: '16px',
                  borderBottom: '1px solid #e5e7eb'
                }}>
                  <span style={{
                    fontSize: '16px',
                    color: '#374151'
                  }}>🩺</span>
                  <span style={{
                    fontSize: '14px',
                    color: '#111827',
                    fontWeight: '500'
                  }}>Reg No: {doctor.regNo}</span>
                </div>

                <button 
                  onClick={() => handleViewDetails(doctor.id)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    backgroundColor: 'white',
                    color: '#2563eb',
                    border: '2px solid #2563eb',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = '#2563eb';
                    e.target.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'white';
                    e.target.style.color = '#2563eb';
                  }}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {}
        {!showAll && (
          <div style={{ textAlign: 'center' }}>
            <button 
              onClick={() => setShowAll(true)}
              style={{
                backgroundColor: '#2563eb',
                color: 'white',
                padding: '15px 40px',
                fontSize: '16px',
                fontWeight: '600',
                border: 'none',
                borderRadius: '50px',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
              }}
            >
              View All Doctors
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorsSection;