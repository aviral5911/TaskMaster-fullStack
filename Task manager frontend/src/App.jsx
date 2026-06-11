import Landing from './components/Landing/Landing';
import Login from './components/Login/Login';
import Register from './components/Register/Register';
import Task from './components/HomePage/Task';
import AddTask from './components/AddTask/AddTask';
import './App.css'
import { BrowserRouter, Routes, Route , Navigate} from "react-router-dom";
import ProtectedRoute from './components/Login/ProtectedRoute';




function App() {

  return (

    <BrowserRouter>
      <Routes>

        {/* Public routes */}
        <Route path='/' element={<Landing />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route path='/tasks' element={<Task />} />
          <Route path='/tasks/add' element={<AddTask />} />
          <Route path='/tasks/edit/:id' element={<AddTask />} />
        </Route>

        {/* Optional fallback */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>

  )

}

export default App