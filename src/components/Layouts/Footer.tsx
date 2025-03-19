import { Link } from 'react-router-dom';
import IconInstagram from '../Icon/IconInstagram';
import IconFacebook from '../Icon/IconFacebook';
import IconTwitter from '../Icon/IconTwitter';
import IconLinkedin from '../Icon/IconLinkedin';
import IconMailDot from '../Icon/IconMailDot';
import IconMapPin from '../Icon/IconMapPin';
import IconPhone from '../Icon/IconPhone';
import IconMail from '../Icon/IconMail';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faLocation, faLocationDot, faMailBulk, faMailForward, faMailReply, faMapLocation, faMapMarked, faMapMarkedAlt, faMapPin, faMessage, faPhone, faVoicemail } from '@fortawesome/free-solid-svg-icons';

const Footer = () => {
    const defaultRoute = location.pathname ;
    const UserRole1 = localStorage.getItem('userRole') == 'admin';
    const UserRole2 = localStorage.getItem('userRole') == 'spoc';
    const UserRole3 = localStorage.getItem('userRole') == 'approver1';
    const UserRole4 = localStorage.getItem('userRole') == 'approver2';
    const UserRole5 = localStorage.getItem('userRole') == 'employee';
    return (
        <div className=" p-1  custom-footer">
            {((defaultRoute === '/login' || defaultRoute == '/sign_up') || defaultRoute === '/' || defaultRoute ==='/Escalation_Matrix') && (
            <div>
            <div className=" p-2 table-background footer test w-full"  >
                <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12  ">
                    <div className='sm:col-span-1  md:col-span-3 lg:col-span-3  '>
                        <h1 className=" px-10 p-3 font-semibold px-3 footer_font_label ">Follow Us</h1>
                        <div className=" p-3 float-left footer-border ">
                           
                                <ul>
                                    <li className='p-1 '>
                                       <a href="https://www.instagram.com/cotravofficial/" target='_blank' className="flex "> 
                                       <IconInstagram className='icon icon_effect' />&nbsp;&nbsp;&nbsp;<span className='mt-1 footer_font'>Instagram</span>
                                       </a>
                                    </li>
                                    <li className='p-1 '>
                                        <a href="https://x.com/cotravofficial" target='_blank' className='flex'>
                                        <IconTwitter fill={true} className='icon icon_effect'/>&nbsp;&nbsp;&nbsp;<span className='mt-1 footer_font'>Twitter</span>

                                        </a>
                                        
                                    </li>
                               
                                
                                    <li className='p-1 '>
                                    <a href="https://www.facebook.com/Cotravofficial/" target='_blank' className='flex'>
                                    <IconFacebook fill={true} className='icon icon_effect' />&nbsp;&nbsp;&nbsp;<span className='mt-1 footer_font'>Facebook</span>

                                    </a>
                                        
                                    </li>
                                    <li className='p-1 '>
                                    <a href="https://www.linkedin.com/company/cotravofficial" target='_blank' className='flex'>
                                    <IconLinkedin fill={true} className='icon icon_effect   '/>&nbsp;&nbsp;&nbsp;<span className='mt-1 footer_font'>Linkedin</span>
                                    </a>
                                        
                                    </li>
                                </ul>
                            
                        </div>
                    </div >

                    <div className='sm:col-span-1  md:col-span-3 lg:col-span-3 '>
                        <h1 className=" p-3  font-semibold px-2 footer_font_label">Contents</h1>
                        <div className=" p-3 float-left footer-border">
                            <ul className=' footer-list'>
                                <li>
                                <a href="https://cotrav.co/" target="_blank" className="p-2 footer_font">
                                    Home
                                </a>
                                </li>
                            <li>
                                <a href="https://cotrav.co/about-cotrav/" target="_blank" className="p-2 footer_font">
                                    About us
                                </a>
                           </li>
                           {defaultRoute !== '/Escalation_Matrix'&& (
                <>
                    <li>
                        <a href="/login" className="p-2 footer_font">
                            Login
                        </a>
                    </li>
                    <li>
                        <a href="/sign_up" className="p-2 footer_font">
                            Sign up
                        </a>
                    </li>
                </>
            )}
                           </ul>
                        </div>
                    </div>
                    <div className='sm:col-span-1  md:col-span-3 lg:col-span-3 '>
                        <h1 className=" p-3 font-semibold px-2 footer_font_label">Support</h1>
                        <div className=" p-3 float-left footer-border">
                           
                           <ul className=' footer-list'>
                            <li>
                                <a href="https://cotrav.co/contact-us" target="_blank" className="p-2 footer_font">
                                Contact Us
                                </a>
                            </li>
                            <li>
                                <a href="https://cotrav.co/support/" target="_blank" className="p-2 footer_font">
                                Support Center
                                </a>
                            </li>
                            
                            <li>
                                <a href="https://cotrav.co/getting-started/" target="_blank" className="p-2 footer_font">
                                Getting Started
                                </a>
                            </li>
                            <li>
                                <a href="https://cotrav.co/how-does-it-work/" target="_blank" className="p-2 footer_font">
                                How does it work
                                </a>
                          
                            </li>
                            
                            <li>
                                <a href="https://cotrav.co/faqs/" target="_blank" className="p-2 footer_font">
                                Faqs
                                </a>
                           </li>
                           <li>
                          
                                <a href="https://cotrav.co/manual/" target="_blank" className="p-2 footer_font">
                                User Manual
                                </a>
                           
                           </li>
                            </ul>
                            
                            
                           
                        </div>
                    </div>
                    <div className='sm:col-span-1  md:col-span-3 lg:col-span-3 '>
                        <div> <h1 className=" p-3 font-semibold px-2 footer_font_label ">Get in Touch</h1>
                        <div className='p-3 float-left  footer-border'>
                            <ul className='footer-list'>
                            <li className="p-1 flex items-start">
                            <a href="https://maps.app.goo.gl/CcAsTKhiRRcgkPB36" target="_blank" rel="noopener noreferrer" className="flex">
                                <div className="icon-container">
                                <FontAwesomeIcon icon={faLocationDot} className="icon" />
                                </div>
                                <div className="text-container ml-3">
                                <span className="float-justify footer_font">
                                   <b>BAI Infosolutions Private Limited</b><br />
                                   6th Floor , Unit No.603 , Global<br />
                                   Business Park , Tower B<br/>
                                   Gurugram , Harayana 122002
                                </span>
                                </div>
                            </a>
                            </li>
                                <li  className='p-1 flex'>
                                    <a className='flex'> <FontAwesomeIcon icon={faPhone} className='icon footer_font'/>&nbsp;&nbsp;&nbsp;<span >0124-423-4958</span></a>
                                </li>
                                <li  className='p-1 '>
                                    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=info@cotrav.co" target="_blank"  className='flex footer_font'><FontAwesomeIcon icon={faEnvelope}  className='icon'/> &nbsp;&nbsp;&nbsp;<span >info@cotrav.co </span>  </a>
                                </li>
                            </ul>
                         </div>   
                        </div>
                    </div>
                </div>
            </div>
            </div>
            )}
            <div className="text-center test pt-1">
            {(UserRole1 || UserRole2 || UserRole3 || UserRole4 || UserRole5) && defaultRoute !== '/' && defaultRoute !== '/Escalation_Matrix' &&(
                <div className="text-center">
                    <a href="https://cotrav.co/relationship-manager/" target="_blank" className="p-2 custom-hover">
                        Customer Care
                    </a>
                    <a href="/Escalation_Matrix" target="_blank" className="p-2 pl-2 custom-hover">
                        Escalation Matrix
                    </a>
                    <a href="	https://cotrav.co/relationship-manager/" target="blank" className="p-2 pl-2 custom-hover">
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
                    {/* <a href="#" target="blank" className="p-2 pl-2 custom-hover"> Refer & Feedback</a> */}
                </div>
            )}
            
                <a href="https://cotrav.co/disclaimer" target="_blank" className="p-2 link custom-hover-test">
                    Disclaimer
                </a>
                |
                <a href="https://cotrav.co/terms-and-conditions" target="_blank" className="p-2 pl-2 link custom-hover-test">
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
            <div className="dark:text-white-dark text-center ">© {new Date().getFullYear()}.BAI Infosolutions Private Limited All rights reserved.</div>
        </div>
    );
};

export default Footer;
