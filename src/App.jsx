import React, { useState, useEffect } from 'react';
import './App.css';
import profileImage from './assets/hero.png'; 

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  const showSection = (sectionId) => {
    setActiveSection(sectionId);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSection]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sections = {
    home: (
      <section className="about-section">
        <h2>👋 About Me</h2>
        <div className="about-container">
          <img src={profileImage} alt="Anjeleca Avila" />
          <div className="about-text">
            <p>Hi, I'm <strong>Anjeleca Avila</strong>. I am 21 years old, live in Abra De Ilog, Occidental Mindoro. As of now I am a third year college student.</p>
            <p><strong>🎓 Biggest Accomplishment:</strong> My greatest achievements so far are completing my school requirements, learning basic programming skills, and finishing our defense last year.</p>
            <p><strong>💡 Area of Interest:</strong> I am interested in creating websites and web applications, especially learning how both the frontend and backend work together.</p>
            <p><strong>🚀 Goals:</strong> My goal is to learn basic IT skills, improve my knowledge in computers and technology, and finish my studies so I can have a stable job in the future.</p>
          </div>
        </div>
      </section>
    ),
    skills: (
      <section className="skills-section">
        <h2>🛠️ Skills</h2>
        <ul>
          <li><strong>💻 Programming Languages:</strong> JavaScript, Python, HTML, CSS</li>
          <li><strong>🔧 Tools/Frameworks:</strong> VS Code, Git</li>
          <li><strong>🌐 Platforms:</strong> GitHub</li>
        </ul>
      </section>
    ),
    projects: (
      <section className="projects-section">
        <h2>📁 Projects</h2>
        <div className="project">
          <h3>🌐 Project 1: Web Portfolio</h3>
          <p><strong>📝 Description:</strong> A web portfolio is a personal website that shows information about me, my skills, projects, and interests in IT. It is used to present what I have learned and what I want to build in the future.</p>
          <p><strong>⚙️ Technologies:</strong> HTML, CSS, JavaScript.</p>
        </div>
        <div className="project">
          <h3>🧮 Project 2: Simple Calculator</h3>
          <p><strong>📝 Description:</strong> A simple calculator is a basic application that can perform simple math operations such as addition, subtraction, multiplication, and division. It helps users easily calculate numbers.</p>
          <p><strong>⚙️ Technologies:</strong> VSCode, CSS.</p>
        </div>
      </section>
    ),
    reflection: (
      <section className="reflection-section">
        <h2>🤔 Reflection</h2>
        <ul>
          <li>
            <strong>🔍 What technologies did you use and why?</strong> HTML for structure, CSS for styling to make it visually appealing, and JS for interactivity.
          </li>
          <li>
            <strong>😊 Which parts were easiest?</strong> Adding content and basic HTML structure.
          </li>
          <li>
            <strong>😅 Which parts were most challenging?</strong>  most challenging parts were fixing image import errors and improving the design.
            I had issues with incorrect file paths and filenames, and it was also difficult to add animations and make the layout responsive and interactive.
          </li>
          <li>
            <strong>🎯 What technologies are you most interested in learning?</strong> I am interested in learning web development, networking, and databases because they will help me build better and more functional applications.
          </li>
          <li>
            <strong>🏗️ What kind of applications do you want to build?</strong> I want to build simple and useful applications such as websites, basic systems, and tools that can help people solve everyday problems and make tasks easier.
          </li>
        </ul>
      </section>
    )
  };

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <h1>Hi I'm Anjeleca Avila</h1>
        <nav className="nav">
          <button 
            className={activeSection === 'home' ? 'active' : ''} 
            onClick={() => showSection('home')}
          >
            Home
          </button>
          <button 
            className={activeSection === 'skills' ? 'active' : ''} 
            onClick={() => showSection('skills')}
          >
            Skills
          </button>
          <button 
            className={activeSection === 'projects' ? 'active' : ''} 
            onClick={() => showSection('projects')}
          >
            Projects
          </button>
          <button 
            className={activeSection === 'reflection' ? 'active' : ''} 
            onClick={() => showSection('reflection')}
          >
            Reflection
          </button>
        </nav>
      </header>

      {/* Main Content */}
      <main className="main">
        <div className="content">
          {sections[activeSection]}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2024 Anjeleca Avila. All rights reserved.</p>
      </footer>

      {/* Scroll to Top Button */}
      <button 
        className={`scroll-to-top ${showScrollTop ? 'show' : ''}`} 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        title="Scroll to top"
      >
        ↑
      </button>
    </div>
  );
};

export default App;