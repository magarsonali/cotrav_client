// const Error = () => {
//     return (
//         <div>
//             <h1>Error</h1>
//         </div>
//     );
// };

// export default Error;



import React from 'react';
import { useNavigate } from 'react-router-dom'; // React Router's hook for navigation

const Error = () => {
    const navigate = useNavigate();
    const userRole = sessionStorage.getItem('userRole');
    // Dummy check for logged-in status (replace with actual login check logic)
   
    const handleRedirect = () => {
        if (userRole) {
            
            navigate(`/${userRole.charAt(0).toUpperCase() + userRole.slice(1)}/Dashboard`);
        } else {
            
            navigate('/');
        }
    };

    return (
        <div style={{ textAlign: 'center', padding: '5px' }}>
            <img 
                src="/assets/images/404.webp"
                alt="Error"
                style={{ width: '100%', height: '100%', margin: 'auto' }} // Adjust size as needed
            />
            {/* <p>Please try refreshing the page or click below to continue.</p> */}
            <button 
                onClick={handleRedirect} 
                style={{
                    padding: '5px 10px',
                    fontSize: '12px',
                    backgroundColor: '#785eff',
                    color: 'white',
                    marginTop: '10px',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    transition: 'background-color 0.3s',
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#644ed4'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#785eff'}
            >
                GO TO HOMEPAGE
            </button>
            
        </div>
    );
};

export default Error;



