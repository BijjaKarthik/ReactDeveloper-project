     import React from 'react';

     function Filters({
       searchTerm, setSearchTerm, selectedLocation, setSelectedLocation,
       selectedIndustry, setSelectedIndustry, sortBy, setSortBy,
       locations, industries
     }) {
       return (
         <div className="flex flex-wrap gap-4 mb-4">
           <input
             type="text"
             placeholder="Search by name"
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
             className="border p-2 rounded"
           />
           <select
             value={selectedLocation}
             onChange={(e) => setSelectedLocation(e.target.value)}
             className="border p-2 rounded"
           >
             <option value="">All Locations</option>
             {locations.map((loc) => <option key={loc} value={loc}>{loc}</option>)}
           </select>
           <select
             value={selectedIndustry}
             onChange={(e) => setSelectedIndustry(e.target.value)}
             className="border p-2 rounded"
           >
             <option value="">All Industries</option>
             {industries.map((ind) => <option key={ind} value={ind}>{ind}</option>)}
           </select>
           <select
             value={sortBy}
             onChange={(e) => setSortBy(e.target.value)}
             className="border p-2 rounded"
           >
             <option value="name-asc">Sort by Name (A-Z)</option>
             <option value="name-desc">Sort by Name (Z-A)</option>
           </select>
         </div>
       );
     }

     export default Filters;
     