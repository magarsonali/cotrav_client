const Footer = () => {
    
    return (
        <div className="panel mt-5 custom-footer">
             <div className="text-center">
                <a href="#" className="p-2 ">Customer Care</a>
                <a href="#" className="p-2 pl-2">Escalation Matrix</a>
                <a href="#" className="p-2 pl-2">Reationship Manager</a>
                <a href="#" className="p-2 pl-2">User Manual</a>
                <a href="#" className="p-2 pl-2">Refer & Feedback</a>
              

            </div>
            <div className="text-center test pt-2">
                <a href="#" className="p-2 link">Disclaimer</a>|
                <a href="#" className="p-2 pl-2 link">Terms And Conditions</a>|
                <a href="#" className="p-2 pl-2 link">Privacy Policy</a>|
                <a href="#" className="p-2 pl-2 link">FAQ</a>
              

            </div>
    <div className="dark:text-white-dark text-center p-6 pt-2 mt-auto">© {new Date().getFullYear()}. Cotrav All rights reserved.</div>
    </div>
    )
};

export default Footer;
