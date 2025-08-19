import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userId, setUserId] = useState(null);

  const [studentName, setStudentName] = useState("");
  const [students, setStudents] = useState([]);

  const [course, setCourse] = useState("");
  const [studentId, setStudentId] = useState("");
  const [enrollments, setEnrollments] = useState([]);

  const register = async () => {
    try {
      const res = await axios.post(`${API}/register`, { email, password });
      alert(res.data.message);
    } catch (err) {
      alert(err.response?.data?.message || "Registration Error");
    }
  };

  const login = async () => {
    try {
      const res = await axios.post(`${API}/login`, { email, password });
      setUserId(res.data.userId);
      alert("Logged in");
    } catch (err) {
      alert(err.response?.data?.message || "Login Error");
    }
  };

  const fetchStudents = async () => {
    const res = await axios.get(`${API}/students`);
    setStudents(res.data);
  };

  const addStudent = async () => {
    if (!studentName.trim()) return;
    await axios.post(`${API}/students`, { name: studentName });
    setStudentName("");
    fetchStudents();
  };

  const fetchEnrollments = async () => {
    const res = await axios.get(`${API}/enrollments`);
    setEnrollments(res.data);
  };

  const addEnrollment = async () => {
    if (!studentId || !course.trim()) return;
    await axios.post(`${API}/enrollments`, { studentId, course });
    setCourse("");
    fetchEnrollments();
  };

  useEffect(() => {
    fetchStudents();
    fetchEnrollments();
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📘 School Enrollment System</h1>

      <section style={styles.card}>
        <h2 style={styles.sectionTitle}>Authentication</h2>
        <div style={styles.inputGroup}>
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />
          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />
        </div>
        <div style={styles.buttonGroup}>
          <button onClick={register} style={styles.buttonPrimary}>
            Register
          </button>
          <button onClick={login} style={styles.buttonSecondary}>
            Login
          </button>
        </div>
      </section>

      {userId && (
        <>
          <section style={styles.card}>
            <h2 style={styles.sectionTitle}>Students</h2>
            <div style={styles.inputGroup}>
              <input
                placeholder="Student Name"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                style={styles.input}
              />
              <button onClick={addStudent} style={styles.buttonPrimary}>
                Add Student
              </button>
            </div>
            <ul style={styles.list}>
              {students.map((s) => (
                <li key={s._id} style={styles.listItem}>
                  <strong>{s.name}</strong>{" "}
                  <span style={styles.idSpan}>({s._id})</span>
                </li>
              ))}
            </ul>
          </section>

          <section style={styles.card}>
            <h2 style={styles.sectionTitle}>Enrollments</h2>
            <div style={styles.inputGroup}>
              <select
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                style={styles.input}
              >
                <option value="">Select Student</option>
                {students.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <input
                placeholder="Course Name"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                style={styles.input}
              />
              <button onClick={addEnrollment} style={styles.buttonPrimary}>
                Enroll
              </button>
            </div>
            <ul style={styles.list}>
              {enrollments.map((e) => (
                <li key={e._id} style={styles.listItem}>
                  Student ID: <strong>{e.studentId}</strong>, Course:{" "}
                  <strong>{e.course}</strong>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "850px",
    margin: "0 auto",
    padding: "2rem",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#f4f8fb",
    color: "#333",
  },
  title: {
    textAlign: "center",
    fontSize: "2rem",
    marginBottom: "2rem",
    color: "#1d3557",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "1.5rem",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
    marginBottom: "2rem",
  },
  sectionTitle: {
    fontSize: "1.3rem",
    marginBottom: "1rem",
    color: "#457b9d",
  },
  inputGroup: {
    display: "flex",
    flexWrap: "wrap",
    gap: "1rem",
    marginBottom: "1rem",
  },
  input: {
    flex: 1,
    padding: "0.7rem",
    fontSize: "1rem",
    borderRadius: "6px",
    border: "1px solid #ccc",
    outline: "none",
    transition: "border 0.2s",
  },
  buttonGroup: {
    display: "flex",
    gap: "1rem",
  },
  buttonPrimary: {
    padding: "0.6rem 1.2rem",
    backgroundColor: "#1d3557",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  buttonSecondary: {
    padding: "0.6rem 1.2rem",
    backgroundColor: "#457b9d",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  list: {
    listStyle: "none",
    padding: 0,
    marginTop: "1rem",
  },
  listItem: {
    background: "#f1f1f1",
    padding: "0.7rem",
    marginBottom: "0.5rem",
    borderRadius: "6px",
  },
  idSpan: {
    color: "#888",
    fontSize: "0.85rem",
    marginLeft: "0.5rem",
  },
};

export default App;
