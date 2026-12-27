import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [students, setStudents] = useState(() => {
  const savedStudents = localStorage.getItem('students')
  return savedStudents ? JSON.parse(savedStudents) : []
  })
  useEffect(() => {
  localStorage.setItem('students', JSON.stringify(students))
  }, [students])
  const [searchTerm, setSearchTerm] = useState('')
  const [page, setPage] = useState('Home')
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({
    name: '',
    regNo: '',
    email: '',
    department: '',
    year: '',
    phone: '',
    gender: ''
  })

  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
  e.preventDefault()

  const exists = students.some(
    student =>
      student.regNo === form.regNo &&
      student.id !== editingId
  )

  if (exists) {
    setMessage('Register number already exists!')
    return
  }

  if (editingId !== null) {
    setStudents(prevStudents =>
  prevStudents.map(student =>
    student.id === editingId
      ? { ...form, id: editingId }
      : student
  )
)

    setMessage('Student updated successfully!')
    setEditingId(null)

  } else {
    setStudents([
      ...students,
      {
        ...form,
        id: Date.now()
      }
    ])

    setMessage('Student registered successfully!')
  }

  setForm({
    name: '',
    regNo: '',
    email: '',
    department: '',
    year: '',
    phone: '',
    gender: ''
  })

  setPage('Students')
}

  const deleteStudent = (id) => {
  setStudents(prevStudents =>
    prevStudents.filter(student => student.id !== id)
  )
}

const editStudent = (student) => {
  setForm({
    name: student.name || '',
    regNo: student.regNo || '',
    email: student.email || '',
    department: student.department || '',
    year: student.year || '',
    phone: student.phone || '',
    gender: student.gender || ''
  })

  setEditingId(student.id)
  setPage('Register')
}
  return (
    <div className="app">

      {/* Navigation */}
      <nav className="navbar">
        <h2>🎓 StudentSphere</h2>

        <div className="nav-links">
          {['Home', 'Students', 'Register', 'Reports', 'About'].map(item => (
            <a
              key={item}
              className={page === item ? 'selected' : ''}
              onClick={() => {
                setPage(item)
                setMessage('')
              }}
            >
              {item}
            </a>
          ))}
        </div>

        <button className="profile">👤 Admin</button>
      </nav>

      <main className="container">

        {/* Dashboard */}
        

        {page === 'Home' && (
      <section className="dashboard-home">

    <div className="dashboard-heading">
      <div>
        <span className="dashboard-tag">STUDENTSPHERE / OVERVIEW</span>
        <h1>Campus Dashboard</h1>
        <p>Welcome back, Admin! Here's your student overview.</p>
      </div>
      <button
        className="dashboard-add-btn"
        onClick={() => setPage('Register')}
      >
        + Add New Student
      </button>
    </div>

    <div className="dashboard-welcome">
      <div>
        <span>YOUR CAMPUS, ONE PLATFORM</span>
        <h2>Every Student Has a Story.</h2>
        <p>Manage student records, departments and academic information in one place.</p>
      </div>
      <div className="dashboard-cap">🎓</div>
    </div>

    <div className="stats-grid">

      <div className="stat-card stat-one">
        <span>👨‍🎓</span>
        <p>Total Students</p>
        <h2>{students.length}</h2>
        <small>Registered student records</small>
      </div>

      <div className="stat-card stat-two">
        <span>🏢</span>
        <p>Departments</p>
        <h2>{new Set(students.map(s => s.department).filter(Boolean)).size}</h2>
        <small>Departments represented</small>
      </div>

      <div className="stat-card stat-three">
        <span>📚</span>
        <p>Study Years</p>
        <h2>{new Set(students.map(s => s.year).filter(Boolean)).size}</h2>
        <small>Academic year groups</small>
      </div>

      <div className="stat-card stat-four">
        <span>✨</span>
        <p>Latest Records</p>
        <h2>{Math.min(students.length, 5)}</h2>
        <small>Recent student entries</small>
      </div>

    </div>

    <div className="analytics-grid">

      <div className="analytics-card">
        <h3>Department Overview</h3>
        <p className="analytics-subtitle">Students by department</p>

        {Object.entries(
          students.reduce((counts, student) => {
            const dept = student.department || 'Not specified';
            counts[dept] = (counts[dept] || 0) + 1;
            return counts;
          }, {})
        ).map(([dept, count]) => (
          <div className="department-row" key={dept}>
            <div className="department-info">
              <span>{dept}</span>
              <strong>{count}</strong>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${students.length ? (count / students.length) * 100 : 0}%`
                }}
              ></div>
            </div>
          </div>
        ))}

        {students.length === 0 && (
          <p className="empty-dashboard">
            No student records yet. Register your first student!
          </p>
        )}
      </div>

      <div className="analytics-card">
        <h3>Quick Actions</h3>
        <p className="analytics-subtitle">Manage your campus</p>

        <button className="quick-action"
          onClick={() => setPage('Register')}>
          <span>➕</span> Register New Student
        </button>

        <button className="quick-action"
          onClick={() => setPage('Students')}>
          <span>👥</span> View All Students
        </button>

        <button className="quick-action"
          onClick={() => setPage('Reports')}>
          <span>📊</span> View Reports
        </button>
      </div>

    </div>

    <div className="recent-card">
      <h3>Recent Student Registrations</h3>
      <p className="analytics-subtitle">Your latest student records</p>

      {students.length === 0 ? (
        <p className="empty-dashboard">
          No registrations available yet.
        </p>
      ) : (
        <div className="recent-list">
          {students.slice(-5).reverse().map(student => (
            <div className="recent-item" key={student.id}>
              <div className="student-avatar">
                {(student.name || 'S').charAt(0).toUpperCase()}
              </div>
              <div className="recent-details">
                <strong>{student.name}</strong>
                <small>{student.department} · {student.year}</small>
              </div>
              <span className="student-status">Registered</span>
            </div>
          ))}
        </div>
      )}
    </div>

    <footer className="dashboard-footer">
      © 2026 StudentSphere | Empowering Every Student
    </footer>

  </section>
)}

        {/* Registration Form */}
        {page === 'Register' && (
          <section className="registration-section">
            <div className="form-heading">
              <span>STUDENT ENROLLMENT</span>
              <h1>Register New Student</h1>
              <p>Enter the student information below.</p>
            </div>

            {message && (
              <p className="form-message">{message}</p>
            )}

            <form className="student-form" onSubmit={handleSubmit}>

              <div className="form-grid">

                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter student name"
                    pattern="[A-Za-z][A-Za-z .'-]{1,49}"
                    minLength="2"
                    maxLength="50"
                    title="Enter a valid name with at least 2 characters."
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Register Number</label>
                  <input
                    type='text'
                    name="regNo"
                    value={form.regNo}
                    onChange={handleChange}
                    placeholder="Enter register number"
                    pattern="[A-Za-z0-9/-]{1,20}"
                    maxLength="20"
                    title='Use letters,numbers,/ or - only.'
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="student@example.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="10-digit phone number"
                    pattern="[0-9]{10}"
                    maxLength="10"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Department</label>
                  <select
                    name="department"
                    value={form.department}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Department</option>
                    <option value="CSE">Computer Science</option>
                    <option value="IT">Information Technology</option>
                    <option value="ECE">Electronics</option>
                    <option value="EEE">Electrical</option>
                    <option value="MECH">Mechanical</option>
                    <option value="CIVIL">Civil</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Year of Study</label>
                  <select
                    name="year"
                    value={form.year}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Year</option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Gender</label>
                  <select
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Gender</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

              </div>

              <div className="form-actions">
                <button type="submit" className="submit-btn">
                  ✓ Register Student
                </button>

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => {
                    setPage('Home')
                    setMessage('')
                  }}
                >
                  Cancel
                </button>
              </div>

            </form>
          </section>
        )}

        {/* Students Page */}
        {page === 'Students' && (
          <section className="records-section">
            <h1>Student Records</h1>
            <p>All registered student information.</p>

            <button
              className="add-btn"
              onClick={() => setPage('Register')}
            >
              + Add Student
            </button>

            {students.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📚</div>
                <h2>No students found</h2>
                <p>Register a student to see records here.</p>
              </div>
            ) : (
              <div className="table-wrapper">

              <div className="student-search">
              <input
                type="text"
                placeholder="Search by student name or register number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              </div>

                <table className="student-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Register No.</th>
                      <th>Department</th>
                      <th>Year</th>
                      <th>Email</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {students.filter(student =>
                    (student.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                    (student.regNo || '').toLowerCase().includes(searchTerm.toLowerCase())
                    )
                    .map(student => (
                      <tr key={student.id}>
                        <td>{student.name}</td>
                        <td>{student.regNo}</td>
                        <td>{student.department}</td>
                        <td>{student.year}</td>
                        <td>{student.email}</td>
                        <td>
                          <button
                            className="edit-btn"
                            onClick={() => editStudent(student)}
                          >
                          Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => deleteStudent(student.id)}
                          >
                          Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {page === 'Reports' && (
        <section className="reports-section">

        <div className="reports-heading">
        <span>STUDENTSPHERE ANALYTICS</span>
        <h1>Student Reports</h1>
        <p>Overview of student registration and academic information.</p>
        </div>

        <div className="report-summary-grid">

      <div className="report-card total-card">
        <h3>Total Students</h3>
        <h2>{students.length}</h2>
        <p>Registered students</p>
      </div>

      <div className="report-card">
        <h3>Departments</h3>
        <h2>{new Set(students.map(s => s.department).filter(Boolean)).size}</h2>
        <p>Available departments</p>
      </div>

      <div className="report-card">
        <h3>Study Years</h3>
        <h2>{new Set(students.map(s => s.year).filter(Boolean)).size}</h2>
        <p>Academic years</p>
      </div>

      <div className="report-card">
        <h3>Gender Categories</h3>
        <h2>{new Set(students.map(s => s.gender).filter(Boolean)).size}</h2>
        <p>Recorded categories</p>
      </div>

    </div>

    <div className="report-breakdown-grid">

      <div className="report-card">
        <h3>Department-wise Students</h3>

        {[...new Set(students.map(s => s.department).filter(Boolean))].map(dept => (
          <div className="report-row" key={dept}>
            <span>{dept}</span>
            <strong>
              {students.filter(s => s.department === dept).length}
            </strong>
          </div>
        ))}

        {students.length === 0 && <p>No student records available.</p>}
      </div>

      <div className="report-card">
        <h3>Year-wise Students</h3>

        {[...new Set(students.map(s => s.year).filter(Boolean))].map(year => (
          <div className="report-row" key={year}>
            <span>{year}</span>
            <strong>
              {students.filter(s => s.year === year).length}
            </strong>
          </div>
        ))}

        {students.length === 0 && <p>No student records available.</p>}
      </div>

      <div className="report-card">
        <h3>Gender-wise Students</h3>

        {[...new Set(students.map(s => s.gender).filter(Boolean))].map(gender => (
          <div className="report-row" key={gender}>
            <span>{gender}</span>
            <strong>
              {students.filter(s => s.gender === gender).length}
            </strong>
          </div>
        ))}

        {students.length === 0 && <p>No student records available.</p>}
      </div>

    </div>

  </section>
)}

        {page === 'About' && (
  <section className="about-section">

    <div className="about-hero">
      <span className="about-label">ABOUT OUR PROJECT</span>
      <h1>Welcome to StudentSphere</h1>
      <p>
        A smart and simple student management platform
        designed to organize student information efficiently.
      </p>
    </div>

    <div className="about-content">

      <div className="about-card">
        <h2>🎯 Our Purpose</h2>
        <p>
          StudentSphere helps educational institutions manage
          student records in one organized platform.
          It makes registration, searching, updating and
          managing student information easier.
        </p>
      </div>

      <div className="about-card">
        <h2>✨ Key Features</h2>
        <ul>
          <li>Student registration</li>
          <li>View all student records</li>
          <li>Search students by name or register number</li>
          <li>Edit and delete student details</li>
          <li>Automatic data storage using LocalStorage</li>
          <li>Dynamic student reports and analytics</li>
        </ul>
      </div>

      <div className="about-card">
        <h2>💻 Technologies Used</h2>
        <div className="tech-list">
          <span>React.js</span>
          <span>JavaScript</span>
          <span>HTML5</span>
          <span>CSS3</span>
          <span>LocalStorage</span>
        </div>
      </div>

      <div className="about-card developer-card">
        <h2>👩‍💻 Project Information</h2>
        <p><strong>Project Name:</strong> StudentSphere</p>
        <p><strong>Project Type:</strong> Student Management Application</p>
        <p><strong>Frontend:</strong> React.js</p>
        <p><strong>Purpose:</strong> Academic Project</p>
      </div>

    </div>

  </section>
)}

        <footer>
          © 2026 StudentSphere | Empowering Student Management
        </footer>

      </main>
    </div>
  )
}

export default App