import { useState } from 'react'
import './App.css'
import FormikForm from './components/FormikForm'
import HookForm from './components/HookForm'

function App() {
  const [activeForm, setActiveForm] = useState<'formik' | 'hook'>('formik')

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>React Form Validation Demo</h1>
        <p>Демонстрація роботи з формами та валідацією даних</p>
      </header>

      <div className="form-switcher">
        <button
          className={activeForm === 'formik' ? 'active' : ''}
          onClick={() => setActiveForm('formik')}
        >
          Formik + Yup
        </button>
        <button
          className={activeForm === 'hook' ? 'active' : ''}
          onClick={() => setActiveForm('hook')}
        >
          React Hook Form
        </button>
      </div>

      <main>
        {activeForm === 'formik' ? <FormikForm /> : <HookForm />}
      </main>
    </div>
  )
}

export default App
