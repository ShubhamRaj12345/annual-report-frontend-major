// import { useState } from "react";
// import SISTecLogo from "../assets/SISTec_Logo.jpeg";

// const AdminLogin = ({ onLogin, onBack }) => {
//   const [loginType, setLoginType] = useState("admin"); // student, faculty, admin
//   const [formData, setFormData] = useState({
//     username: "",
//     password: "",
//     rememberMe: false
//   });

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Here you would typically validate credentials
//     // For now, we'll just call the onLogin function
//     onLogin(loginType);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-900 to-indigo-800 text-white">
//       {/* Animated Background Elements */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-0 left-0 w-72 h-72 bg-blue-600 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
//         <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600 rounded-full filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
//       </div>

//       <header className="fixed top-0 w-full z-50 bg-white/10 backdrop-blur-md border-b border-white/10 shadow-lg">
//         <div className="w-full px-6 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-4">
//               <img
//                 src={SISTecLogo}
//                 alt="SISTec Logo"
//                 className="h-16 w-16 rounded-xl shadow-lg"
//               />
//               <div>
//                 <h1 className="text-2xl md:text-4xl font-bold text-white">
//                   Annual Report Portal
//                 </h1>
//                 <p className="text-sm mt-1 text-blue-200">
//                   Sagar Institute of Science & Technology
//                 </p>
//               </div>
//             </div>
//             <button
//               onClick={onBack}
//               className="bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300 backdrop-blur-sm border border-white/20 hover:scale-105"
//             >
//               Back to Dashboard
//             </button>
//           </div>
//         </div>
//       </header>

//       <div className="pt-32 pb-20 px-6">
//         <div className="max-w-4xl mx-auto">
//           <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
//             <div className="text-center mb-8">
//               <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
//                 Login Portal
//               </h2>
//               <p className="text-blue-100">Access your account with secure login</p>
//             </div>

//             {/* Login Type Selector */}
//             <div className="flex justify-center mb-8">
//               <div className="bg-white/10 rounded-xl p-1 flex">
//                 {["student", "faculty", "admin"].map((type) => (
//                   <button
//                     key={type}
//                     onClick={() => setLoginType(type)}
//                     className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
//                       loginType === type
//                         ? "bg-white text-blue-700 shadow-lg"
//                         : "text-white hover:bg-white/10"
//                     }`}
//                   >
//                     {type.charAt(0).toUpperCase() + type.slice(1)} Login
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Login Form */}
//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div>
//                 <label className="block text-white mb-2 font-medium">
//                   {loginType === "admin" ? "Admin ID" : 
//                     loginType === "faculty" ? "Faculty ID" : "Student ID"}
//                 </label>
//                 <input 
//                   type="text" 
//                   name="username"
//                   value={formData.username}
//                   onChange={handleInputChange}
//                   className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
//                   placeholder={`Enter your ${loginType} ID`}
//                   required
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-white mb-2 font-medium">Password</label>
//                 <input 
//                   type="password" 
//                   name="password"
//                   value={formData.password}
//                   onChange={handleInputChange}
//                   className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
//                   placeholder="Enter your password"
//                   required
//                 />
//               </div>

//               {/* Remember Me & Forgot Password */}
//               <div className="flex items-center justify-between">
//                 <label className="flex items-center text-white">
//                   <input 
//                     type="checkbox" 
//                     name="rememberMe"
//                     checked={formData.rememberMe}
//                     onChange={handleInputChange}
//                     className="rounded border-white/30 text-blue-600 focus:ring-blue-500" 
//                   />
//                   <span className="ml-2">Remember me</span>
//                 </label>
//                 <a href="#" className="text-blue-300 hover:text-blue-200 text-sm">
//                   Forgot Password?
//                 </a>
//               </div>
              
//               <button 
//                 type="submit"
//                 className="w-full bg-white text-blue-700 hover:bg-blue-50 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
//               >
//                 Sign In
//               </button>
//             </form>

//             {/* Additional Links */}
//             <div className="text-center mt-6">
//               <p className="text-blue-200">
//                 Don't have an account?{" "}
//                 <a href="#" className="text-white hover:underline font-semibold">
//                   Contact Administration
//                 </a>
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminLogin;





// import { useState } from "react";
// import SISTecLogo from "../assets/SISTec_Logo.jpeg";

// const AdminLogin = ({ onLogin, onBack }) => {
//   const [loginType, setLoginType] = useState("admin"); // student, faculty, admin
//   const [formData, setFormData] = useState({
//     username: "",
//     password: "",
//     rememberMe: false
//   });

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Here you would typically validate credentials
//     // For now, we'll just call the onLogin function
//     onLogin(loginType);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-900 to-indigo-800 text-white">
//       {/* Animated Background Elements */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-0 left-0 w-72 h-72 bg-blue-600 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
//         <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600 rounded-full filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
//       </div>

//       <header className="fixed top-0 w-full z-50 bg-white/10 backdrop-blur-md border-b border-white/10 shadow-lg">
//         <div className="w-full px-6 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-4">
//               <img
//                 src={SISTecLogo}
//                 alt="SISTec Logo"
//                 className="h-16 w-16 rounded-xl shadow-lg"
//               />
//               <div>
//                 <h1 className="text-2xl md:text-4xl font-bold text-white">
//                   Annual Report Portal
//                 </h1>
//                 <p className="text-sm mt-1 text-blue-200">
//                   Sagar Institute of Science & Technology
//                 </p>
//               </div>
//             </div>
//             <button
//               onClick={onBack}
//               className="bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300 backdrop-blur-sm border border-white/20 hover:scale-105"
//             >
//               Back to Dashboard
//             </button>
//           </div>
//         </div>
//       </header>

