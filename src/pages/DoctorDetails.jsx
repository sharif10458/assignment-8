import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doctorsData } from '../data/doctors';

const DoctorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const doctor = doctorsData.find(d => d.id === parseInt(id));
  

  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  if (!doctor) {
    return <div style={{ padding: '100px', textAlign: 'center' }}>Doctor not found</div>;
  }

  const handleBookAppointment = () => {
    const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const alreadyBooked = existingBookings.some(booking => booking.doctorId === doctor.id);
    
    if (alreadyBooked) {
      
      setToastMessage(`You have already booked an appointment with ${doctor.name}`);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
      return;
    }

    
    setToastMessage(`Booking appointment with ${doctor.name}...`);
    setShowToast(true);

   
    setTimeout(() => {
      existingBookings.push({
        doctorId: doctor.id,
        doctorName: doctor.name,
        education: doctor.education,
        speciality: doctor.speciality,
        fee: doctor.fee,
        bookedAt: new Date().toISOString()
      });
      
      localStorage.setItem('bookings', JSON.stringify(existingBookings));
      setToastMessage(`Appointment booked successfully with ${doctor.name}!`);
      

      setTimeout(() => {
        setShowToast(false);
        navigate('/my-bookings');
      }, 1500);
    }, 2500);
  };

  return (
    <div style={{ backgroundColor: '#f9fafb', minHeight: '100vh', padding: '40px 20px' }}>
      
      {}
      {showToast && (
        <div style={{
          position: 'fixed',
          top: '100px',
          right: '20px',
          backgroundColor: 'white',
          padding: '16px 24px',
          borderRadius: '10px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          zIndex: 9999,
          minWidth: '300px',
          animation: 'slideIn 0.3s ease-out'
        }}>
          <div style={{
            fontSize: '14px',
            color: '#111827',
            marginBottom: '8px',
            fontWeight: '500'
          }}>
            {toastMessage}
          </div>
          {}
          <div style={{
            width: '100%',
            height: '4px',
            backgroundColor: '#e5e7eb',
            borderRadius: '2px',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '100%',
              backgroundColor: '#2563eb',
              animation: 'progress 2.5s linear forwards'
            }}></div>
          </div>
        </div>
      )}

      {}
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(400px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes progress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>

      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        {}
        <div style={{
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: '15px',
          marginBottom: '30px',
          textAlign: 'center',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <h1 style={{
            fontSize: '36px',
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: '10px'
          }}>Doctor's Profile Details</h1>
          <p style={{
            fontSize: '16px',
            color: '#6b7280'
          }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros. Quis vitae tempus faucibus lapis imperdiet mattis donce dignissim volutpat.</p>
        </div>

        {}
        <div style={{
          backgroundColor: 'white',
          padding: '40px',
          borderRadius: '15px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <div style={{
            display: 'flex',
            gap: '40px',
            flexWrap: 'wrap'
          }}>
            {}
            <div>
              <img 
                src={doctor.image} 
                alt={doctor.name}
                style={{
                  width: '250px',
                  height: '300px',
                  objectFit: 'cover',
                  borderRadius: '15px',
                  backgroundColor: '#7dd3fc'
                }}
              />
            </div>

            {}
            <div style={{ flex: 1 }}>
              <h2 style={{
                fontSize: '32px',
                fontWeight: 'bold',
                color: '#111827',
                marginBottom: '10px'
              }}>{doctor.name}</h2>
              
              <p style={{
                fontSize: '16px',
                color: '#6b7280',
                marginBottom: '8px'
              }}><strong>MBBS, MD</strong></p>
              
              <p style={{
                fontSize: '16px',
                color: '#6b7280',
                marginBottom: '16px'
              }}>{doctor.education}</p>

              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                marginBottom: '24px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '18px' }}>📍</span>
                  <span style={{ fontSize: '15px', color: '#374151' }}>
                    <strong>Workplace:</strong><br/>{doctor.workplace}
                  </span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '18px' }}>🩺</span>
                  <span style={{ fontSize: '15px', color: '#374151' }}>
                    <strong>Reg No:</strong> {doctor.regNo}
                  </span>
                </div>
              </div>

              {}
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  color: '#111827',
                  marginBottom: '12px'
                }}>Availability</h3>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {doctor.availability.map((day, index) => (
                    <span key={index} style={{
                      backgroundColor: '#fef3c7',
                      color: '#92400e',
                      padding: '8px 16px',
                      borderRadius: '20px',
                      fontSize: '14px',
                      fontWeight: '600'
                    }}>{day}</span>
                  ))}
                </div>
              </div>

              {}
              <div style={{ marginBottom: '24px' }}>
                <span style={{ fontSize: '15px', color: '#6b7280' }}>Consultation Fee: </span>
                <span style={{
                  fontSize: '20px',
                  fontWeight: 'bold',
                  color: '#111827'
                }}>
                  Taka {doctor.fee}
                </span>
                <span style={{ fontSize: '14px', color: '#6b7280' }}> (Per Consultation)</span>
              </div>
            </div>
          </div>
        </div>

        {}
        <div style={{
          backgroundColor: 'white',
          padding: '40px',
          borderRadius: '15px',
          marginTop: '30px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{
            fontSize: '28px',
            fontWeight: 'bold',
            color: '#111827',
            textAlign: 'center',
            marginBottom: '20px'
          }}>Book an Appointment</h2>

          <div style={{
            backgroundColor: '#fef3c7',
            padding: '15px 20px',
            borderRadius: '10px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <span style={{ fontSize: '20px' }}>⚠️</span>
            <span style={{ fontSize: '14px', color: '#92400e' }}>
              <strong>Availability:</strong> Doctor Available Today
            </span>
          </div>

          <div style={{
            backgroundColor: '#dbeafe',
            padding: '15px 20px',
            borderRadius: '10px',
            marginBottom: '24px'
          }}>
            <p style={{ fontSize: '14px', color: '#1e40af', margin: 0 }}>
              <strong>📌 Book an appointment online.</strong> We automatically recognize appointment in early day. We successfully give your understanding and observation.
            </p>
          </div>

          <button 
            onClick={handleBookAppointment}
            style={{
              width: '100%',
              padding: '16px',
              backgroundColor: '#2563eb',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontSize: '18px',
              fontWeight: '600',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
            }}
          >
            Book Appointment Now
          </button>
        </div>

      </div>
    </div>
  );
};

export default DoctorDetails;