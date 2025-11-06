import React from 'react';

// Base class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  getInfo() {
    return `${this.name} is ${this.age} years old.`;
  }
}

// Student subclass extending Person
class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  getInfo() {
    return `${this.name} is a ${this.age}-year-old student enrolled in ${this.course}.`;
  }
}

// Teacher subclass extending Person
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  getInfo() {
    return `${this.name} is a ${this.age}-year-old teacher who teaches ${this.subject}.`;
  }
}

function App() {
  // Create instances
  const student1 = new Student('Alice', 20, 'Computer Science');
  const teacher1 = new Teacher('Mr. Johnson', 40, 'Mathematics');

  return (
    <div style={styles.container}>
      <h2>Person Class Hierarchy Demo</h2>

      <div style={styles.card}>
        <h3>Student Info</h3>
        <p>{student1.getInfo()}</p>
      </div>

      <div style={styles.card}>
        <h3>Teacher Info</h3>
        <p>{teacher1.getInfo()}</p>
      </div>
    </div>
  );
}

// Simple inline styling
const styles = {
  container: {
    textAlign: 'center',
    border: '1px solid #000',
    padding: '20px',
    margin: '30px',
  },
  card: {
    border: '1px solid #ccc',
    borderRadius: '10px',
    padding: '15px',
    margin: '10px auto',
    width: '400px',
    backgroundColor: '#f9f9f9',
  },
};

export default App;
