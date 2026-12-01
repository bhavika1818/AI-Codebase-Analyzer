
import './App.css'
import Sidebar from './components/Sidebar'
import RepoCard from './components/RepoCard'
import Counter from './components/Counter'

function App() {
  return (
    <div>
      <Sidebar />

      <h1>My Repositories</h1>

      <RepoCard
        name="AI Chatbot"
        description="An intelligent chatbot application."
        language="JavaScript"
      />

      <RepoCard
        name="E-commerce Website"
        description="An online shopping platform."
        language="React"
      />

      <RepoCard
        name="Portfolio Website"
        description="My personal portfolio."
        language="HTML and CSS"
      />

    <Counter />
    </div>
  )
}

export default App
