// const Error = () => {
//     return (
//         <div>
//             <h1>Error</h1>
//         </div>
//     );
// };

// export default Error;



import React, { useEffect, useState } from 'react';
import { Link, useRouteError } from 'react-router-dom';
import { useNavigate } from 'react-router-dom'; // React Router's hook for navigation

const Error = () => {
    const navigate = useNavigate();
    const userRole = localStorage.getItem('userRole');
    const currentRole = localStorage.getItem('currentRole');
    const storedThemeColor=localStorage.getItem(`${currentRole}_colors`);
  if (storedThemeColor) {
      const themeColor = JSON.parse(storedThemeColor);
      document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body["main color"]);
  
      document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body["Hover-color"]);
    }
    // Dummy check for logged-in status (replace with actual login check logic)
   
    const handleRedirect = () => {
        if (userRole) {
            navigate(`/${userRole.charAt(0).toUpperCase() + userRole.slice(1)}/Dashboard`);
        } else {
            
            navigate('/');
        }
    };
    const error: any = useRouteError();
  const errorMessage = error?.message?.includes('formatted_address')
    ? 'The address could not be retrieved. Please check your input.'
    : error?.statusText || error?.message;
    //Subdomain
 const Hostname = window.location.hostname;
    const parts = Hostname.split('.');
    const Host_Name = parts[0];
    const[Logo ,setLogo] = useState('');
    useEffect(()=>{
        if(Host_Name === 'innovatiview'){
          setLogo("/assets/images/Innovative_logo.svg")
        }else{
            setLogo("/assets/images/taxivaxi_logo.svg");
        }
    })
    return (
        <div>
            <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 20px', backgroundColor: '#fff', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                {/* <Link to="/">
                                {' '} */}
                                <img
                                    className="w-8 ltr:-ml-1 rtl:-mr-1 inline"
                                    onClick= {handleRedirect}
                                    style={{ width: '200px', height: '50px' }}
                                    src={`${Logo}`}
                                    alt="logo"
                                />
                            {/* </Link> */}
                </div>
                {/* <div style={{ fontSize: '16px', color: '#333' }}>
                    Current Role: <span style={{ fontWeight: 'bold' }}>User Role Here</span>
                </div> */}
            </header>
            <div style={{ textAlign: 'center', padding: '5px' }}>
                <img 
                    src="/assets/images/Artboard4.png"
                    alt="Error"
                    className="responsive-image" // Added class for media query
                />
                {/* <h1 style={{ fontSize: '24px', color: '#333' }}>Please try refreshing the page or click below to continue.</h1> */}
                <button 
                    onClick={handleRedirect} 
                    className="responsive-button" // Added class for button styling
                    style={{ marginTop: '10px'}}
                >
                    GO TO HOMEPAGE
                </button>
                
            </div>
        </div>
    );
};

export default Error;



