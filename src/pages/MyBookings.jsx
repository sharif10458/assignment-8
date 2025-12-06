import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    setBookings(storedBookings);
  }, []);

  const handleCancelAppointment = (doctorId) => {
    const updatedBookings = bookings.filter(b => b.doctorId !== doctorId);
    setBookings(updatedBookings);
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));
    alert('Appointment cancelled successfully!');
  };

  if (bookings.length === 0) {
    return (
      <div style={{
        backgroundColor: '#f9fafb',
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px'
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '60px 40px',
          borderRadius: '15px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          textAlign: 'center',
          maxWidth: '500px'
        }}>
          <h2 style={{
            fontSize: '32px',
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: '20px'
          }}>No Appointments Yet</h2>
          <p style={{
            fontSize: '16px',
            color: '#6b7280',
            marginBottom: '30px'
          }}>You haven't booked any appointments. Please book an appointment to see it here.</p>
          <button 
            onClick={() => navigate('/')}
            style={{
              backgroundColor: '#2563eb',
              color: 'white',
              padding: '15px 40px',
              fontSize: '16px',
              fontWeight: '600',
              border: 'none',
              borderRadius: '50px',
              cursor: 'pointer'
            }}
          >
            Book Appointment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      backgroundColor: '#f9fafb',
      minHeight: '100vh',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{
          fontSize: '42px',
          fontWeight: 'bold',
          color: '#111827',
          textAlign: 'center',
          marginBottom: '16px'
        }}>My Today Appointments</h1>
        
        <p style={{
          fontSize: '16px',
          color: '#6b7280',
          textAlign: 'center',
          marginBottom: '40px'
        }}>Our platform connects you with verified, experienced doctors across various specialities — all at your convenience.</p>

        {/* Appointments List */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}>
          {bookings.map((booking) => (
            <div key={booking.doctorId} style={{
              backgroundColor: 'white',
              padding: '30px',
              borderRadius: '15px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '16px'
              }}>
                <div>
                  <h3 style={{
                    fontSize: '24px',
                    fontWeight: 'bold',
                    color: '#111827',
                    marginBottom: '8px'
                  }}>{booking.doctorName}</h3>
                  <p style={{
                    fontSize: '14px',
                    color: '#6b7280',
                    marginBottom: '6px'
                  }}>{booking.education}</p>
                  <p style={{
                    fontSize: '14px',
                    color: '#6b7280'
                  }}>🩺 {booking.speciality}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{
                    fontSize: '14px',
                    color: '#6b7280',
                    marginBottom: '4px'
                  }}>Appointment Fee</p>
                  <p style={{
                    fontSize: '24px',
                    fontWeight: 'bold',
                    color: '#111827'
                  }}>{booking.fee} Taka + Vat</p>
                </div>
              </div>

              <button 
                onClick={() => handleCancelAppointment(booking.doctorId)}
                style={{
                  width: '100%',
                  padding: '12px',
                  backgroundColor: 'white',
                  color: '#dc2626',
                  border: '2px solid #dc2626',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Cancel Appointment
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyBookings;