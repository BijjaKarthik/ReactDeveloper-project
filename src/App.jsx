     import React, { useState, useEffect } from 'react';
     import Filters from './components/Filters';
     import CompanyCard from './components/CompanyCard';
     import Pagination from './components/Pagination';
     import LoadingSpinner from './components/LoadingSpinner';
     import "./index.css";   // or "./tailwind.css"

     

     function App() {
       const [companies, setCompanies] = useState([]);
       const [filteredCompanies, setFilteredCompanies] = useState([]);
       const [loading, setLoading] = useState(true);
       const [error, setError] = useState(null);
       const [searchTerm, setSearchTerm] = useState('');
       const [selectedLocation, setSelectedLocation] = useState('');
       const [selectedIndustry, setSelectedIndustry] = useState('');
       const [sortBy, setSortBy] = useState('name-asc');
       const [currentPage, setCurrentPage] = useState(1);
       const itemsPerPage = 6;

       useEffect(() => {
         fetch('/data.json')
           .then((response) => response.json())
           .then((data) => {
             setCompanies(data);
             setFilteredCompanies(data);
             setLoading(false);
           })
           .catch((err) => {
             setError('Failed to load companies.');
             setLoading(false);
           });
       }, []);

       useEffect(() => {
         let filtered = companies.filter((company) => {
           return (
             company.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
             (selectedLocation === '' || company.location === selectedLocation) &&
             (selectedIndustry === '' || company.industry === selectedIndustry)
           );
         });

         // Sorting
         if (sortBy === 'name-asc') {
           filtered.sort((a, b) => a.name.localeCompare(b.name));
         } else if (sortBy === 'name-desc') {
           filtered.sort((a, b) => b.name.localeCompare(a.name));
         }

         setFilteredCompanies(filtered);
         setCurrentPage(1); // Reset to page 1 on filter change
       }, [companies, searchTerm, selectedLocation, selectedIndustry, sortBy]);

       const totalPages = Math.ceil(filteredCompanies.length / itemsPerPage);
       const paginatedCompanies = filteredCompanies.slice(
         (currentPage - 1) * itemsPerPage,
         currentPage * itemsPerPage
       );

       if (loading) return <LoadingSpinner />;
       if (error) return <div className="text-red-500 text-center mt-10">{error}</div>;

       return (
         <div className="container mx-auto p-4">
           <h1 className="text-3xl font-bold text-center mb-6">Companies Directory</h1>
           <Filters
             searchTerm={searchTerm}
             setSearchTerm={setSearchTerm}
             selectedLocation={selectedLocation}
             setSelectedLocation={setSelectedLocation}
             selectedIndustry={selectedIndustry}
             setSelectedIndustry={setSelectedIndustry}
             sortBy={sortBy}
             setSortBy={setSortBy}
             locations={[...new Set(companies.map((c) => c.location))]}
             industries={[...new Set(companies.map((c) => c.industry))]}
           />
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
             {paginatedCompanies.map((company) => (
               <CompanyCard key={company.id} company={company} />
             ))}
           </div>
           <Pagination
             currentPage={currentPage}
             totalPages={totalPages}
             onPageChange={setCurrentPage}
           />
         </div>
       );
     }

     export default App;
     