import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// 1. Home Page Component
const Home = () => (
  <div style={styles.page}>
    <h2>Welcome to Student Management App</h2>
    <p>This is a multi-page React application to manage student profiles efficiently.</p>
    <div style={styles.card}>
      <h3>Quick Analytics</h3>
      <p>Manage, Add, and View all student records securely in one place.</p>
    </div>
  </div>
);

// 2. View Students Page Component (With Click-to-View Details Feature)
const ViewStudents = ({ students }) => {
  const [selectedStudent, setSelectedStudent] = useState(null);

  return (
    <div style={styles.page}>
      <h2>Registered Students List</h2>
      <p style={{ color: '#7f8c8d', marginBottom: '20px' }}>ℹ️ Click on a student's name to view their full profile details.</p>
      
      {students.length === 0 ? (
        <p>No student records found. Go to 'Add Student' to register.</p>
      ) : (
        <div style={styles.flexContainer}>
          {/* Left Side: Simple List of Names */}
          <div style={styles.listContainer}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Roll No</th>
                  <th style={styles.th}>Student Name</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, index) => (
                  <tr key={index} style={index % 2 === 0 ? styles.trEven : {}}>
                    <td style={styles.td}>{student.rollNo}</td>
                    <td style={styles.td}>
                      <button 
                        style={styles.nameLink} 
                        onClick={() => setSelectedStudent(student)}
                      >
                        {student.name}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Right Side: Interactive Detailed Profile View */}
          <div style={styles.detailsContainer}>
            {selectedStudent ? (
              <div style={styles.detailCard}>
                <h3 style={styles.detailHeader}>🎓 Student Profile</h3>
                <hr style={{ border: '0.5px solid #ddd', margin: '15px 0' }} />
                <p style={styles.detailText}><strong>Name:</strong> {selectedStudent.name}</p>
                <p style={styles.detailText}><strong>Roll Number:</strong> {selectedStudent.rollNo}</p>
                <p style={styles.detailText}><strong>SUC Number:</strong> {selectedStudent.suc}</p>
                <p style={styles.detailText}><strong>Section:</strong> {selectedStudent.section}</p>
                <p style={styles.detailText}><strong>Email ID:</strong> {selectedStudent.email}</p>
                <button style={styles.closeButton} onClick={() => setSelectedStudent(null)}>Close Details</button>
              </div>
            ) : (
              <div style={styles.emptyDetails}>
                <p style={{ color: '#95a5a6', fontSize: '16px' }}>👈 Select a student from the list to see full information here.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// 3. Add Student Page Component
const AddStudent = ({ addStudent }) => {
  const [formData, setFormData] = useState({ rollNo: '', name: '', suc: '', section: '', email: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.rollNo || !formData.name) {
      alert("Please fill mandatory fields!");
      return;
    }
    addStudent(formData);
    alert("Student Data Added Successfully!");
    setFormData({ rollNo: '', name: '', suc: '', section: '', email: '' });
  };

  return (
    <div style={styles.page}>
      <h2>Register New Student</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input style={styles.input} type="text" placeholder="Roll Number" value={formData.rollNo} onChange={(e) => setFormData({...formData, rollNo: e.target.value})} />
        <input style={styles.input} type="text" placeholder="Student Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
        <input style={styles.input} type="text" placeholder="SUC Number" value={formData.suc} onChange={(e) => setFormData({...formData, suc: e.target.value})} />
        <input style={styles.input} type="text" placeholder="Section (e.g., BSC-C)" value={formData.section} onChange={(e) => setFormData({...formData, section: e.target.value})} />
        <input style={styles.input} type="email" placeholder="Email ID" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
        <button style={styles.button} type="submit">Save Student Record</button>
      </form>
    </div>
  );
};

// 4. About Page Component
const About = () => (
  <div style={styles.page}>
    <h2>About This Application</h2>
    <p>This Student Management System is a clean, multi-page web application developed using <strong>React JS</strong> and <strong>React Router</strong>.</p>
    <div style={styles.card}>
      <h3>Key Features:</h3>
      <ul>
        <li>Dynamic Client-Side Routing for multi-page experience.</li>
        <li>State-driven student data insertion and listing.</li>
        <li>Interactive list rendering with a single-student profile inspector view.</li>
      </ul>
    </div>
    <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#e8f8f5', borderRadius: '4px' }}>
      <p style={{ margin: 0, color: '#16a085' }}><strong>Project Developer:</strong> PONNADA SURENDRA (Roll No: 32)</p>
    </div>
  </div>
);

// Main App Component with Navigation
export default function App() {
  // Ordered Students List: 1st Surendra, 2nd Bhavani, 3rd Jahnavi
  const [students, setStudents] = useState([
    { rollNo: "32", name: "PONNADA SURENDRA", suc: "2452890187", section: "BSC-C", email: "surendraponnada1@gmail.com" },
    { rollNo: "23", name: "BHAVANI KORADA", suc: "2452890426", section: "BSC-A", email: "bhavanikorada62@gmail.com" },
    { rollNo: "20", name: "KILLI JAHNAVI", suc: "2452890153", section: "BCA-A", email: "jahnavikilli21@gmail.com" }
  ]);

  const addStudent = (newStudent) => {
    setStudents([...students, newStudent]);
  };

  return (
    <Router>
      <div style={styles.container}>
        <nav style={styles.navbar}>
          <h1 style={styles.logo}>Student Portal</h1>
          <div style={styles.navLinks}>
            <Link to="/" style={styles.link}>Home</Link>
            <Link to="/view" style={styles.link}>View Students</Link>
            <Link to="/add" style={styles.link}>Add Student</Link>
            <Link to="/about" style={styles.link}>About</Link>
          </div> {/* <-- FIXED: Closed correctly with div now */}
        </nav>

        <div style={styles.content}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/view" element={<ViewStudents students={students} />} />
            <Route path="/add" element={<AddStudent addStudent={addStudent} />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

// Design Styles
const styles = {
  container: { fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f6f9', minHeight: '100vh', margin: 0 },
  navbar: { display: 'flex', justifyContent: 'space-between', opacity: 1, alignItems: 'center', backgroundColor: '#2c3e50', padding: '15px 30px', color: 'white' },
  logo: { fontSize: '20px', margin: 0 },
  navLinks: { display: 'flex', gap: '20px' },
  link: { color: 'white', textDecoration: 'none', fontSize: '16px', fontWeight: 'bold' },
  content: { padding: '30px', maxWidth: '1100px', margin: '0 auto' },
  page: { backgroundColor: 'white', padding: '25px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' },
  card: { borderLeft: '4px solid #3498db', backgroundColor: '#ecf0f1', padding: '15px', marginTop: '20px', borderRadius: '4px' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '400px', marginTop: '20px' },
  input: { padding: '10px', fontSize: '16px', border: '1px solid #ccc', borderRadius: '4px' },
  button: { padding: '12px', backgroundColor: '#2ecc71', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { backgroundColor: '#34495e', color: 'white', padding: '12px', textAlign: 'left' },
  td: { padding: '12px', borderBottom: '1px solid #ddd' },
  trEven: { backgroundColor: '#f9f9f9' },
  
  flexContainer: { display: 'flex', gap: '30px', marginTop: '10px', flexWrap: 'wrap' },
  listContainer: { flex: '1', minWidth: '300px' },
  detailsContainer: { flex: '1', minWidth: '300px' },
  nameLink: { background: 'none', border: 'none', color: '#3498db', textDecoration: 'underline', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold', padding: 0, textAlign: 'left' },
  detailCard: { border: '1px solid #e0e0e0', backgroundColor: '#fdfefe', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' },
  detailHeader: { color: '#2c3e50', margin: 0 },
  detailText: { fontSize: '16px', color: '#34495e', margin: '10px 0' },
  closeButton: { marginTop: '15px', padding: '8px 15px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  emptyDetails: { border: '2px dashed #ddd', borderRadius: '8px', padding: '40px', textAlign: 'center', backgroundColor: '#fafafa' }
};