import React, { Component, ReactNode, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

interface ErrorBoundaryProps {
    children: ReactNode;
}

interface ErrorBoundaryState {
    hasError: boolean;
}
const App = () => {
    const location=useLocation();
    const [hasError, setHasError] = useState(false);
  
    useEffect(() => {
      fetch("https://portal.cotrav.co/")
        .then((response) => {
          if (!response.ok) throw new Error("Network response was not ok");
          return response.json();
        })
        .catch(() => {
          setHasError(true);
        });
    }, []);
    const Window= ()=>{
        window.location.reload();
    } 
    if (hasError) {
      return (
        <div className="flex items-center justify-center h-screen bg-gray-100 text-red-600">
            <div>
                <img src="/assets/images/Artboard4.png" alt="File not available" className="w-full h-full" />
            </div>
          <button onClick={Window}></button>
        </div>
      );
    }
  
    return <div>Your App Content</div>;
  };

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        console.error("ErrorBoundary caught an error", error, errorInfo);
    }

    handleReset = () => {
        this.setState({ hasError: false });
    };

    render() {
        if (this.state.hasError) {
            return (
                <div>
                    <h1>Something went wrong.</h1>
                    <button onClick={this.handleReset}>Try Again</button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
