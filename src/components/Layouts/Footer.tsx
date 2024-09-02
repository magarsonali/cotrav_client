const Footer = () => {
    
    return (
        <div className="panel mt-5 custom-footer">
    <div className="text-center">
        <a href="https://portal.cotrav.co/customer-care" target="blank" className="p-2 custom-hover">Customer Care</a>
        <a href="https://portal.cotrav.co/escalation-matrix" target="blank" className="p-2 pl-2 custom-hover">Escalation Matrix</a>
        <a href="#" target="blank" className="p-2 pl-2 custom-hover">Relationship Manager</a>
        <a href="#" target="blank" className="p-2 pl-2 custom-hover">User Manual</a>
        <a href="#"target="blank" className="p-2 pl-2 custom-hover">Refer & Feedback</a>
    </div>
            <div className="text-center test pt-2">
                <a href="https://portal.cotrav.co/disclaimer" target="blank" className="p-2 link custom-hover-test">Disclaimer</a>|
                <a href="https://portal.cotrav.co/terms-conditions" target="blank" className="p-2 pl-2 link custom-hover-test">Terms And Conditions</a>|
                <a href="https://portal.cotrav.co/privacy-policy" target="blank" className="p-2 pl-2 link custom-hover-test">Privacy Policy</a>|
                <a href="https://portal.cotrav.co/faqs" target="blank" className="p-2 pl-2 link custom-hover-test">FAQ</a>
              

            </div>
    <div className="dark:text-white-dark text-center p-6 pt-2 mt-auto">© {new Date().getFullYear()}. Cotrav All rights reserved.</div>
    </div>
    )
};

export default Footer;
