import React, { Suspense, useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client'
// Perfect Scrollbar
import 'react-perfect-scrollbar/dist/css/styles.css';

// Tailwind css
import './tailwind.css';

// i18n (needs to be bundled)
import './i18n';

// Router
import { RouterProvider, useNavigate, useNavigation } from 'react-router-dom';
import router from './router/index';

// Redux
import { Provider } from 'react-redux';
import store from './store/index';
import ErrorBoundary from './ErrorBoundary';
// import Subdomainpage from './Subdomainpage';
// const navigate=useNavigate();
// window.onerror = function (message, source, lineno, colno, error) {
//     navigate('*')
//     };

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
    <React.StrictMode>
        <Suspense>
            <Provider store={store}>
                {/* <Subdomainpage/> */}
                <RouterProvider router={router} />
            </Provider>
        </Suspense>
    </React.StrictMode>
);



