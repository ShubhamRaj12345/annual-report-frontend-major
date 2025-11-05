import React, { useState, useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  FiPlus,
  FiMoon,
  FiSun,
  FiBook,
  FiDollarSign,
  FiBarChart2,
  FiSearch,
  FiUsers,
  FiCalendar,
  FiX,
  FiSave,
  FiTrendingUp
} from "react-icons/fi";

const COLORS = ["#2563eb", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4", "#84cc16", "#f97316"];

const Researchmain = () => {
  const [researchProjects, setResearchProjects] = useState([]);
  const [displayForm, setDisplayForm] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [researchData, setResearchData] = useState({
    projectName: "",
    principalInvestigator: "",
    publicationYear: "",
    fundingAmount: "",
    researchDomain: "",
    status: "ongoing"
  });

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  // Filter projects based on search and filter
  const filteredProjects = useMemo(() => {
    return researchProjects.filter(project => {
      const matchesSearch = project.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.principalInvestigator.toLowerCase().includes(searchTerm.toLowerCase());
      
      if (activeFilter === "all") return matchesSearch;
      return matchesSearch && project.status === activeFilter;
    });
  }, [researchProjects, searchTerm, activeFilter]);

  // Pie chart data
  const chartData = useMemo(() => {
    const yearCount = {};
    researchProjects.forEach((project) => {
      yearCount[project.publicationYear] = (yearCount[project.publicationYear] || 0) + 1;
    });
    return Object.keys(yearCount).map((year) => ({
      name: year,
      value: yearCount[year],
    }));
  }, [researchProjects]);

  // Researchmain statistics
  const researchStats = useMemo(() => {
    const totalFunding = researchProjects.reduce((sum, project) => 
      sum + (parseFloat(project.fundingAmount) || 0), 0
    );
    
    const completedProjects = researchProjects.filter(project => 
      project.status === 'completed'
    ).length;

    const ongoingProjects = researchProjects.filter(project => 
      project.status === 'ongoing'
    ).length;

    return {
      totalProjects: researchProjects.length,
      completedProjects,
      ongoingProjects,
      totalFunding: totalFunding.toFixed(2)
    };
  }, [researchProjects]);

  // handle input change
  const handleInputChange = (e) => {
    setResearchData({ ...researchData, [e.target.name]: e.target.value });
  };

  // save project
  const saveResearchProject = (e) => {
    e.preventDefault();
    if (!researchData.projectName || !researchData.principalInvestigator || !researchData.publicationYear) {
      alert("Please complete all required fields");
      return;
    }
    setResearchProjects([...researchProjects, { 
      projectId: researchProjects.length + 1, 
      ...researchData 
    }]);
    setResearchData({ 
      projectName: "", 
      principalInvestigator: "", 
      publicationYear: "",
      fundingAmount: "",
      researchDomain: "",
      status: "ongoing"
    });
    setDisplayForm(false);
  };

  // cancel form
  const cancelForm = () => {
    setResearchData({ 
      projectName: "", 
      principalInvestigator: "", 
      publicationYear: "",
      fundingAmount: "",
      researchDomain: "",
      status: "ongoing"
    });
    setDisplayForm(false);
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 ${
      darkMode 
        ? 'dark bg-gray-900 text-white' 
        : 'bg-gradient-to-br from-blue-50 to-indigo-100 text-gray-800'
    }`}>
      <div className="container mx-auto px-4 py-6">
        {!displayForm ? (
          <>
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
              <div className="flex items-center space-x-4 mb-4 lg:mb-0">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl shadow-lg">
                  <FiTrendingUp className="text-3xl text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    Researchmain Analytics Dashboard
                  </h1>
                  <p className="text-gray-600 dark:text-gray-300 mt-1">
                    Monitor research initiatives and track progress metrics
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="relative">
                  <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search projects..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                
                <button 
                  onClick={toggleDarkMode}
                  className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors shadow-md"
                >
                  {darkMode ? <FiSun className="text-xl" /> : <FiMoon className="text-xl" />}
                </button>
              </div>
            </div>

            {/* Statistics Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-l-4 border-blue-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm font-medium">Total Projects</p>
                    <h3 className="text-3xl font-bold mt-2">{researchStats.totalProjects}</h3>
                  </div>
                  <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-xl">
                    <FiBook className="text-2xl text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
                <div className="flex items-center mt-4 text-sm text-green-600 dark:text-green-400">
                  <FiTrendingUp className="mr-1" />
                  <span>{researchStats.ongoingProjects} ongoing</span>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-l-4 border-green-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm font-medium">Completed</p>
                    <h3 className="text-3xl font-bold mt-2">{researchStats.completedProjects}</h3>
                  </div>
                  <div className="p-3 bg-green-100 dark:bg-green-900 rounded-xl">
                    <FiBarChart2 className="text-2xl text-green-600 dark:text-green-400" />
                  </div>
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                  Researchmain completed
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-l-4 border-yellow-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm font-medium">Publications</p>
                    <h3 className="text-3xl font-bold mt-2">8</h3>
                  </div>
                  <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-xl">
                    <FiUsers className="text-2xl text-yellow-600 dark:text-yellow-400" />
                  </div>
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                  Peer-reviewed papers
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-l-4 border-purple-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm font-medium">Total Funding</p>
                    <h3 className="text-3xl font-bold mt-2">₹{researchStats.totalFunding}Cr</h3>
                  </div>
                  <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-xl">
                    <FiDollarSign className="text-2xl text-purple-600 dark:text-purple-400" />
                  </div>
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                  Researchmain grants
                </div>
              </div>
            </div>

            {/* Charts and Visualization */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold">Project Distribution by Year</h2>
                  <FiCalendar className="text-gray-400" />
                </div>
                {researchProjects.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={chartData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        innerRadius={60}
                        paddingAngle={2}
                        label={({ name, value }) => `${name}: ${value}`}
                      >
                        {chartData.map((entry, index) => (
                          <Cell
                            key={`segment-${index}`} 
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex flex-col items-center justify-center h-64 text-gray-500 dark:text-gray-400">
                    <FiBarChart2 className="text-4xl mb-4 opacity-50" />
                    <p>No research data available</p>
                    <p className="text-sm mt-2">Add projects to see visualization</p>
                  </div>
                )}
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
                <h2 className="text-xl font-semibold mb-6">Researchmain Overview</h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <span className="font-medium">Active Projects</span>
                    <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
                      {researchStats.ongoingProjects}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <span className="font-medium">Completed Projects</span>
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm">
                      {researchStats.completedProjects}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <span className="font-medium">Researchmain Domains</span>
                    <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm">
                      {new Set(researchProjects.map(p => p.researchDomain)).size}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                    <span className="font-medium">Principal Investigators</span>
                    <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm">
                      {new Set(researchProjects.map(p => p.principalInvestigator)).size}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Researchmain Projects Table */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
                  <div>
                    <h2 className="text-2xl font-bold">Researchmain Portfolio</h2>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">
                      Manage and track all research projects
                    </p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => setActiveFilter("all")}
                        className={`px-4 py-2 rounded-lg transition-colors ${
                          activeFilter === "all" 
                            ? "bg-blue-500 text-white" 
                            : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                        }`}
                      >
                        All
                      </button>
                      <button 
                        onClick={() => setActiveFilter("ongoing")}
                        className={`px-4 py-2 rounded-lg transition-colors ${
                          activeFilter === "ongoing" 
                            ? "bg-yellow-500 text-white" 
                            : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                        }`}
                      >
                        Ongoing
                      </button>
                      <button 
                        onClick={() => setActiveFilter("completed")}
                        className={`px-4 py-2 rounded-lg transition-colors ${
                          activeFilter === "completed" 
                            ? "bg-green-500 text-white" 
                            : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                        }`}
                      >
                        Completed
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => setDisplayForm(true)}
                      className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all shadow-lg"
                    >
                      <FiPlus className="text-lg" />
                      <span>New Project</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Project
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Lead Researcher
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Year
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Domain
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {filteredProjects.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="px-6 py-12 text-center">
                          <div className="flex flex-col items-center text-gray-500 dark:text-gray-400">
                            <FiBook className="text-4xl mb-4 opacity-50" />
                            <p className="text-lg">No research projects found</p>
                            <p className="text-sm mt-2">
                              {researchProjects.length === 0 
                                ? "Get started by adding your first research project" 
                                : "Try adjusting your search or filter criteria"}
                            </p>
                            {researchProjects.length === 0 && (
                              <button 
                                onClick={() => setDisplayForm(true)}
                                className="mt-4 flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                              >
                                <FiPlus />
                                <span>Add First Project</span>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ) : (
                      filteredProjects.map((project, index) => (
                        <tr key={project.projectId} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">
                                {project.projectName}
                              </p>
                              {project.fundingAmount && (
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                  ₹{project.fundingAmount} Cr
                                </p>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center">
                              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mr-3">
                                <FiUsers className="text-blue-600 dark:text-blue-400 text-sm" />
                              </div>
                              {project.principalInvestigator}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                              {project.publicationYear}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                            {project.researchDomain || "Not specified"}
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                              project.status === 'completed' 
                                ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                                : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                            }`}>
                              {project.status === 'completed' ? 'Completed' : 'Ongoing'}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : (
          // Project Submission Form
          <div className="max-w-2xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-2xl font-bold">Register New Researchmain Project</h2>
                  <p className="text-gray-600 dark:text-gray-300 mt-1">
                    Add details about your research initiative
                  </p>
                </div>
                <button 
                  onClick={cancelForm}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <FiX className="text-xl" />
                </button>
              </div>

              <form className="space-y-6" onSubmit={saveResearchProject}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Project Title *
                    </label>
                    <input
                      type="text"
                      name="projectName"
                      placeholder="Enter research project title"
                      value={researchData.projectName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Principal Investigator *
                    </label>
                    <input
                      type="text"
                      name="principalInvestigator"
                      placeholder="Enter principal investigator name"
                      value={researchData.principalInvestigator}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Publication Year *
                    </label>
                    <input
                      type="number"
                      name="publicationYear"
                      placeholder="YYYY"
                      min="2000"
                      max="2030"
                      value={researchData.publicationYear}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Funding Amount (Cr)
                    </label>
                    <input
                      type="number"
                      name="fundingAmount"
                      placeholder="Enter funding amount"
                      step="0.01"
                      value={researchData.fundingAmount}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Researchmain Domain
                    </label>
                    <select
                      name="researchDomain"
                      value={researchData.researchDomain}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                    >
                      <option value="">Select Domain</option>
                      <option value="Computer Science">Computer Science</option>
                      <option value="Biotechnology">Biotechnology</option>
                      <option value="Renewable Energy">Renewable Energy</option>
                      <option value="Healthcare">Healthcare</option>
                      <option value="Artificial Intelligence">Artificial Intelligence</option>
                      <option value="Environmental Science">Environmental Science</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Project Status
                    </label>
                    <select
                      name="status"
                      value={researchData.status}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                    >
                      <option value="ongoing">Ongoing</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <button 
                    type="button" 
                    onClick={cancelForm}
                    className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    Discard
                  </button>
                  <button 
                    type="submit" 
                    className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all shadow-lg"
                  >
                    <FiSave className="text-lg" />
                    <span>Save Research Project</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Researchmain;