
import { useState, useEffect } from "react";
import "./App.css";

const API =
  "https://student-management-demo-j8d1.onrender.com/api/students";

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStudents = async () => {
    try {
      const response = await fetch(API);

      if (!response.ok) {
        throw new Error("Unable to fetch students");
      }

      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Unable to connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const resetForm = () => {
    setName("");
    setEmail("");
    setAge("");
    setCourse("");
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const student = {
      name,
      email,
      age: Number(age),
      course,
    };

    try {
      const response = await fetch(
        editId ? `${API}/${editId}` : API,
        {
          method: editId ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(student),
        }
      );

      if (!response.ok) {
        throw new Error("Unable to save student");
      }

      alert(
        editId
          ? "Student updated successfully!"
          : "Student added successfully!"
      );

      resetForm();
      await fetchStudents();
    } catch (error) {
      console.error("Save error:", error);
      alert("Server connection failed!");
    }
  };

  const handleEdit = (student) => {
    setEditId(student.id);
    setName(student.name);
    setEmail(student.email);
    setAge(String(student.age));
    setCourse(student.course);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Unable to delete student");
      }

      alert("Student deleted successfully!");
      await fetchStudents();
    } catch (error) {
      console.error("Delete error:", error);
      alert("Unable to delete student.");
    }
  };

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.course}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <aside className="sidebar">
        <h2>🎓 StudentHub</h2>
        <p>📊 Dashboard</p>
        <p>👨‍🎓 Students</p>
      </aside>

      <main className="main">
        <header className="header">
          <div>
            <h1>Dashboard</h1>
            <span>Welcome to Student Management System</span>
          </div>
          <span>Admin 👤</span>
        </header>

        <section className="cards">
          <div className="card">
            <h3>Total Students</h3>
            <h1>{students.length}</h1>
          </div>

          <div className="card">
            <h3>Active Students</h3>
            <h1>{students.length}</h1>
          </div>

          <div className="card">
            <h3>Total Courses</h3>
            <h1>8</h1>
          </div>
        </section>

        <section className="table-box">
          <h2>{editId ? "Edit Student" : "Add New Student"}</h2>

          <form onSubmit={handleSubmit} className="student-form">
            <input
              placeholder="Student Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="number"
              placeholder="Age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              min="1"
              required
            />

            <input
              placeholder="Course"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              required
            />

            <button type="submit">
              {editId ? "Update Student" : "Add Student"}
            </button>

            {editId && (
              <button type="button" onClick={resetForm}>
                Cancel
              </button>
            )}
          </form>

          <h2>Student Records</h2>

          <input
            className="search"
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {loading ? (
            <p>Loading students...</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Age</th>
                  <th>Course</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td>{student.id}</td>
                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>{student.age}</td>
                      <td>{student.course}</td>
                      <td>
                        <button onClick={() => handleEdit(student)}>
                          Edit
                        </button>

                        <button onClick={() => handleDelete(student.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6">No students found</td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
