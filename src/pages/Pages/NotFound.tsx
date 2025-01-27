import React from 'react';
import { Link } from 'react-router-dom';

const Window= ()=>{
    window.location.reload();
}

const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 text-gray-800">
       
                   <div>
                   <img src="/assets/images/Access Denied-05.png" alt="File not available" className="w-full h-full" />
                   </div>
                    
      <button
       onClick={Window}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Go Back to Home
      </button>
    </div>
  );
};

export default NotFoundPage;