//       <div className="pt-32 pb-20 px-6">
//         <div className="max-w-4xl mx-auto">
//           <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
//             <div className="text-center mb-8">
//               <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
//                 Login Portal
//               </h2>
//               <p className="text-blue-100">Access your account with secure login</p>
//             </div>

//             {/* Login Type Selector */}
//             <div className="flex justify-center mb-8">
//               <div className="bg-white/10 rounded-xl p-1 flex">
//                 {["student", "faculty", "admin"].map((type) => (
//                   <button
//                     key={type}
//                     onClick={() => setLoginType(type)}
//                     className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
//                       loginType === type
//                         ? "bg-white text-blue-700 shadow-lg"
//                         : "text-white hover:bg-white/10"
//                     }`}
//                   >
//                     {type.charAt(0).toUpperCase() + type.slice(1)} Login
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Login Form */}
//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div>
//                 <label className="block text-white mb-2 font-medium">
//                   {loginType === "admin" ? "Admin ID" : 
//                     loginType === "faculty" ? "Faculty ID" : "Student ID"}
//                 </label>
//                 <input 
//                   type="text" 
//                   name="username"
//                   value={formData.username}
//                   onChange={handleInputChange}
//                   className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
//                   placeholder={`Enter your ${loginType} ID`}
//                   required
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-white mb-2 font-medium">Password</label>
//                 <input 
//                   type="password" 
//                   name="password"
//                   value={formData.password}
//                   onChange={handleInputChange}
//                   className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
//                   placeholder="Enter your password"
//                   required
//                 />
//               </div>

//               {/* Remember Me & Forgot Password */}
//               <div className="flex items-center justify-between">
//                 <label className="flex items-center text-white">
//                   <input 
//                     type="checkbox" 
//                     name="rememberMe"
//                     checked={formData.rememberMe}
//                     onChange={handleInputChange}
//                     className="rounded border-white/30 text-blue-600 focus:ring-blue-500" 
//                   />
//                   <span className="ml-2">Remember me</span>
//                 </label>
//                 <a href="#" className="text-blue-300 hover:text-blue-200 text-sm">
//                   Forgot Password?
//                 </a>
//               </div>
              
//               <button 
//                 type="submit"
//                 className="w-full bg-white text-blue-700 hover:bg-blue-50 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
//               >
//                 Sign In
//               </button>
//             </form>

//             {/* Additional Links */}
//             <div className="text-center mt-6">
//               <p className="text-blue-200">
//                 Don't have an account?{" "}
//                 <a href="#" className="text-white hover:underline font-semibold">
//                   Contact Administration
//                 </a>
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminLogin;

import { useState } from "react";
import SISTecLogo from "../assets/SISTec_Logo.jpeg";

const AdminLogin = ({ onLogin, onBack }) => {
  const [loginType, setLoginType] = useState("admin"); // student, faculty, admin
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    rememberMe: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically validate credentials
    // For now, we'll just call the onLogin function
    onLogin(loginType);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-indigo-800 text-white">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-600 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600 rounded-full filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
      </div>

      <header className="fixed top-0 w-full z-50 bg-white/10 backdrop-blur-md border-b border-white/10 shadow-lg">
        <div className="w-full px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img
                src={SISTecLogo}
                alt="SISTec Logo"
                className="h-16 w-16 rounded-xl shadow-lg"
              />
              <div>
                <h1 className="text-2xl md:text-4xl font-bold text-white">
                  Annual Report Portal
                </h1>
                <p className="text-sm mt-1 text-blue-200">
                  Sagar Institute of Science & Technology
                </p>
              </div>
            </div>
            <button
              onClick={onBack}
              className="bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300 backdrop-blur-sm border border-white/20 hover:scale-105"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </header>

      <div className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Login Portal
              </h2>
              <p className="text-blue-100">Access your account with secure login</p>
            </div>

            {/* Login Type Selector */}
            <div className="flex justify-center mb-8">
              <div className="bg-white/10 rounded-xl p-1 flex">
                {["student", "faculty", "admin"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setLoginType(type)}
                    className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                      loginType === type
                        ? "bg-white text-blue-700 shadow-lg"
                        : "text-white hover:bg-white/10"
                    }`}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)} Login
                  </button>
                ))}
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-white mb-2 font-medium">
                  {loginType === "admin" ? "Admin ID" : 
                    loginType === "faculty" ? "Faculty ID" : "Student ID"}
                </label>
                <input 
                  type="text" 
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                  placeholder={`Enter your ${loginType} ID`}
                  required
                />
              </div>
              
              <div>
                <label className="block text-white mb-2 font-medium">Password</label>
                <input 
                  type="password" 
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                  placeholder="Enter your password"
                  required
                />
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center text-white">
                  <input 
                    type="checkbox" 
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleInputChange}
                    className="rounded border-white/30 text-blue-600 focus:ring-blue-500" 
                  />
                  <span className="ml-2">Remember me</span>
                </label>
                <a href="#" className="text-blue-300 hover:text-blue-200 text-sm">
                  Forgot Password?
                </a>
              </div>
              
              <button 
                type="submit"
                className="w-full bg-white text-blue-700 hover:bg-blue-50 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Sign In
              </button>
            </form>

            {/* Additional Links */}
            <div className="text-center mt-6">
              <p className="text-blue-200">
                Don't have an account?{" "}
                <a href="#" className="text-white hover:underline font-semibold">
                  Contact Administration
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;