     import React from 'react';

     function CompanyCard({ company }) {
       return (
         <div className="bg-white shadow-md rounded-lg p-4">
           <h2 className="text-xl font-semibold">{company.name}</h2>
           <p className="text-gray-600">{company.location}</p>
           <p className="text-gray-600">{company.industry}</p>
           <p className="mt-2">{company.description}</p>
         </div>
       );
     }

     export default CompanyCard;
     