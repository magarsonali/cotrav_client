import { PropsWithChildren, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from './store';
import { toggleRTL, toggleTheme, toggleLocale, toggleMenu, toggleLayout, toggleAnimation, toggleNavbar, toggleSemidark } from './store/themeConfigSlice';
import store from './store';

function App({ children }: PropsWithChildren) {
    const themeConfig = useSelector((state: IRootState) => state.themeConfig);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(toggleTheme(localStorage.getItem('theme') || themeConfig.theme));
        dispatch(toggleMenu(localStorage.getItem('menu') || themeConfig.menu));
        dispatch(toggleLayout(localStorage.getItem('layout') || themeConfig.layout));
        dispatch(toggleRTL(localStorage.getItem('rtlClass') || themeConfig.rtlClass));
        dispatch(toggleAnimation(localStorage.getItem('animation') || themeConfig.animation));
        dispatch(toggleNavbar(localStorage.getItem('navbar') || themeConfig.navbar));
        dispatch(toggleLocale(localStorage.getItem('i18nextLng') || themeConfig.locale));
        dispatch(toggleSemidark(localStorage.getItem('semidark') || themeConfig.semidark));
    }, [dispatch, themeConfig.theme, themeConfig.menu, themeConfig.layout, themeConfig.rtlClass, themeConfig.animation, themeConfig.navbar, themeConfig.locale, themeConfig.semidark]);

    return (
        <div
            className={`${(store.getState().themeConfig.sidebar && 'toggle-sidebar') || ''} ${themeConfig.menu} ${themeConfig.layout} ${
                themeConfig.rtlClass
            } main-section antialiased relative font-nunito text-sm font-normal`}
        >
            {children}
        </div>
        
    );
}

export default App;


// import { PropsWithChildren, useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { IRootState } from './store';
// import { toggleRTL, toggleTheme, toggleLocale, toggleMenu, toggleLayout, toggleAnimation, toggleNavbar, toggleSemidark } from './store/themeConfigSlice';
// import store from './store';

// function App({ children }: PropsWithChildren) {
//     const [hasError, setHasError] = useState(false);
//     const themeConfig = useSelector((state: IRootState) => state.themeConfig);
//     const dispatch = useDispatch();

//     useEffect(() => {
//         // Function to simulate a network request and handle connection errors
//         const simulateNetworkRequest = async () => {
//             try {
//                 // Simulate a request to your backend (replace this with actual request)
//                 const response = await fetch('http://demo.cotrav.com:5173/');
//                 if (!response.ok) {
//                     throw new Error('Network response was not ok');
//                 }

//                 // Dispatch theme configuration if the request is successful
//                 dispatch(toggleTheme(localStorage.getItem('theme') || themeConfig.theme));
//                 dispatch(toggleMenu(localStorage.getItem('menu') || themeConfig.menu));
//                 dispatch(toggleLayout(localStorage.getItem('layout') || themeConfig.layout));
//                 dispatch(toggleRTL(localStorage.getItem('rtlClass') || themeConfig.rtlClass));
//                 dispatch(toggleAnimation(localStorage.getItem('animation') || themeConfig.animation));
//                 dispatch(toggleNavbar(localStorage.getItem('navbar') || themeConfig.navbar));
//                 dispatch(toggleLocale(localStorage.getItem('i18nextLng') || themeConfig.locale));
//                 dispatch(toggleSemidark(localStorage.getItem('semidark') || themeConfig.semidark));
//             } catch (error) {
//                 console.error("Network error:", error); // Log the error
//                 setHasError(true); // Set state to show fallback UI
//             }
//         };

//         simulateNetworkRequest();
//     }, [dispatch, themeConfig]);

//     if (hasError) {
//         return <h1>HELLO WORLD</h1>; // Display HELLO WORLD if there is a connection error
//     }

//     return (
//         <div
//             className={`${(store.getState().themeConfig.sidebar && 'toggle-sidebar') || ''} ${themeConfig.menu} ${themeConfig.layout} ${
//                 themeConfig.rtlClass
//             } main-section antialiased relative font-nunito text-sm font-normal`}
//         >
//             {children} {/* Render the children components */}
//         </div>
//     );
// }

// export default App;
