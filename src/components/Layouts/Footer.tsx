const Footer = () => {
    
    return (
        <div className="panel mt-5 custom-footer">
    <div className="text-center">
        <a href="#" className="p-2 custom-hover">Customer Care</a>
        <a href="#" className="p-2 pl-2 custom-hover">Escalation Matrix</a>
        <a href="#" className="p-2 pl-2 custom-hover">Relationship Manager</a>
        <a href="#" className="p-2 pl-2 custom-hover">User Manual</a>
        <a href="#" className="p-2 pl-2 custom-hover">Refer & Feedback</a>
    </div>
            <div className="text-center test pt-2">
                <a href="#" className="p-2 link custom-hover-test">Disclaimer</a>|
                <a href="#" className="p-2 pl-2 link custom-hover-test">Terms And Conditions</a>|
                <a href="#" className="p-2 pl-2 link custom-hover-test">Privacy Policy</a>|
                <a href="#" className="p-2 pl-2 link custom-hover-test">FAQ</a>
              

            </div>
    <div className="dark:text-white-dark text-center p-6 pt-2 mt-auto">© {new Date().getFullYear()}. Cotrav All rights reserved.</div>
    </div>
    )
};

export default Footer;
