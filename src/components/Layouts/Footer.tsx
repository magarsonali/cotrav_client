import { Link } from 'react-router-dom';
import IconInstagram from '../Icon/IconInstagram';
import IconFacebook from '../Icon/IconFacebook';
import IconTwitter from '../Icon/IconTwitter';
import IconLinkedin from '../Icon/IconLinkedin';

const Footer = () => {
    const UserRole1 = sessionStorage.getItem('userRole') == 'admin';
    const UserRole2 = sessionStorage.getItem('userRole') == 'spoc';
    const UserRole3 = sessionStorage.getItem('userRole') == 'approver1';
    const UserRole4 = sessionStorage.getItem('userRole') == 'approver2';
    const UserRole5 = sessionStorage.getItem('userRole') == 'employee';
    return (
        <div className=" mt-5 custom-footer">
            {UserRole1 && UserRole2 && UserRole3 && UserRole4 && UserRole5 && (
                <div className="text-center">
                    <a href="https://cotrav.co/customer-care" target="_blank" className="p-2 custom-hover">
                        Customer Care
                    </a>
                    <a href="https://cotrav.co/escalation-matrix" target="_blank" className="p-2 pl-2 custom-hover">
                        Escalation Matrix
                    </a>
                    <a href="#" target="blank" className="p-2 pl-2 custom-hover">
                        Relationship Manager
                    </a>
                    {UserRole1 && (
                        <a href="/assets/Manuals/Admin.pdf" title="ACCIDENTAL" target="_blank" className="p-2 pl-2 custom-hover ">
                            User Manual
                        </a>
                    )}
                    {UserRole2 && (
                        <a href="/assets/Manuals/spoc.pdf" title="ACCIDENTAL" target="_blank" className="p-2 pl-2 custom-hover">
                            User Manual
                        </a>
                    )}
                    {UserRole3 && (
                        <a href="/assets/Manuals/Approver.pdf" title="ACCIDENTAL" target="_blank" className="p-2 pl-2 custom-hover">
                            User Manual
                        </a>
                    )}
                    {UserRole4 && (
                        <a href="/assets/Manuals/Approver.pdf" title="ACCIDENTAL" target="_blank" className="p-2 pl-2 custom-hover">
                            User Manual
                        </a>
                    )}
                    {UserRole5 && (
                        <a href="/assets/Manuals/Employee.pdf" title="ACCIDENTAL" target="_blank" className="p-2 pl-2 custom-hover">
                            User Manual
                        </a>
                    )}
                    <a href="#" target="blank" className="p-2 pl-2 custom-hover"></a>
                </div>
            )}
            {UserRole1 && UserRole2 && UserRole3 && UserRole4 && UserRole5 && (
                <div className="text-center test pt-2">
                    <a href="https://cotrav.co/disclaimer" target="_blank" className="p-2 link custom-hover-test">
                        Disclaimer
                    </a>
                    |
                    <a href="https://cotrav.co/terms-conditions" target="_blank" className="p-2 pl-2 link custom-hover-test">
                        Terms And Conditions
                    </a>
                    |
                    <a href="https://cotrav.co/privacy-policy" target="_blank" className="p-2 pl-2 link custom-hover-test">
                        Privacy Policy
                    </a>
                    |
                    <a href="https://cotrav.co/faqs" target="_blank" className="p-2 pl-2 link custom-hover-test">
                        FAQ
                    </a>
                </div>
            )}
{/* <div className=''>
            <div className="table-background test w-full">
                <div className="grid grid sm:grid-cols-4">
                    <div>
                        <h1 className="font-semibold px-3 text-lg">Follow Us</h1>
                        <div className="grid grid sm:grid-cols-2">
                            <div className="px-3  text-center">
                                <div className="grid grid sm:grid-rows-2">
                                    <div className="flex flex-cols px-3 mt-2">
                                        <Link
                                            to="https://www.instagram.com/cotravofficial/"
                                            className="inline-flex flex-cols flex h-8 w-8 items-center justify-center rounded-full p-0 transition hover:scale-110  btn-gradient"
                                            // style={{ background: 'linear-gradient(135deg, rgba(239, 18, 98, 1) 0%, rgba(67, 97, 238, 1) 100%)' }}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <IconInstagram />
                                        </Link>
                                        <Link
                                            to="https://www.instagram.com/cotravofficial/"
                                            className=" px-3"
                                            // style={{ background: 'linear-gradient(135deg, rgba(239, 18, 98, 1) 0%, rgba(67, 97, 238, 1) 100%)' }}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <span>INSTAGRAM</span>
                                        </Link>
                                    </div>
                                    <div className="flex flex-cols px-3 mt-2">
                                        <Link
                                            to="https://x.com/cotravofficial"
                                            className="inline-flex h-8 w-8 items-center justify-center rounded-full p-0 transition hover:scale-110  btn-gradient"
                                            target="_blank"

                                            // style={{ background: 'linear-gradient(135deg, rgba(239, 18, 98, 1) 0%, rgba(67, 97, 238, 1) 100%)' }}
                                        >
                                            <IconTwitter fill={true} />
                                        </Link>

                                        <Link
                                            to="https://x.com/cotravofficial"
                                            className="px-3"
                                            target="_blank"

                                            // style={{ background: 'linear-gradient(135deg, rgba(239, 18, 98, 1) 0%, rgba(67, 97, 238, 1) 100%)' }}
                                        >
                                            <span>Twitter</span>
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            <div className="px-3  text-center">
                                <div className="grid grid sm:grid-rows-2">
                                    <div className="flex flex-cols px-2 mt-2">
                                        <Link
                                            to="https://www.instagram.com/cotravofficial/"
                                            className="inline-flex flex-cols flex h-8 w-8 items-center justify-center rounded-full p-0 transition hover:scale-110  btn-gradient"
                                            // style={{ background: 'linear-gradient(135deg, rgba(239, 18, 98, 1) 0%, rgba(67, 97, 238, 1) 100%)' }}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <IconFacebook fill={true} />
                                        </Link>
                                        <Link
                                            to="https://www.instagram.com/cotravofficial/"
                                            className="px-2"
                                            // style={{ background: 'linear-gradient(135deg, rgba(239, 18, 98, 1) 0%, rgba(67, 97, 238, 1) 100%)' }}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <span>FACBOOK</span>
                                        </Link>
                                    </div>
                                    <div className="flex flex-cols px-2 mt-2">
                                        <Link
                                            to="https://www.linkedin.com/company/cotravofficial"
                                            className="inline-flex flex-cols flex h-8 w-8 items-center justify-center rounded-full p-0 transition hover:scale-110  btn-gradient"
                                            target="_blank"
                                            // style={{ background: 'linear-gradient(135deg, rgba(239, 18, 98, 1) 0%, rgba(67, 97, 238, 1) 100%)' }}
                                        >
                                            <IconLinkedin fill={true} />
                                        </Link>
                                        <Link
                                            to="https://www.linkedin.com/company/cotravofficial"
                                            className="px-3"
                                            target="_blank"
                                            // style={{ background: 'linear-gradient(135deg, rgba(239, 18, 98, 1) 0%, rgba(67, 97, 238, 1) 100%)' }}
                                        >
                                            <span>Linkedin</span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h1 className="font-semibold px-2 text-lg text-center">Contents</h1>
                        <div className="grid grid-cols-4">
                            <li>
                                <a href="" target="_blank" className="p-2">
                                    Home
                                </a>
                            </li>
                            <li>
                                <a href="" target="_blank" className="p-2">
                                    Abut us
                                </a>
                            </li>
                            <li>
                                <a href="" target="_blank" className="p-2">
                                    Login
                                </a>
                            </li>{' '}
                            <li>
                                <a href="" target="_blank" className="p-2">
                                    Sign up
                                </a>
                            </li>
                        </div>
                    </div>
                    <div>
                        <h1 className="font-semibold px-2 text-lg text-center">Support</h1>
                        <div className="grid grid-rows-6 text-center">
                            <div className='grid grid-cols-2'>
                           
                                <a href="" target="_blank" className="p-2">
                                Contact Us
                                </a>
                           
                                <a href="" target="_blank" className="p-2">
                                Support Center
                                </a>
                           
                            
                            </div>
                            <div className='grid grid-cols-2'>
                          
                                <a href="" target="_blank" className="p-2">
                                Getting Started
                                </a>
                           
                                <a href="" target="_blank" className="p-2">
                                How does it work
                                </a>
                          
                            
                            </div>
                            <div className='grid grid-cols-2'>
                          
                                <a href="" target="_blank" className="p-2">
                                Faqs
                                </a>
                           
                          
                                <a href="" target="_blank" className="p-2">
                                User Manual
                                </a>
                           
                            
                            </div>
                            
                           
                        </div>
                    </div>
                </div>
            </div>
            </div> */}
            <div className="text-center test pt-2">
                <a href="https://cotrav.co/disclaimer" target="_blank" className="p-2 link custom-hover-test">
                    Disclaimer
                </a>
                |
                <a href="https://cotrav.co/terms-conditions" target="_blank" className="p-2 pl-2 link custom-hover-test">
                    Terms And Conditions
                </a>
                |
                <a href="https://cotrav.co/privacy-policy" target="_blank" className="p-2 pl-2 link custom-hover-test">
                    Privacy Policy
                </a>
                |
                <a href="https://cotrav.co/faqs" target="_blank" className="p-2 pl-2 link custom-hover-test">
                    FAQ
                </a>
            </div>
            <div className="dark:text-white-dark text-center p-6 pt-2 mt-auto">© {new Date().getFullYear()}. Cotrav All rights reserved.</div>
        </div>
    );
};

export default Footer;
