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
    const UserRole1 = sessionStorage.getItem('userRole') == 'admin';
    const UserRole2 = sessionStorage.getItem('userRole') == 'spoc';
    const UserRole3 = sessionStorage.getItem('userRole') == 'approver1';
    const UserRole4 = sessionStorage.getItem('userRole') == 'approver2';
    const UserRole5 = sessionStorage.getItem('userRole') == 'employee';
    return (
        <div className=" p-1  custom-footer">
            {!UserRole1 && !UserRole2 && !UserRole3 && !UserRole4 && !UserRole5 && (
            <div>
            <div className=" p-2 table-background footer test w-full" >
                <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12  ">
                    <div className='sm:col-span-1  md:col-span-3 lg:col-span-3  '>
                        <h1 className=" px-10 p-3 font-semibold px-3 text-lg ">Follow Us</h1>
                        <div className=" p-3 float-left footer-border ">
                           
                                <ul>
                                    <li className='p-1 '>
                                       <a href="https://www.instagram.com/cotravofficial/" target='_blank' className="flex "> 
                                       <IconInstagram className='icon' />&nbsp;&nbsp;&nbsp;<span className='mt-1'>INSTAGRAM</span>
                                       </a>
                                    </li>
                                    <li className='p-1 '>
                                        <a href="https://x.com/cotravofficial" target='_blank' className='flex'>
                                        <IconTwitter fill={true} className='icon'/>&nbsp;&nbsp;&nbsp;<span className='mt-1'>TWITTER</span>

                                        </a>
                                        
                                    </li>
                               
                            
                                    <li className='p-1 '>
                                    <a href="https://www.instagram.com/cotravofficial/" target='_blank' className='flex'>
                                    <IconFacebook fill={true} className='icon' />&nbsp;&nbsp;&nbsp;<span className='mt-1'>FACEBOOK</span>

                                    </a>
                                        
                                    </li>
                                    <li className='p-1 '>
                                    <a href="https://www.linkedin.com/company/cotravofficial" target='_blank' className='flex'>
                                    <IconLinkedin fill={true} className='icon'/>&nbsp;&nbsp;&nbsp;<span className='mt-1'>LINKEDIN</span>
                                    </a>
                                        
                                    </li>
                                </ul>
                            
                        </div>
                    </div >

                    <div className='sm:col-span-1  md:col-span-3 lg:col-span-3 '>
                        <h1 className=" p-3  font-semibold px-2 text-lg">Contents</h1>
                        <div className=" p-3 float-left footer-border">
                            <ul className=' footer-list'>
                                <li>
                                <a href="" target="_blank" className="p-2">
                                    Home
                                </a>
                                </li>
                            <li>
                                <a href="" target="_blank" className="p-2">
                                    About us
                                </a>
                           </li>
                            <li>
                                <a href="" target="_blank" className="p-2">
                                    Login
                                </a>
                            </li>
                            <li>
                                <a href="" target="_blank" className="p-2">
                                    Sign up
                                </a>
                            </li>
                           </ul>
                        </div>
                    </div>
                    <div className='sm:col-span-1  md:col-span-3 lg:col-span-3 '>
                        <h1 className=" p-3 font-semibold px-2 text-lg ">Support</h1>
                        <div className=" p-3 float-left footer-border">
                           
                           <ul className=' footer-list'>
                            <li>
                                <a href="" target="_blank" className="p-2">
                                Contact Us
                                </a>
                            </li>
                            <li>
                                <a href="" target="_blank" className="p-2">
                                Support Center
                                </a>
                            </li>
                            
                            <li>
                                <a href="" target="_blank" className="p-2">
                                Getting Started
                                </a>
                            </li>
                            <li>
                                <a href="" target="_blank" className="p-2">
                                How does it work
                                </a>
                          
                            </li>
                            
                            <li>
                                <a href="" target="_blank" className="p-2">
                                Faqs
                                </a>
                           </li>
                           <li>
                          
                                <a href="" target="_blank" className="p-2">
                                User Manual
                                </a>
                           
                           </li>
                            </ul>
                            
                            
                           
                        </div>
                    </div>
                    <div className='sm:col-span-1  md:col-span-3 lg:col-span-3 '>
                        <div> <h1 className=" p-3 font-semibold px-2 text-lg ">Get in Touch</h1>
                        <div className='p-3 float-left  footer-border'>
                            <ul className='footer-list'>
                            <li className="p-1 flex items-start">
                            <a href="https://maps.app.goo.gl/CcAsTKhiRRcgkPB36" target="_blank" rel="noopener noreferrer" className="flex">
                                <div className="icon-container">
                                <FontAwesomeIcon icon={faLocationDot        } className="icon" />
                                </div>
                                <div className="text-container ml-3">
                                <span className="float-justify">
                                   <b> BAI Infosolutions Private Limited</b><br />
                                    6th Floor, Unit No. 603, Global Business Park, Tower B,<br />
                                    Gurugram, Haryana 122002
                                </span>
                                </div>
                            </a>
                            </li>
                                <li  className='p-1 flex'>
                                    <a className='flex'> <FontAwesomeIcon icon={faPhone} className='icon'/>&nbsp;&nbsp;&nbsp;<span >0124-423-4958</span></a>
                                </li>
                                <li  className='p-1 '>
                                    <a href="mailto:info@cotrav.co" target="_blank"  className='flex'><FontAwesomeIcon icon={faEnvelope}  className='icon'/> &nbsp;&nbsp;&nbsp;<span >info@cotrav.co </span>  </a>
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
            {(UserRole1 || UserRole2 || UserRole3 || UserRole4 || UserRole5) && (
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
                    <a href="#" target="blank" className="p-2 pl-2 custom-hover"> Refer & Feedback</a>
                </div>
            )}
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
            <div className="dark:text-white-dark text-center ">© {new Date().getFullYear()}. Cotrav All rights reserved.</div>
        </div>
    );
};

export default Footer;
