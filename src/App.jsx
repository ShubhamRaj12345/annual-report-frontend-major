// import { useState } from 'react'
// import { BrowserRouter, Routes, Route } from 'react-router-dom'
// import Dashboard from './Component/Dashboard'
// import AdminLogin from './Admin/AdminLogin'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="" element={<Dashboard />} />
//    <Route path="/login" element={<AdminLogin />} />

//       </Routes>
//     </BrowserRouter>
//   )
// }

// export default App





// import { useState } from 'react'
// import { BrowserRouter, Routes, Route } from 'react-router-dom'
// import Dashboard from './Component/Dashboard'
// import AdminLogin from './Admin/AdminLogin'

// function App() {
//   const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false)
//   const [currentView, setCurrentView] = useState("dashboard")

//   const handleLogin = (type) => {
//     if (type === "admin") {
//       setIsAdminLoggedIn(true);
//     }
//     setCurrentView("home");
//   };

//   const handleBack = () => {
//     setCurrentView("dashboard");
//   };

//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={
//           currentView === "login" ? (
//             <AdminLogin onLogin={handleLogin} onBack={handleBack} />
//           ) : (
//             <Dashboard 
//               isAdminLoggedIn={isAdminLoggedIn} 
//               setIsAdminLoggedIn={setIsAdminLoggedIn}
//               currentView={currentView}
//               setCurrentView={setCurrentView}
//             />
//           )
//         } />
//       </Routes>
//     </BrowserRouter>
//   )
// }

// export default App


import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './Component/Dashboard'
import AdminLogin from './Admin/AdminLogin'

function App() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false)
  const [currentView, setCurrentView] = useState("dashboard")

  const handleLogin = (type) => {
    if (type === "admin") {
      setIsAdminLoggedIn(true);
    }
    setCurrentView("home");
  };

  const handleBack = () => {
    setCurrentView("dashboard");
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          currentView === "login" ? (
            <AdminLogin onLogin={handleLogin} onBack={handleBack} />
          ) : (
            <Dashboard 
              isAdminLoggedIn={isAdminLoggedIn} 
              setIsAdminLoggedIn={setIsAdminLoggedIn}
              currentView={currentView}
              setCurrentView={setCurrentView}
            />
          )
        } />
        <Route path="/login" element={<AdminLogin onLogin={handleLogin} onBack={handleBack} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App