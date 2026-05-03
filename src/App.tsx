import { useState } from 'react'
import './App.css'

interface Project {
  id: number
  title: string
  description: string
  technologies: string[]
  image: string
  link: string
}

function App() {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: 1,
      title: 'E-commerce Platform',
      description: 'A full-stack e-commerce application built with React and Node.js',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
      image: 'https://via.placeholder.com/300x200',
      link: '#'
    },
    {
      id: 2,
      title: 'Weather App',
      description: 'A responsive weather application using OpenWeather API',
      technologies: ['React', 'TypeScript', 'CSS'],
      image: 'https://via.placeholder.com/300x200',
      link: '#'
    },
    {
      id: 3,
      title: 'Task Manager',
      description: 'A productivity app for managing daily tasks and projects',
      technologies: ['Vue.js', 'Firebase', 'Tailwind CSS'],
      image: 'https://via.placeholder.com/300x200',
      link: '#'
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [newProject, setNewProject] = useState<Omit<Project, 'id'>>({
    title: '',
    description: '',
    technologies: [],
    image: '',
    link: ''
  })

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  const handleAddProject = () => {
    if (newProject.title && newProject.description) {
      const project: Project = {
        ...newProject,
        id: Date.now()
      }
      setProjects([...projects, project])
      setNewProject({
        title: '',
        description: '',
        technologies: [],
        image: '',
        link: ''
      })
      setShowForm(false)
    }
  }

  const handleTechChange = (techString: string) => {
    const techs = techString.split(',').map(tech => tech.trim()).filter(tech => tech)
    setNewProject({ ...newProject, technologies: techs })
  }

  return (
    <div className="app">
      <header className="header">
        <h1>My Project Showcase</h1>
        <div className="search-container">
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button onClick={() => setShowForm(true)} className="add-button">
            Add Project
          </button>
        </div>
      </header>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Add New Project</h2>
            <form onSubmit={(e) => { e.preventDefault(); handleAddProject(); }}>
              <input
                type="text"
                placeholder="Project Title"
                value={newProject.title}
                onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                required
              />
              <textarea
                placeholder="Project Description"
                value={newProject.description}
                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Technologies (comma-separated)"
                value={newProject.technologies.join(', ')}
                onChange={(e) => handleTechChange(e.target.value)}
              />
              <input
                type="url"
                placeholder="Image URL"
                value={newProject.image}
                onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
              />
              <input
                type="url"
                placeholder="Project Link"
                value={newProject.link}
                onChange={(e) => setNewProject({ ...newProject, link: e.target.value })}
              />
              <div className="modal-buttons">
                <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit">Add Project</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <main className="projects-grid">
        {filteredProjects.map(project => (
          <div key={project.id} className="project-card">
            <img src={project.image} alt={project.title} className="project-image" />
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="technologies">
                {project.technologies.map(tech => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                View Project
              </a>
            </div>
          </div>
        ))}
      </main>
    </div>
  )
}

export default App
