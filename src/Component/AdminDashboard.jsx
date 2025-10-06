import { useState } from 'react';
import { Shield, LogOut, Plus, X, Upload, MapPin } from 'lucide-react';
import axios from 'axios';

function AdminDashboard({ user, onLogout, onNavigate }) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    city: '',
    locationName: '',
    location: '',
    latitude: '',
    longitude: '',
    sqft: ''
  });
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });

    try {
      const token = localStorage.getItem('token');
      const formDataToSend = new FormData();

      Object.keys(formData).forEach((key) => {
        formDataToSend.append(key, formData[key]);
      });

      images.forEach((file) => {
        formDataToSend.append('images', file);
      });

      const response = await axios.post(
        'http://localhost:5000/api/newWorkspaces',
        formDataToSend,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${token}`
          }
        }
      );

      setMessage({ text: 'Workspace added successfully!', type: 'success' });
      setFormData({
        title: '',
        description: '',
        price: '',
        city: '',
        locationName: '',
        location: '',
        latitude: '',
        longitude: '',
        sqft: ''
      });
      setImages([]);
      
      setTimeout(() => {
        setShowAddForm(false);
        setMessage({ text: '', type: '' });
      }, 2000);
    } catch (err) {
      setMessage({ 
        text: err.response?.data?.message || 'Error adding workspace', 
        type: 'error' 
      });
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
      fontFamily: 'Arial, sans-serif'
    },
    header: {
      background: 'rgba(0, 0, 0, 0.3)',
      backdropFilter: 'blur(10px)',
      padding: '20px 40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottom: '2px solid rgba(255, 215, 0, 0.3)'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      color: '#ffd700',
      fontSize: '1.8rem',
      fontWeight: 'bold',
      textShadow: '0 0 20px rgba(255, 215, 0, 0.5)'
    },
    headerButtons: {
      display: 'flex',
      gap: '15px'
    },
    button: {
      padding: '12px 24px',
      background: 'rgba(255, 215, 0, 0.2)',
      border: '2px solid #ffd700',
      borderRadius: '10px',
      color: '#ffd700',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      transition: 'all 0.3s ease'
    },
    logoutButton: {
      padding: '12px 24px',
      background: 'rgba(255, 107, 107, 0.2)',
      border: '2px solid #ff6b6b',
      borderRadius: '10px',
      color: '#ff6b6b',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      transition: 'all 0.3s ease'
    },
    mainContent: {
      padding: '60px 40px',
      maxWidth: '1400px',
      margin: '0 auto'
    },
    welcomeSection: {
      textAlign: 'center',
      marginBottom: '60px'
    },
    welcomeTitle: {
      color: '#ffd700',
      fontSize: '3rem',
      marginBottom: '15px',
      fontWeight: 'bold',
      textShadow: '0 0 30px rgba(255, 215, 0, 0.5)'
    },
    welcomeSubtitle: {
      color: 'rgba(255, 255, 255, 0.7)',
      fontSize: '1.2rem',
      letterSpacing: '1px'
    },
    dashboardGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '30px',
      marginTop: '40px'
    },
    card: {
      background: 'rgba(255, 215, 0, 0.1)',
      backdropFilter: 'blur(10px)',
      border: '2px solid rgba(255, 215, 0, 0.3)',
      borderRadius: '20px',
      padding: '30px',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    },
    cardTitle: {
      color: '#ffd700',
      fontSize: '1.5rem',
      marginBottom: '10px',
      fontWeight: 'bold'
    },
    cardDescription: {
      color: 'rgba(255, 255, 255, 0.7)',
      fontSize: '1rem',
      lineHeight: '1.6'
    },
    modal: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    },
    modalContent: {
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      borderRadius: '20px',
      padding: '40px',
      maxWidth: '800px',
      width: '100%',
      maxHeight: '90vh',
      overflow: 'auto',
      border: '2px solid rgba(255, 215, 0, 0.3)',
      position: 'relative'
    },
    modalHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '30px'
    },
    modalTitle: {
      color: '#ffd700',
      fontSize: '2rem',
      fontWeight: 'bold',
      textShadow: '0 0 20px rgba(255, 215, 0, 0.3)'
    },
    closeButton: {
      background: 'none',
      border: 'none',
      color: '#ff6b6b',
      cursor: 'pointer',
      padding: '8px',
      borderRadius: '50%',
      transition: 'all 0.3s ease'
    },
    form: {
      display: 'grid',
      gap: '20px'
    },
    formRow: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '20px'
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    },
    label: {
      color: '#ffd700',
      fontSize: '0.95rem',
      fontWeight: '600',
      letterSpacing: '0.5px'
    },
    input: {
      padding: '12px 15px',
      background: 'rgba(255, 215, 0, 0.05)',
      border: '2px solid rgba(255, 215, 0, 0.3)',
      borderRadius: '10px',
      color: 'white',
      fontSize: '1rem',
      outline: 'none',
      transition: 'all 0.3s ease'
    },
    textarea: {
      padding: '12px 15px',
      background: 'rgba(255, 215, 0, 0.05)',
      border: '2px solid rgba(255, 215, 0, 0.3)',
      borderRadius: '10px',
      color: 'white',
      fontSize: '1rem',
      outline: 'none',
      minHeight: '100px',
      resize: 'vertical',
      transition: 'all 0.3s ease'
    },
    fileInput: {
      padding: '12px',
      background: 'rgba(255, 215, 0, 0.05)',
      border: '2px solid rgba(255, 215, 0, 0.3)',
      borderRadius: '10px',
      color: 'white',
      fontSize: '1rem',
      cursor: 'pointer'
    },
    submitButton: {
      padding: '15px',
      background: 'linear-gradient(45deg, rgba(255, 215, 0, 0.3), rgba(255, 215, 0, 0.2))',
      border: '2px solid #ffd700',
      borderRadius: '10px',
      color: '#ffd700',
      fontSize: '1.1rem',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      marginTop: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px'
    },
    message: {
      padding: '15px',
      borderRadius: '10px',
      marginBottom: '20px',
      textAlign: 'center',
      fontWeight: '600'
    },
    successMessage: {
      background: 'rgba(76, 175, 80, 0.2)',
      border: '2px solid #4CAF50',
      color: '#4CAF50'
    },
    errorMessage: {
      background: 'rgba(244, 67, 54, 0.2)',
      border: '2px solid #f44336',
      color: '#f44336'
    }
  };

  return (
    <>
      <style>
        {`
          .admin-button:hover {
            background: rgba(255, 215, 0, 0.3) !important;
            box-shadow: 0 0 30px rgba(255, 215, 0, 0.4);
            transform: translateY(-2px);
          }

          .logout-button:hover {
            background: rgba(255, 107, 107, 0.3) !important;
            box-shadow: 0 0 30px rgba(255, 107, 107, 0.4);
            transform: translateY(-2px);
          }

          .admin-card:hover {
            background: rgba(255, 215, 0, 0.15) !important;
            transform: translateY(-5px);
            box-shadow: 0 10px 40px rgba(255, 215, 0, 0.3);
          }

          .admin-input:focus, .admin-textarea:focus {
            border-color: #ffd700 !important;
            box-shadow: 0 0 20px rgba(255, 215, 0, 0.3);
            background: rgba(255, 215, 0, 0.1) !important;
          }

          .submit-button:hover:not(:disabled) {
            background: linear-gradient(45deg, rgba(255, 215, 0, 0.4), rgba(255, 215, 0, 0.3)) !important;
            box-shadow: 0 0 30px rgba(255, 215, 0, 0.5);
            transform: translateY(-2px);
          }

          .submit-button:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }

          .close-button:hover {
            background: rgba(255, 107, 107, 0.2) !important;
            transform: rotate(90deg);
          }
        `}
      </style>

      <div style={styles.container}>
        <header style={styles.header}>
          <div style={styles.logo}>
            <Shield size={35} />
            ADMIN PANEL
          </div>
          <div style={styles.headerButtons}>
            <button 
              style={styles.button}
              className="admin-button"
              onClick={() => onNavigate('/')}
            >
              View Site
            </button>
            <button 
              style={styles.logoutButton}
              className="logout-button"
              onClick={onLogout}
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </header>

        <div style={styles.mainContent}>
          <div style={styles.welcomeSection}>
            <h1 style={styles.welcomeTitle}>Welcome, Administrator</h1>
            <p style={styles.welcomeSubtitle}>
              Manage your workspace listings and platform settings
            </p>
          </div>

          <div style={styles.dashboardGrid}>
            <div 
              style={styles.card}
              className="admin-card"
              onClick={() => setShowAddForm(true)}
            >
              <Plus size={40} style={{ color: '#ffd700', marginBottom: '15px' }} />
              <h3 style={styles.cardTitle}>Add New Workspace</h3>
              <p style={styles.cardDescription}>
                Create and publish new workspace listings for users to discover
              </p>
            </div>

            <div 
              style={styles.card}
              className="admin-card"
              onClick={() => onNavigate('/')}
            >
              <MapPin size={40} style={{ color: '#ffd700', marginBottom: '15px' }} />
              <h3 style={styles.cardTitle}>View All Workspaces</h3>
              <p style={styles.cardDescription}>
                Browse and manage existing workspace listings
              </p>
            </div>
          </div>
        </div>

        {showAddForm && (
          <div style={styles.modal} onClick={() => setShowAddForm(false)}>
            <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <div style={styles.modalHeader}>
                <h2 style={styles.modalTitle}>Add New Workspace</h2>
                <button 
                  style={styles.closeButton}
                  className="close-button"
                  onClick={() => setShowAddForm(false)}
                >
                  <X size={24} />
                </button>
              </div>

              {message.text && (
                <div style={{
                  ...styles.message,
                  ...(message.type === 'success' ? styles.successMessage : styles.errorMessage)
                }}>
                  {message.text}
                </div>
              )}

              <form style={styles.form} onSubmit={handleSubmit}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Workspace Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    style={styles.input}
                    className="admin-input"
                    placeholder="Enter workspace name"
                    required
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    style={styles.textarea}
                    className="admin-textarea"
                    placeholder="Describe the workspace"
                    required
                  />
                </div>

                <div style={styles.formRow}>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Price (₹/month) *</label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      style={styles.input}
                      className="admin-input"
                      placeholder="5000"
                      required
                    />
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}>Square Feet *</label>
                    <input
                      type="number"
                      name="sqft"
                      value={formData.sqft}
                      onChange={handleChange}
                      style={styles.input}
                      className="admin-input"
                      placeholder="500"
                      required
                    />
                  </div>
                </div>

                <div style={styles.formRow}>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>City *</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      style={styles.input}
                      className="admin-input"
                      placeholder="Mumbai"
                      required
                    />
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}>Location Name</label>
                    <input
                      type="text"
                      name="locationName"
                      value={formData.locationName}
                      onChange={handleChange}
                      style={styles.input}
                      className="admin-input"
                      placeholder="Bandra West"
                    />
                  </div>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Street Address *</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    style={styles.input}
                    className="admin-input"
                    placeholder="123 Main Street"
                    required
                  />
                </div>

                <div style={styles.formRow}>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Latitude *</label>
                    <input
                      type="number"
                      step="any"
                      name="latitude"
                      value={formData.latitude}
                      onChange={handleChange}
                      style={styles.input}
                      className="admin-input"
                      placeholder="19.0760"
                      required
                    />
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}>Longitude *</label>
                    <input
                      type="number"
                      step="any"
                      name="longitude"
                      value={formData.longitude}
                      onChange={handleChange}
                      style={styles.input}
                      className="admin-input"
                      placeholder="72.8777"
                      required
                    />
                  </div>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    <Upload size={18} style={{ display: 'inline', marginRight: '8px' }} />
                    Images (up to 5) *
                  </label>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageChange}
                    style={styles.fileInput}
                    required
                  />
                  {images.length > 0 && (
                    <p style={{ color: 'rgba(255, 215, 0, 0.7)', marginTop: '8px' }}>
                      {images.length} file(s) selected
                    </p>
                  )}
                </div>

                <button 
                  type="submit" 
                  style={styles.submitButton}
                  className="submit-button"
                  disabled={loading}
                >
                  {loading ? 'Adding Workspace...' : 'Add Workspace'}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default AdminDashboard;