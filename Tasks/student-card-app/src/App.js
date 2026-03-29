import React from "react";

// Student Card Component
function StudentCard({ name, course, year, image }) {
  return (
    <div style={{
      width: "250px",
      padding: "15px",
      borderRadius: "10px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      textAlign: "center",
      background: "white",
      margin: "15px"
    }}>

      <img
        src={image}
        alt="profile"
        style={{
          width: "100px",
          height: "100px",
          borderRadius: "50%"
        }}
      />

      <h3>{name}</h3>
      <p>Course: {course}</p>
      <p>Year: {year}</p>

    </div>
  );
}


// Main App
function App() {
  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      flexWrap: "wrap",
      background: "#f4f6ff",
      height: "100vh",
      alignItems: "center"
    }}>

      <StudentCard
        name="Riya"
        course="B.Tech IT"
        year="3rd Year"
        image="https://via.placeholder.com/100"
      />

      <StudentCard
        name="Aman"
        course="BCA"
        year="2nd Year"
        image="https://via.placeholder.com/100"
      />

      <StudentCard
        name="Kiran"
        course="B.Sc CS"
        year="1st Year"
        image="https://via.placeholder.com/100"
      />

    </div>
  );
}

export default App;