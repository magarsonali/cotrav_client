const Footer = () => {
    const UserRole1 = sessionStorage.getItem('userRole') == 'admin';
    const UserRole2 = sessionStorage.getItem('userRole') == 'spoc';
    const UserRole3 = sessionStorage.getItem('userRole') == 'approver1';
    const UserRole4 = sessionStorage.getItem('userRole') == 'approver2';
    const UserRole5 = sessionStorage.getItem('userRole') == 'employee';
    return (
        <div className="panel mt-5 custom-footer">
    <div className="text-center">
        <a href="https://cotrav.co/customer-care" target="_blank" className="p-2 custom-hover">Customer Care</a>
        <a href="https://cotrav.co/escalation-matrix" target="_blank" className="p-2 pl-2 custom-hover">Escalation Matrix</a>
        <a href="#" target="blank" className="p-2 pl-2 custom-hover">Relationship Manager</a>
        {UserRole1 && (
        <a href="/assets/Manuals/Admin.pdf" title="ACCIDENTAL" target="_blank" className="p-2 pl-2 custom-hover ">User Manual</a>
        )}
        {UserRole2 && (
        <a href="/assets/Manuals/spoc.pdf"  title="ACCIDENTAL" target="_blank" className="p-2 pl-2 custom-hover">User Manual</a>
        )}
         {UserRole3 && (
        <a href="/assets/Manuals/Approver.pdf" title="ACCIDENTAL" target="_blank" className="p-2 pl-2 custom-hover">User Manual</a>
        )}
         {UserRole4 && (
        <a href="/assets/Manuals/Approver.pdf" title="ACCIDENTAL" target="_blank" className="p-2 pl-2 custom-hover">User Manual</a>
        )}
         {UserRole5 && (
        <a href="/assets/Manuals/Employee.pdf" title="ACCIDENTAL" target="_blank" className="p-2 pl-2 custom-hover">User Manual</a>
        )}
        <a href="#"target="blank" className="p-2 pl-2 custom-hover">
            
        </a>
    </div>
            <div className="text-center test pt-2">
                <a href="https://cotrav.co/disclaimer" target="_blank" className="p-2 link custom-hover-test">Disclaimer</a>|
                <a href="https://cotrav.co/terms-conditions" target="_blank" className="p-2 pl-2 link custom-hover-test">Terms And Conditions</a>|
                <a href="https://cotrav.co/privacy-policy" target="_blank" className="p-2 pl-2 link custom-hover-test">Privacy Policy</a>|
                <a href="https://cotrav.co/faqs" target="_blank" className="p-2 pl-2 link custom-hover-test">FAQ</a>
              

            </div>
    <div className="dark:text-white-dark text-center p-6 pt-2 mt-auto">© {new Date().getFullYear()}. Cotrav All rights reserved.</div>
    </div>
    )
};

export default Footer;
