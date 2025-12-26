import React, { Fragment, useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { API_BASE_URL } from '../../API';
import useAuth from '../../UseAuth';
import IconLoader from '../../../components/Icon/IconLoader';
import Swal from 'sweetalert2';
import { FaLock, FaStar } from 'react-icons/fa';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '../../../components/Icon/IconX';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCancel, faCheckCircle, faExclamationCircle, faLock, faPlane, faPlaneCircleCheck, faPlaneDeparture } from '@fortawesome/free-solid-svg-icons';
import { error } from 'console';
interface Passenger {
    budget: string;
    flight_eligibility: string;
    people_cid: string;
    people_name: string;
    people_email: string;
    people_contact: string;
    id_proof_type: string;
    id_proof_no: string;
    id: string;
    desigantion: string;
    // Add other properties if needed
}
interface PackageData {
    spoc_comment: string;
    booking_email: string;
    created_type: string;
    comment_taxivaxi: string;
    save_upto: string;
    total_budget: string;
    feedback_detail: null;
    issue_types: string;
    spoc_cancel_reason: string;
    rate_name: string; // Add other properties as needed
    kms: string; // Add other properties as needed
    hours: string;
    km_rate: string;
    hour_rate: string;
    base_rate: string;
    user_email: string;
    total: string;
    tax_on_room: string;
    taxivaxi_charge: string;
    sub_total: string;
    invoice_status_str: string;
    taxivaxi_tax_charge: string;
    voucher: string;
    reference_no: string;
    booking_datetime: string;
    auth_accept_time: string;
    usage_type: string;
    from_city: string;
    to_city: string;
    employee_cancel_date: string;
    employee_cancel_reason: string;
    flight_type: string;
    trip_type: string;
    seat_type: string;
    preferred_flight: string;
    status: string;
    assessment_code: string;
    departure_date: string;
    user_name: string;
    user_contact: string;
    reason_of_booking: string;
    taxivaxi_assign_time: string;
    flight_name: string;
    flight_number: string;
    ticket_no: string;
    pnr_number: string;
    comment_client: string;
    taxivaxi_comment: string;
    created: string;
    ticket: string;
    approver1_name: string;
    approver2_name: string;
    approver2_contact: number;
    approver1_contact: number;
    departure_datetime_taxivaxi: string;
    arrival_datetime: string;
    auth_reject_reason: string;
    rating: string;
    issue_type: string;
    feedback_comment: string;
    Feedback_Details: FeedbackDetails[];
    taxivaxi_reject_time: string;
    taxivaxi_accept_time: string;
    auth_reject_time: string;
    spoc_cancel_date: string;
}
type FeedbackType = {
    id: string;
    type: string;
};
type FeedbackDetails = {
    id: string;
    booking_id: string;
    user_id: string;
    rating: string;
    issue_type: string;
    issue_detail: string;
    comment: string;
    created: string;
    modified: string;
    issue_types: string;
    // feedback_detail: string;
    feedback_comment: string;
    feedback_detail: string;
    user_name: string;
    average_rating: string;
};
interface TravelPolicy {
    flight_trip_type: string;
    flight_eligibility: string;
    flight_budget: string;
}

const ActiveUnassignedFlightDetail: React.FC = () => {
    useAuth();
    const location = useLocation();
    const rowData = location.state?.rowData;
    const navigate = useNavigate();
    const paramId = useParams();
    const [passengerData, setPassengerData] = useState<Passenger[]>([]);
    const [Data, setData] = useState<PackageData>();
    const [loading, setLoading] = useState(true); // State to track loading
    const access_token = localStorage.getItem('employee_access_token');
    const has_assessment_codes = localStorage.getItem('employee_has_assessment_codes') == '1';
    const has_auth_level = localStorage.getItem('employee_has_auth_level') || '';
    const [returnFlight, setReturnFlight] = useState<any[]>([]); // Define state for return flight
    const [Flight, setFlight] = useState<any[]>([]); // Define state for return flight
    const [Ticket, setTicket] = useState<any[]>([]);
    const employee_id = localStorage.getItem('employee_emp_id');
    const [booking_ids, setBooking_id] = useState('');
    const [reference, setReference] = useState('');
    const [feedbackTypes, setFeedbackTypes] = useState<FeedbackType[]>([]);
    const [feedbackDetails, setFeedbackDetails] = useState<FeedbackDetails[]>([]);
    const [selectedFeedback, setSelectedFeedback] = useState<string | null>(null);
    const [selectedFeedbackDetails, setSelectedFeedbackDetails] = useState<string | null>(null);
    const [selectedPassengers, setSelectedPassengers] = useState<{ name: string; boardingPass: string | null }[]>([]);
    const [isuueType, setIssueType] = useState<string>('--Select One--');
    const [rating, setRating] = useState(0); // Track selected rating
    const [UserRating, setUserRating] = useState('');
    const [Comment, setComment] = useState('');
    const [modal1, setModal1] = useState(false);
    const [modal3, setModal3] = useState(false);
    const [modal4, setModal4] = useState(false);
    const [policydata, setPolicyData] = useState<TravelPolicy[]>([]);
    const [BookingStatus, setBookingStatus] = useState('');
    const [userFeedback, setuserfeedback] = useState<FeedbackDetails[]>([]);
    const user_type = localStorage.getItem('userRole');
    const [Apierror, setApierror] = useState('');
    const currentRole = localStorage.getItem('currentRole');
    const Admin_id = localStorage.getItem(`${currentRole}_admin_id`);
    const ticket_price = localStorage.getItem(`${currentRole}_ticket_price`);
    // console.log(ticket_price);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body['main color']);
        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body['Hover-color']);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);

        document.documentElement.style.setProperty('--variable--body--title--text', themeColor.Body['textColor']);
        document.documentElement.style.setProperty('--variable--body--hover--text', themeColor.Body['textColor2']);
    }
    const issues = (e: any) => {
        setIssueType(e);
        // console.log(e);
    };
    const handleRatingChange = (e: any) => {
        setRating(e);
        // console.log(e);
    };
    const handlecomment = (e: any) => {
        setComment(e);
    };
    const handlesubmit = async () => {
        try {
            if (!access_token || !employee_id) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Missing Details',
                    text: 'Access token or user ID is missing. Please try again.',
                    customClass: 'sweet-alerts',
                });
                return;
            }

            // Check if rating is not provided
            if (!rating) {
                Swal.fire({
                    title: 'Incomplete Feedback',
                    text: 'Please provide a rating before submitting.',
                    customClass: 'sweet-alerts',
                });
                return;
            }

            // If the rating is less than 5, validate issueType
            if (rating < 5 && (!selectedFeedback || selectedFeedback === '--Select One--')) {
                Swal.fire({
                    title: 'Incomplete Feedback',
                    text: 'Please select the issue type before submitting',
                    customClass: 'sweet-alerts',
                });
                return;
            }
            // If the rating is less than 5, validate issueType
            if (rating < 5 && (!selectedFeedbackDetails || selectedFeedbackDetails === '--Select One--')) {
                Swal.fire({
                    title: 'Incomplete Feedback',
                    text: 'Please select the reason before submitting',
                    customClass: 'sweet-alerts',
                });
                return;
            }

            // Validate comment
            if (!Comment) {
                Swal.fire({
                    title: 'Incomplete Feedback',
                    text: 'Please provide a comment before submitting.',
                    customClass: 'sweet-alerts',
                });
                return;
            }
            const reference_no = reference;
            const booking_id = booking_ids;
            const user_type = 'employee';

            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
            formData.append('booking_id', booking_id);
            formData.append('user_type', user_type);
            formData.append('user_id', employee_id);
            formData.append('issue_detail', selectedFeedbackDetails?.toString() ?? 'null');
            formData.append('issue_type', selectedFeedback?.toString() ?? '');

            formData.append('rating', rating.toString());
            formData.append('comment', Comment.toString());

            console.log(formData.toString());

            const confirmation = await Swal.fire({
                title: 'Submit Feedback?',
                text: 'Do you want to proceed with submitting the feedback form? Once submitted, changes cannot be made.',
                showCancelButton: true,
                confirmButtonColor: '#d33',
                cancelButtonColor: '#3085d6',
                confirmButtonText: 'Yes, Submit!',
                customClass: 'sweet-alerts',
            });

            if (!confirmation.isConfirmed) {
                return; // Exit if the user cancels the action
            }

            const response = await fetch(`${API_BASE_URL}/employee/addFlightFeedbackBooking`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const responseData = await response.json();
            console.log(responseData);

            if (responseData.success == '1') {
                Swal.fire({
                    title: 'Feedback Submitted',
                    html: `<span style="color: green;">The feedback has been successfully submitted.</span><br/><span style="color:blue;">Booking ID: ${reference_no}</span>`,
                    // text: 'The feedback has been successfully submitted.',
                    icon: 'success',
                    customClass: 'sweet-alerts',
                }).then((result) => {
                    if (result.isConfirmed) {
                        window.location.reload(); // Reload the page after the user clicks "OK"
                    }
                });
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Submission Failed',
                    text: responseData.message || 'Something went wrong while submitting feedback.',
                    customClass: 'sweet-alerts',
                });
            }
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'An unexpected error occurred.',
                customClass: 'sweet-alerts',
            });
            console.error('Error submitting feedback:', error);
        }
    };
    useEffect(() => {
        const timer = setTimeout(() => {
            if (selectedFeedback && access_token) {
                const sendFeedbackToAPI = async () => {
                    try {
                        const formData = new URLSearchParams();
                        formData.append('access_token', access_token);
                        formData.append('type_id', selectedFeedback);

                        const response = await fetch(`${API_BASE_URL}/getFeedbackDetails`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: formData.toString(),
                        });

                        if (!response.ok) {
                            throw new Error('Network response was not ok');
                        }

                        const responseData = await response.json();
                        // console.log(responseData);
                        const feedback = responseData.result;
                        setFeedbackDetails(feedback);
                        // console.log(feedback);
                        // console.log('Feedback submitted successfully:', responseData);
                    } catch (error) {
                        console.error('Error submitting feedback:', error);
                    }
                };

                sendFeedbackToAPI();
            }
        }, 500); // Delay by 500ms

        return () => clearTimeout(timer); // Cleanup the timer
    }, [selectedFeedback]);
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true); // Set loading state to true while fetching data
                if (access_token && user_type) {
                    const booking_id: any = paramId.id;

                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('booking_id', booking_id);
                    formData.append('user_type', user_type);

                    const response = await fetch(`${API_BASE_URL}/flights/viewFlightBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }

                    const responseData = await response.json();
                    if (responseData.success == '0') {
                        setApierror(responseData.error);
                        console.log(responseData.error);
                    }
                    const data = responseData.response.BookingDetail;
                    // console.log(data.status,'Booking status');
                    setBookingStatus(data.status);
                    const status = data.status;
                    const ref = data.reference_no;
                    setBooking_id(data.id);
                    const data2 = data.Feedback_type; // Feedback types array
                    setFeedbackTypes(data2);
                    // console.log(ref);
                    setReference(ref);
                    const return_flight = data.ReturnFlights; // Assuming this comes from API response
                    setReturnFlight(return_flight); // Save to st
                    const flights = data.Flights;
                    setFlight(flights);
                    const bookings = responseData.response.BookingDetail.People;
                    const userfeedback = data.Feedback_details;
                    setuserfeedback(userfeedback);
                    const Userrating = userfeedback.find((feedback: any) => feedback.user_id == employee_id)?.rating;

                    setUserRating(Userrating);
                    setData(data);
                    setPassengerData(bookings);
                    if (status === 'Assigned' || status === 'Invoice Created') {
                        const passenger = flights[0].passenger_data;
                        setTicket(passenger);
                    }

                    // Ensure Ticket is set to an array, not a string
                    setLoading(false); // Set loading state to false after fetching data
                }
            } catch (error) {
                console.error('Error fetching data:', error);
                setLoading(false); // Set loading state to false in case of error
            }
        };

        if (paramId.id) {
            fetchData();
        }
    }, [paramId.id]);
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);

        if (isNaN(date.getTime())) {
            return 'Invalid date'; // Handle invalid date strings
        }

        const dateOptions: Intl.DateTimeFormatOptions = {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        };

        const timeOptions: Intl.DateTimeFormatOptions = {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true, // 12-hour format with AM/PM
        };

        // Format the date and time
        const formattedDate = date.toLocaleDateString('en-GB', dateOptions).replace(',', '');
        const formattedTime = date.toLocaleTimeString('en-GB', timeOptions);

        // Regex to check if the input string has the correct date and time format
        const dateRegex = /^\d{2}\s\w{3}\s\d{4}$/; // e.g., 09 Aug 2024
        const timeRegex = /^\d{2}:\d{2}\s(?:AM|PM)$/i; // e.g., 12:36 PM
        const dateTimeRegex = /^\d{2}\s\w{3}\s\d{4}\s-\s\d{2}:\d{2}\s(?:AM|PM)$/i; // e.g., 09 Aug 2024 - 12:36 PM

        // Convert the input date string to the expected format
        const inputDate = new Date(dateString);
        const inputFormattedDate = inputDate.toLocaleDateString('en-GB', dateOptions).replace(',', '');
        const inputFormattedTime = inputDate.toLocaleTimeString('en-GB', timeOptions);

        // If the entire string is properly formatted, return it
        if (dateTimeRegex.test(`${inputFormattedDate} - ${inputFormattedTime}`)) {
            return `${inputFormattedDate} | ${inputFormattedTime}`;
        }

        // If only the date part is formatted correctly
        const [datePart, timePart] = dateString.split(' ');

        if (dateRegex.test(formattedDate)) {
            // If time is properly formatted, return the date with the given time
            if (timePart && timeRegex.test(formattedTime)) {
                return `${formattedDate} | ${formattedTime}`;
            } else {
                // Otherwise, return the date with the corrected time
                return `${formattedDate}| ${formattedTime}`;
            }
        }

        // If neither date nor time are in the correct format, return the fully formatted date and time
        return `${formattedDate} | ${formattedTime}`;
    };
    const getStatusClass = (status: any) => {
        switch (status) {
            case 'Approved':
            case 'Assigned':
            case 'Invoice Created':
                return 'text-green-500'; // green color class
            case 'Active':
            case 'Accepted By Vendor':
            case 'Accepted By Cotrav':
                return 'text-blue-500'; // blue color class
            case 'Pending Approval':
            case 'Approved':
            case 'Pending for Approval':
                return 'text-orange-500'; // orange color class
            case 'Rejected By Approver':
            case 'Rejected By Vendor':
            case 'Rejected By Cotrav':
            case `Rejected By TaxiVaxi`:
            case 'Cancelled':
            case 'Cancelled By SPOC':
            case 'Rejected | Approver':
            case 'Cancelled By Employee':
                return 'text-red-500'; // red color class
            default:
                return 'text-black'; // default color
        }
    };
    const handleClear = async () => {
        setModal1(false);
        setModal4(false);
        setModal3(false);
    };
    const JourneyDate = (dateString: string) => {
        const date = new Date(dateString);
        const options: Intl.DateTimeFormatOptions = {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            // hour: '2-digit',
            // minute: '2-digit',
            // hour12: true,
        };
        const formattedDate = date.toLocaleDateString('en-GB', options).replace(',', '');
        return formattedDate;
    };
    function formatDate2(date: string | Date): string {
        const options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short', year: 'numeric' };
        return new Date(date).toLocaleDateString('en-GB', options);
    }
    const renderTimeline = () => {
        const steps = [];

        // Booking Date

        steps.push(
            <div className="timeline-step timeline" key="booking">
                <FontAwesomeIcon icon={faCheckCircle} fill="Green" className="color-text" style={{ height: '30px' }} />
                <div className="timeline-circle mt-2 color-text">Booking Initiated</div>
                <div className="timeline-text">{formatDate(Data?.booking_datetime || 'NA')}</div>
            </div>
        );

        // Arrow and Icon for Pending for Approval
        if (BookingStatus === 'Pending for Approval') {
            steps.push(
                <div className="timeline-step " key="pending-approval">
                    <div className="timeline-arrow" style={{ backgroundColor: 'orange' }}></div>
                    <div className="timeline">
                        <FontAwesomeIcon icon={faExclamationCircle} fill="orange" style={{ height: '30px', color: 'orange' }} />
                        <div className="timeline-circle mt-2 ml-2" style={{ color: 'orange' }}>
                            Pending for Approval
                        </div>
                        <div className="timeline-text">Pending</div>
                    </div>
                </div>
            );
        }
        if (BookingStatus === 'Approved' && has_auth_level === '0') {
            steps.push(
                <div className="timeline-step " key="pending-approval">
                    <div className="timeline-arrow" style={{ backgroundColor: 'orange' }}></div>
                    <div className="timeline">
                        <FontAwesomeIcon icon={faExclamationCircle} fill="orange" style={{ height: '30px', color: 'orange' }} />
                        <div className="timeline-circle mt-2 ml-2" style={{ color: 'orange' }}>
                            Pending from Vendor
                        </div>
                        <div className="timeline-text">Pending</div>
                    </div>
                </div>
            );
        }
        // Approved Date with Icon and Arrow
        if (
            (BookingStatus === 'Approved' ||
                BookingStatus === 'Assigned' ||
                BookingStatus === 'Rejected By Vendor' ||
                BookingStatus === 'Accepted By Vendor' ||
                BookingStatus === 'Rejected By Cotrav' ||
                BookingStatus === 'Rejected By TaxiVaxi' ||
                BookingStatus === 'Accepted By Cotrav' ||
                BookingStatus === 'Invoice Created') &&
            has_auth_level == '1'
        ) {
            steps.push(
                <div className="timeline-step" key="approved">
                    {/* <FaStopCircle fill='#785eff' /> */}
                    <div className="timeline-arrow" style={{ backgroundColor: 'green' }}></div>
                    <div className="timeline">
                        <FontAwesomeIcon icon={faCheckCircle} fill="Green" style={{ height: '30px', color: 'orange' }} />
                        <div className="timeline-circle mt-2 ml-2" style={{ color: 'orange' }}>
                            Booking Approved
                        </div>
                        <div className="timeline-text">
                            {Data?.auth_accept_time === '0000-00-00 00:00:00' || Data?.auth_accept_time === 'NA' || Data?.auth_accept_time === null ? 'NA' : formatDate(Data?.auth_accept_time || '')}
                        </div>
                    </div>
                </div>
            );
        }

        // Rejected Date with Icon and Arrow
        if (BookingStatus === 'Rejected By Vendor' || BookingStatus === 'Rejected By Cotrav' || BookingStatus === 'Rejected By TaxiVaxi') {
            steps.push(
                <div className="timeline-step" key="rejected">
                    {/* <FaStopCircle fill='#785eff' /> */}
                    <div className="timeline-arrow" style={{ backgroundColor: 'red' }}></div>
                    <div className="timeline">
                        <FontAwesomeIcon icon={faCancel} fill="red" style={{ height: '25px', color: 'red' }} />
                        <div className="timeline-circle timeline mt-2 ml-2" style={{ color: 'Red' }}>
                            Rejected By Vendor
                        </div>
                        <div className="timeline-text">{formatDate(Data?.taxivaxi_reject_time || 'NA')}</div>
                    </div>
                </div>
            );
        }

        // Accepted by Cotrav Date with Icon and Arrow
        if (BookingStatus === 'Accepted By Vendor' || BookingStatus === 'Accepted By Cotrav' || BookingStatus === 'Assigned' || BookingStatus === 'Invoice Created') {
            steps.push(
                <div className="timeline-step" key="accepted-by-cotrav">
                    <div className="timeline-arrow" style={{ backgroundColor: 'green' }}></div>
                    <div className="timeline">
                        <FontAwesomeIcon icon={faCheckCircle} fill="Green" style={{ height: '30px', color: 'blue' }} />
                        <div className="timeline-circle timeline mt-2 ml-2" style={{ color: 'Blue' }}>
                            Accepted By Vendor
                        </div>
                        <div className="timeline-text">
                            {Data?.taxivaxi_accept_time === '0000-00-00 00:00:00' || Data?.taxivaxi_accept_time === 'NA' || Data?.taxivaxi_accept_time === null
                                ? 'NA'
                                : formatDate(Data?.taxivaxi_accept_time || 'NA')}
                        </div>
                    </div>
                </div>
            );
        }
        if (BookingStatus === 'Assigned' || BookingStatus === 'Invoice Created') {
            steps.push(
                <div className="timeline-step" key="assigned">
                    <div className="timeline-arrow" style={{ backgroundColor: 'green' }}></div>
                    {/* <FaTaxi fill='#785eff' /> */}
                    <div className="timeline">
                        <FontAwesomeIcon icon={faCheckCircle} fill="Green" style={{ height: '25px', color: 'green' }} />
                        <div className="timeline-circle timeline mt-2 ml-2" style={{ color: 'green' }}>
                            Assigned By Vendor
                        </div>
                        <div className="timeline-text">{formatDate(Data?.taxivaxi_assign_time || 'NA')}</div>
                    </div>
                </div>
            );
        }
        // Cancelled by SPOC Date with Icon and Arrow
        if (BookingStatus === 'Cancelled By SPOC') {
            steps.push(
                <div className="timeline-step" key="cancelled-by-spoc">
                    <div className="timeline-arrow" style={{ backgroundColor: 'red' }}></div>
                    {/* <FaStopCircle fill='#785eff' /> */}
                    <div className="timeline">
                        <FontAwesomeIcon icon={faCancel} fill="red" style={{ height: '25px', color: 'red' }} />
                        <div className="timeline-circle timeline mt-2 ml-2" style={{ color: 'Red' }}>
                            Cancelled By Spoc
                        </div>
                        <div className="timeline-text">
                            {Data?.spoc_cancel_date === '0000-00-00 00:00:00' || Data?.spoc_cancel_date === 'NA' || Data?.spoc_cancel_date === null ? 'NA' : formatDate(Data?.spoc_cancel_date || '')}
                        </div>
                    </div>
                </div>
            );
        }
        if (BookingStatus === 'Cancelled By Employee') {
            steps.push(
                <div className="timeline-step" key="cancelled-by-spoc">
                    <div className="timeline-arrow" style={{ backgroundColor: 'red' }}></div>
                    {/* <FaStopCircle fill='#785eff' /> */}
                    <div className="timeline">
                        <FontAwesomeIcon icon={faCancel} fill="red" style={{ height: '25px', color: 'red' }} />
                        <div className="timeline-circle timeline mt-2 ml-2" style={{ color: 'Red' }}>
                            Cancelled By Employee
                        </div>
                        <div className="timeline-text">
                            {Data?.employee_cancel_date === '0000-00-00 00:00:00' || Data?.employee_cancel_date === 'NA' || Data?.employee_cancel_date === null
                                ? 'NA'
                                : formatDate(Data?.employee_cancel_date || '')}
                        </div>
                    </div>
                </div>
            );
        }
        // Rejected by Approver Date with Icon and Arrow
        if (BookingStatus === 'Rejected By Approver') {
            steps.push(
                <div className="timeline-step" key="rejected-by-approver">
                    <div className="timeline-arrow " style={{ backgroundColor: 'red' }}></div>

                    {/* <FaStopCircle fill='#785eff' /> */}
                    <div className="timeline">
                        <FontAwesomeIcon icon={faCancel} fill="red" style={{ height: '25px', color: 'red' }} />
                        <div className="timeline-circle timeline mt-2 ml-2" style={{ color: 'red' }}>
                            Rejected By Approver
                        </div>
                        <div className="timeline-text">
                            {Data?.auth_reject_time === '0000-00-00 00:00:00' || Data?.auth_reject_time === 'NA' || Data?.auth_reject_time === null ? 'NA' : formatDate(Data?.auth_reject_time || '')}
                        </div>
                    </div>
                </div>
            );
        }

        return steps;
    };
    const Apierrorpage = () => {
        navigate(`/Employee/Flight`);
    };
    const [copied, setcopied] = useState(false);
    const copyToClipboard = () => {
        const employeeNames = passengerData.map((passengerData) => `${passengerData.people_name}(${passengerData.people_cid})`).join(', ');

        let details = `Booking ID :${Data?.reference_no}
        Booking Status : ${Data?.status}
        Usage Type : ${Data?.usage_type}
        From City : ${Data?.from_city}
        To City :${Data?.to_city}
        Flight Type: ${Data?.flight_type}
        Trip Type : ${Data?.trip_type}
        Seat Type : ${Data?.seat_type}
        Departure Date | Time: ${formatDate2(Data?.departure_date || '')}
        Employee Details:  ${employeeNames}`;
        if (Data?.status === 'Assigned' || Data?.status === 'Invoice Created') {
            details += `
        Arrival Date | Time : ${formatDate(Data?.arrival_datetime || '')}
        Flight Name: ${Data?.flight_name}
        Flight Number:${Data?.flight_number}
        PNR Number: ${Data?.pnr_number}
        `;
        }

        if (navigator.clipboard) {
            navigator.clipboard.writeText(details.trim());
            setcopied(true);
            setTimeout(() => {
                setcopied(false);
            }, 2000);
        } else {
            // Fallback method for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = details.trim();
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            setcopied(true);
            setTimeout(() => {
                setcopied(false);
            }, 2000);
            // alert("📋 Booking details copied!");
        }
    };

    //Travel Policy
    const TravelPolicy = async (id: string) => {
        try {
            const formData = new URLSearchParams();
            // // const id ='13573';
            // console.log(id);
            formData.append('people_id', id);

            const response = await fetch(`${API_BASE_URL}/flights/getFlightTravelPolicyByPeople`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
            });

            const responseData = await response.json();
            if (responseData.success == '1') {
                const Data = responseData.result;
                setPolicyData(Data);
            } else {
                setPolicyData([]);
            }
        } catch { }
    };
    return (
        <div>
            <div className="flex flex-wrap justify-center ">
                {(Apierror == 'You are not authorized to view or manage this booking.' || Apierror == 'No Result Found') && (
                    <div className="p-2">
                        <div>
                            <img src="/assets/images/Access Denied-05.png" alt="File not available" className="w-full h-full" />
                        </div>

                        <div className="flex justify-center">
                            <button className="btn btn-success button_color justify-center" onClick={() => Apierrorpage()}>
                                {' '}
                                GO BACK
                            </button>
                        </div>
                    </div>
                )}
            </div>
            {Data && (
                <>
                    <div className="mb-1">
                        <Transition appear show={modal1} as={Fragment}>
                            <Dialog as="div" open={modal1} onClose={() => setModal1(false)}>
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0"
                                    enterTo="opacity-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100"
                                    leaveTo="opacity-0"
                                >
                                    <div className="fixed inset-0" />
                                </Transition.Child>

                                <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
                                    <div className="flex min-h-screen items-start justify-center px-4" style={{ width: '30%', margin: 'auto' }}>
                                        <Transition.Child
                                            as={Fragment}
                                            enter="ease-out duration-300"
                                            enterFrom="opacity-0 scale-95"
                                            enterTo="opacity-100 scale-100"
                                            leave="ease-in duration-200"
                                            leaveFrom="opacity-100 scale-100"
                                            leaveTo="opacity-0 scale-95"
                                        >
                                            <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                                <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                                    <div className="text-sm font-bold">Feedback</div>
                                                    <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => handleClear()}>
                                                        <IconX />
                                                    </button>
                                                </div>

                                                <div className="p-5 space-y-5 ">
                                                    {/* Rating */}

                                                    <table className="table-auto w-full">
                                                        <tbody className="table_border">
                                                            {/* Rating */}
                                                            <tr>
                                                                <td className="text-sm title">Rating</td>
                                                                <td className="text-xs">
                                                                    {userFeedback.every((feedback) => feedback.user_id !== employee_id) || userFeedback.length === 0 ? (
                                                                        <div className="flex gap-4">
                                                                            {[1, 2, 3, 4, 5].map((starValue) => (
                                                                                <FaStar
                                                                                    key={starValue}
                                                                                    size={23}
                                                                                    className="cursor-pointer"
                                                                                    color={starValue <= rating ? '#FFD700' : '#C0C0C0'}
                                                                                    onClick={() => handleRatingChange(starValue)}
                                                                                />
                                                                            ))}
                                                                        </div>
                                                                    ) : (
                                                                        userFeedback
                                                                            .filter((feedback: any) => feedback.user_id === employee_id)
                                                                            .map((feedback: any) => (
                                                                                <div key={feedback.user_id} className="flex gap-3">
                                                                                    {[1, 2, 3, 4, 5].map((starValue) => (
                                                                                        <FaStar key={starValue} size={23} color={starValue <= feedback.rating ? '#FFD700' : '#C0C0C0'} />
                                                                                    ))}
                                                                                </div>
                                                                            ))
                                                                    )}
                                                                </td>
                                                            </tr>

                                                            {/* Issue Type */}
                                                            {rating < 5 && UserRating !== '5' && (
                                                                <tr>
                                                                    <td className="text-sm title">Issue Type</td>
                                                                    <td className="text-xs">
                                                                        {userFeedback.every((feedback) => feedback.user_id !== employee_id) || userFeedback.length === 0 ? (
                                                                            <select id="ctnSelect1" className="form-select text-white-dark" onChange={(e) => setSelectedFeedback(e.target.value)}>
                                                                                <option value="">--Select One--</option>
                                                                                {feedbackTypes.map((feedback, index) => (
                                                                                    <option key={index} value={feedback.id}>
                                                                                        {feedback.type}
                                                                                    </option>
                                                                                ))}
                                                                            </select>
                                                                        ) : (
                                                                            userFeedback
                                                                                .filter((feedback: any) => feedback.user_id === employee_id)
                                                                                .map((feedback: any) => (
                                                                                    <div key={feedback.user_id} className="text-xs">
                                                                                        {feedback.issue_types}
                                                                                    </div>
                                                                                ))
                                                                        )}
                                                                    </td>
                                                                </tr>
                                                            )}

                                                            {/* Feedback Reason */}
                                                            {rating < 5 && UserRating !== '5' && (
                                                                <tr>
                                                                    <td className="text-sm title">Reason</td>
                                                                    <td className="text-xs">
                                                                        {userFeedback.every((feedback) => feedback.user_id !== employee_id) || userFeedback.length === 0 ? (
                                                                            <select
                                                                                id="ctnSelect2"
                                                                                className="form-select text-white-dark"
                                                                                onChange={(e) => setSelectedFeedbackDetails(e.target.value)}
                                                                            >
                                                                                <option value="">--Select One--</option>
                                                                                {feedbackDetails.map((detail, index) => (
                                                                                    <option key={index} value={detail.id}>
                                                                                        {detail.feedback_detail}
                                                                                    </option>
                                                                                ))}
                                                                            </select>
                                                                        ) : (
                                                                            userFeedback
                                                                                .filter((feedback: any) => feedback.user_id === employee_id)
                                                                                .map((feedback: any) => (
                                                                                    <div key={feedback.user_id} className="text-xs">
                                                                                        {feedback.feedback_detail}
                                                                                    </div>
                                                                                ))
                                                                        )}
                                                                    </td>
                                                                </tr>
                                                            )}

                                                            {/* Comments */}
                                                            <tr>
                                                                <td className="text-sm title">Remark</td>
                                                                <td className="text-xs">
                                                                    {userFeedback.every((feedback) => feedback.user_id !== employee_id) || userFeedback.length === 0 ? (
                                                                        <textarea id="comment" placeholder="Enter your remark" className="textarea" onChange={(e) => handlecomment(e.target.value)} />
                                                                    ) : (
                                                                        userFeedback
                                                                            .filter((feedback: any) => feedback.user_id === employee_id)
                                                                            .map((feedback: any) => (
                                                                                <div key={feedback.user_id} className="text-xs">
                                                                                    {feedback.comment}
                                                                                </div>
                                                                            ))
                                                                    )}
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>

                                                    {userFeedback.every((feedback) => feedback.user_id !== employee_id) && (
                                                        <div className="mt-8 flex items-center justify-end">
                                                            <button type="button" className="btn btn-danger" onClick={() => handleClear()}>
                                                                Close
                                                            </button>
                                                            <button type="submit" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={handlesubmit}>
                                                                Submit
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Submit and Close Buttons */}
                                            </Dialog.Panel>
                                        </Transition.Child>
                                    </div>
                                </div>
                            </Dialog>
                        </Transition>
                    </div>
                    <div className="mb-1">
                        <Transition appear show={modal3} as={Fragment}>
                            <Dialog as="div" open={modal3} onClose={() => setModal3(true)}>
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0"
                                    enterTo="opacity-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100"
                                    leaveTo="opacity-0"
                                >
                                    <div className="fixed inset-0" />
                                </Transition.Child>
                                <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
                                    <div className="testste flex min-h-screen items-start justify-center px-4" style={{ width: '100%', margin: 'auto' }}>
                                        <Transition.Child
                                            as={Fragment}
                                            enter="ease-out duration-300"
                                            enterFrom="opacity-0 scale-95"
                                            enterTo="opacity-100 scale-100"
                                            leave="ease-in duration-200"
                                            leaveFrom="opacity-100 scale-100"
                                            leaveTo="opacity-0 scale-95"
                                        >
                                            <Dialog.Panel as="div" className="panel my-8 w-full max-w-2xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                                <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                                    <div className="text-sm font-bold">Flight Travel Policy</div>
                                                    <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => handleClear()}>
                                                        <IconX />
                                                    </button>
                                                </div>
                                                <hr />
                                                <div className="p-5 space-y-5">
                                                    <div className="overflow-x-auto">
                                                        <table className="table-auto w-full border-collapse border border-gray-300">
                                                            {/* Table Header */}
                                                            <thead>
                                                                <tr className=" theme_color text-white">
                                                                    <th className="border border-gray-300 text-xs px-4 py-2">Sr No.</th>
                                                                    <th className="border border-gray-300 text-xs px-4 py-2">Trip Type</th>
                                                                    <th className="border border-gray-300 text-xs px-4 py-2">Allowed Class</th>
                                                                    <th className="border border-gray-300 text-xs px-4 py-2">Budget</th>
                                                                </tr>
                                                            </thead>
                                                            {/* Table Body */}
                                                            {policydata.length > 0 ? (
                                                                <tbody>
                                                                    {policydata.map((Policy, index) => (
                                                                        <tr key={index} className="hover:bg-gray-50">
                                                                            <td className="border border-gray-300 text-xs px-4 py-2">{index + 1}</td>
                                                                            <td className="border border-gray-300 text-xs px-4 py-2">{Policy.flight_trip_type || 'NA'}</td>
                                                                            <td className="border border-gray-300 text-xs px-4 py-2">{Policy.flight_eligibility || 'NA'}</td>
                                                                            <td className="border border-gray-300 text-xs px-4 py-2">{Policy.flight_budget || 'NA'}</td>
                                                                        </tr>
                                                                    ))}
                                                                </tbody>
                                                            ) : (
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={4} className="border border-gray-300 text-xs px-4 py-2">
                                                                            {' '}
                                                                            <center> Not covered under any travel policy </center>{' '}
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            )}
                                                        </table>
                                                    </div>
                                                    {/* Close Button */}

                                                    <div className="mt-8 flex items-center justify-end">
                                                        <button type="button" className="btn btn-danger" onClick={handleClear}>
                                                            Close
                                                        </button>
                                                    </div>
                                                </div>
                                            </Dialog.Panel>
                                        </Transition.Child>
                                    </div>
                                </div>
                            </Dialog>
                        </Transition>
                    </div>
                    <div className="mb-1">
                        <Transition appear show={modal4} as={Fragment}>
                            <Dialog as="div" open={modal4} onClose={() => setModal4(true)}>
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0"
                                    enterTo="opacity-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100"
                                    leaveTo="opacity-0"
                                >
                                    <div className="fixed inset-0" />
                                </Transition.Child>
                                <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
                                    <div className="testste flex min-h-screen items-start justify-center px-4" style={{ width: '100%', margin: 'auto' }}>
                                        <Transition.Child
                                            as={Fragment}
                                            enter="ease-out duration-300"
                                            enterFrom="opacity-0 scale-95"
                                            enterTo="opacity-100 scale-100"
                                            leave="ease-in duration-200"
                                            leaveFrom="opacity-100 scale-100"
                                            leaveTo="opacity-0 scale-95"
                                        >
                                            <Dialog.Panel as="div" className="panel my-8 w-full max-w-md overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                                <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                                    <div className="text-sm font-bold">Boarding Pass</div>
                                                    <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => handleClear()}>
                                                        <IconX />
                                                    </button>
                                                </div>
                                                <hr />
                                                <div className="p-5 space-y-5">
                                                    <div className="overflow-x-auto">
                                                        <table className="table-auto w-full border-collapse border border-gray-300">
                                                            {/* Table Header */}
                                                            <thead>
                                                                <tr className=" theme_color text-white">
                                                                    <th className="border border-gray-300 text-xs px-4 py-2">Passenger</th>
                                                                    <th className="border border-gray-300 text-xs px-4 py-2">Boarding Pass</th>
                                                                </tr>
                                                            </thead>
                                                            {/* Table Body */}

                                                            <tbody>
                                                                {selectedPassengers.map((Data, index) => (
                                                                    <tr key={index} className="hover:bg-gray-50">
                                                                        <td className="border border-gray-300 text-xs px-4 py-2">{Data.name}</td>
                                                                        <td className="border border-gray-300 text-xs px-4 py-2">
                                                                            {Data.boardingPass ? (
                                                                                <a href={Data.boardingPass} target="blank" style={{ color: 'blue' }}>
                                                                                    {' '}
                                                                                    Click To Open
                                                                                </a>
                                                                            ) : (
                                                                                <span style={{ color: 'red' }}>Boarding Pass Not Available</span>
                                                                            )}
                                                                        </td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                    {/* Close Button */}

                                                    <div className="mt-8 flex items-center justify-end">
                                                        <button type="button" className="btn btn-danger" onClick={handleClear}>
                                                            Close
                                                        </button>
                                                    </div>
                                                </div>
                                            </Dialog.Panel>
                                        </Transition.Child>
                                    </div>
                                </div>
                            </Dialog>
                        </Transition>
                    </div>
                    <div className="pl-5 pr-5">
                        {loading ? ( // Display loader if loading state is true
                            <div className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-white bg-opacity-70">
                                <div className="theme loader mb-4">
                                    <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                                </div>
                            </div>
                        ) : (
                            <div>
                                <div className="flex flex-wrap justify-center">
                                    <div className="timeline-container lg:p-5 sm:p-2 md:p-3 mt-1">{renderTimeline()}</div>
                                </div>
                                <div className="grid grid-cols-2 ">
                                    <div className="ml-6">
                                        <button onClick={copyToClipboard} className="btn button_color test2  btn-success">
                                            Copy To Clipboard
                                        </button>
                                        <div className="pl-7">{copied && <span className="text-green-500 text-xs">Copied !</span>}</div>
                                    </div>
                                    <div>
                                        {Data.departure_date && (Data.status == 'Assigned' || Data.status == 'Invoice Created') && new Date() > new Date(Data.departure_date.toString()) && (
                                            <div>
                                                <div className="flex md:items-center md:flex-row flex-col">
                                                    <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                                                        {userFeedback.every((feedback) => feedback.user_id !== employee_id) || userFeedback.length === 0 ? (
                                                            <button className="btn button_color btn-success test2 buttonmargin" onClick={() => setModal1(true)}>
                                                                Share Your Feedback
                                                            </button>
                                                        ) : (
                                                            <div className="flex buttonmargin" onClick={() => setModal1(true)}>
                                                                <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/2 sm:ltr:mr-2 rtl:ml-2 text-xs">
                                                                    User Rating
                                                                </label>
                                                                {[1, 2, 3, 4, 5].map((starValue) => (
                                                                    <FaStar
                                                                        key={starValue}
                                                                        size={15}
                                                                        color={
                                                                            starValue <=
                                                                                Number(userFeedback.filter((feedback: any) => feedback.user_id === employee_id).map((feedback: any) => feedback.rating)[0])
                                                                                ? '#FFD700'
                                                                                : '#C0C0C0'
                                                                        }
                                                                    />
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className=" ">
                                    {Data.status == 'Approved' && (
                                        <div className="grid md:grid-cols-3 lg:grid-cols-3">
                                            <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                                ? 'NA'
                                                                                : formatDate(Data.auth_accept_time)}
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                        <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Usage Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.usage_type}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">From</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">To</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.to_city}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Flight Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.flight_type}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Trip Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.trip_type}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Seat Type </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.seat_type}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Preferred Flight / Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.preferred_flight || 'NA'}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Departure Date</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate2(Data.departure_date)}</td>
                                                                    </tr>
                                                                    {/* <tr>
                                                <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                <td className="mb-5 mr-5 table-cell">{rowData.status}</td>
                                            </tr> */}{' '}
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {(() => {
                                                                                const type = Data.created_type;

                                                                                if (!type || type === 'NA' || type === '') {
                                                                                    return 'NA';
                                                                                }

                                                                                const lowerType = type.toLowerCase();

                                                                                if (lowerType === 'taxivaxi') {
                                                                                    return 'Cotrav (offline)';
                                                                                } else if (lowerType === 'employee') {
                                                                                    return 'Employee (online)';
                                                                                } else if (lowerType === 'spoc') {
                                                                                    return 'Spoc (online)';
                                                                                } else {
                                                                                    return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                                }
                                                                            })()}
                                                                        </td>
                                                                    </tr>
                                                                    {has_assessment_codes ? (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                    ? 'NA'
                                                                                    : Data.assessment_code}
                                                                            </td>
                                                                        </tr>
                                                                    ) : (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                    ? 'NA'
                                                                                    : Data.assessment_code}
                                                                            </td>
                                                                        </tr>
                                                                    )}
                                                                    {Admin_id == '13' ? (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                        </tr>
                                                                    ) : (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                        </tr>
                                                                    )}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                            <div className="w-full table-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        {passengerData.map((passenger, index) => (
                                                                            <React.Fragment key={index}>
                                                                                <tr>
                                                                                    <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                        Passenger {index + 1}
                                                                                    </th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Travel Policy</td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        <button
                                                                                            className="btn button_color test2  btn-success"
                                                                                            onClick={() => {
                                                                                                TravelPolicy(passenger.id);
                                                                                                setModal3(true);
                                                                                            }}
                                                                                        >
                                                                                            Travel Policy
                                                                                        </button>
                                                                                    </td>
                                                                                </tr>
                                                                            </React.Fragment>
                                                                        ))}
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div>
                                                {Data.created_type == 'Spoc' ||
                                                    (Data.created_type == 'spoc' && (
                                                        <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className=" w-full table-auto table-striped">
                                                                            {Data && (
                                                                                <tbody>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                    </tr>
                                                                                    {Data && (
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                        </tr>
                                                                                    )}
                                                                                </tbody>
                                                                            )}
                                                                        </table>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                {has_auth_level == '1' && (
                                                    <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className=" w-full table-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                {Data.approver1_name === Data.approver2_name ? (
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Approver</td>
                                                                                        <td className="mb-5 mr-5 table-cell">
                                                                                            {Data.approver1_name}( {Data.approver1_contact})
                                                                                        </td>
                                                                                    </tr>
                                                                                ) : (
                                                                                    <>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Approver 1 </td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {Data.approver1_name}( {Data.approver1_contact})
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Approver 2 </td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {Data.approver2_name}( {Data.approver2_contact})
                                                                                            </td>
                                                                                        </tr>
                                                                                    </>
                                                                                )}
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                    {Data.status == 'Cancelled By SPOC' && (
                                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                {Data && (
                                                                    <tbody>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                                    ? 'NA'
                                                                                    : formatDate(Data.auth_accept_time)}
                                                                            </td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                            <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Cancellation Reason</td>
                                                                            <td className="mb-5 mr-5 table-cell title text-red-500">{Data.spoc_cancel_reason || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Cancellation Date | Time</td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.spoc_cancel_date)}</td>
                                                                        </tr>

                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Email</td>
                                                                            <td className="mb-5 mr-5 table-cell title">
                                                                                {Data.booking_email ? Data.booking_email : <span style={{ color: 'red' }}>Email not attached</span>}
                                                                            </td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Usage Type</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.usage_type}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">From</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">To</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.to_city}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Flight Type</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.flight_type}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Trip Type</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.trip_type}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Seat Type </td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.seat_type}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Preferred Flight / Time</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.preferred_flight || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Departure Date </td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate2(Data.departure_date)}</td>
                                                                        </tr>

                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {(() => {
                                                                                    const type = Data.created_type;

                                                                                    if (!type || type === 'NA' || type === '') {
                                                                                        return 'NA';
                                                                                    }

                                                                                    const lowerType = type.toLowerCase();

                                                                                    if (lowerType === 'taxivaxi') {
                                                                                        return 'Cotrav (offline)';
                                                                                    } else if (lowerType === 'employee') {
                                                                                        return 'Employee (online)';
                                                                                    } else if (lowerType === 'spoc') {
                                                                                        return 'Spoc (online)';
                                                                                    } else {
                                                                                        return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                                    }
                                                                                })()}
                                                                            </td>
                                                                        </tr>
                                                                        {has_assessment_codes ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                        ? 'NA'
                                                                                        : Data.assessment_code}
                                                                                </td>
                                                                            </tr>
                                                                        ) : (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                        ? 'NA'
                                                                                        : Data.assessment_code}
                                                                                </td>
                                                                            </tr>
                                                                        )}
                                                                        {Admin_id == '13' ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                            </tr>
                                                                        ) : (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                            </tr>
                                                                        )}
                                                                    </tbody>
                                                                )}
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                            <div className="w-full table-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        {passengerData.map((passenger, index) => (
                                                                            <React.Fragment key={index}>
                                                                                <tr>
                                                                                    <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                        Passenger {index + 1}
                                                                                    </th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Travel Policy</td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        <button
                                                                                            className="btn button_color test2  btn-success"
                                                                                            onClick={() => {
                                                                                                TravelPolicy(passenger.id);
                                                                                                setModal3(true);
                                                                                            }}
                                                                                        >
                                                                                            Travel Policy
                                                                                        </button>
                                                                                    </td>
                                                                                </tr>
                                                                            </React.Fragment>
                                                                        ))}
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div>
                                                {Data.created_type == 'Spoc' ||
                                                    (Data.created_type == 'spoc' && (
                                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className=" w-full table-auto table-striped">
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                </tr>
                                                                                {Data && (
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                    </tr>
                                                                                )}
                                                                            </tbody>
                                                                        </table>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                            </div>
                                        </div>
                                    )}
                                    {Data.status == 'Cancelled By Employee' && (
                                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                {Data && (
                                                                    <tbody>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                                    ? 'NA'
                                                                                    : formatDate(Data.auth_accept_time)}
                                                                            </td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                            <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Cancellation Reason</td>
                                                                            <td className="mb-5 mr-5 table-cell title text-red-500">{Data.employee_cancel_reason || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Cancellation Date | Time</td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.employee_cancel_date)}</td>
                                                                        </tr>

                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Email</td>
                                                                            <td className="mb-5 mr-5 table-cell title">
                                                                                {Data.booking_email ? Data.booking_email : <span style={{ color: 'red' }}>Email not attached</span>}
                                                                            </td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Usage Type</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.usage_type}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">From</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">To</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.to_city}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Flight Type</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.flight_type}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Trip Type</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.trip_type}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Seat Type </td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.seat_type}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Preferred Flight / Time</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.preferred_flight || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Departure Date </td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate2(Data.departure_date)}</td>
                                                                        </tr>

                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {(() => {
                                                                                    const type = Data.created_type;

                                                                                    if (!type || type === 'NA' || type === '') {
                                                                                        return 'NA';
                                                                                    }

                                                                                    const lowerType = type.toLowerCase();

                                                                                    if (lowerType === 'taxivaxi') {
                                                                                        return 'Cotrav (offline)';
                                                                                    } else if (lowerType === 'employee') {
                                                                                        return 'Employee (online)';
                                                                                    } else if (lowerType === 'spoc') {
                                                                                        return 'Spoc (online)';
                                                                                    } else {
                                                                                        return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                                    }
                                                                                })()}
                                                                            </td>
                                                                        </tr>
                                                                        {has_assessment_codes ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                        ? 'NA'
                                                                                        : Data.assessment_code}
                                                                                </td>
                                                                            </tr>
                                                                        ) : (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                        ? 'NA'
                                                                                        : Data.assessment_code}
                                                                                </td>
                                                                            </tr>
                                                                        )}
                                                                        {Admin_id == '13' ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                            </tr>
                                                                        ) : (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                            </tr>
                                                                        )}
                                                                    </tbody>
                                                                )}
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                            <div className="w-full table-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        {passengerData.map((passenger, index) => (
                                                                            <React.Fragment key={index}>
                                                                                <tr>
                                                                                    <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                        Passenger {index + 1}
                                                                                    </th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Travel Policy</td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        <button
                                                                                            className="btn button_color test2  btn-success"
                                                                                            onClick={() => {
                                                                                                TravelPolicy(passenger.id);
                                                                                                setModal3(true);
                                                                                            }}
                                                                                        >
                                                                                            Travel Policy
                                                                                        </button>
                                                                                    </td>
                                                                                </tr>
                                                                            </React.Fragment>
                                                                        ))}
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div>
                                                {Data.created_type == 'Spoc' ||
                                                    (Data.created_type == 'spoc' && (
                                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className=" w-full table-auto table-striped">
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                </tr>
                                                                                {Data && (
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                    </tr>
                                                                                )}
                                                                            </tbody>
                                                                        </table>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                            </div>
                                        </div>
                                    )}
                                    {Data.status == 'Rejected By Approver' && (
                                        <div className="grid md:grid-cols-3 lg:grid-cols-3">
                                            <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                    </tr>
                                                                    {/* <tr>
                                                        <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                        <td className="mb-5 mr-5 table-cell">{rowData.auth_accept_time === '0000-00-00 00:00:00' ? 'NA' : formatDate(rowData.auth_accept_time)}</td>
                                                    </tr> */}
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                        <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                    </tr>
                                                                    {Data && (
                                                                        <>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Rejection Reason</td>
                                                                                <td className="mb-5 mr-5 table-cell title text-red-500">{Data.auth_reject_reason}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Rejection Date | Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">{formatDate(Data.auth_reject_time)}</td>
                                                                            </tr>
                                                                        </>
                                                                    )}
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Usage Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.usage_type}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">From</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title ">To</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.to_city}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Flight Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.flight_type}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Trip Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.trip_type}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Seat Type </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.seat_type}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Preferred Flight / Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.preferred_flight || 'NA'}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Departure Date </td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate2(Data.departure_date)}</td>
                                                                    </tr>

                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {(() => {
                                                                                const type = Data.created_type;

                                                                                if (!type || type === 'NA' || type === '') {
                                                                                    return 'NA';
                                                                                }

                                                                                const lowerType = type.toLowerCase();

                                                                                if (lowerType === 'taxivaxi') {
                                                                                    return 'Cotrav (offline)';
                                                                                } else if (lowerType === 'employee') {
                                                                                    return 'Employee (online)';
                                                                                } else if (lowerType === 'spoc') {
                                                                                    return 'Spoc (online)';
                                                                                } else {
                                                                                    return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                                }
                                                                            })()}
                                                                        </td>
                                                                    </tr>
                                                                    {has_assessment_codes ? (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                    ? 'NA'
                                                                                    : Data.assessment_code}
                                                                            </td>
                                                                        </tr>
                                                                    ) : (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                    ? 'NA'
                                                                                    : Data.assessment_code}
                                                                            </td>
                                                                        </tr>
                                                                    )}
                                                                    {Admin_id == '13' ? (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                        </tr>
                                                                    ) : (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                        </tr>
                                                                    )}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                            <div className="w-full table-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        {passengerData.map((passenger, index) => (
                                                                            <React.Fragment key={index}>
                                                                                <tr>
                                                                                    <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                        Passenger {index + 1}
                                                                                    </th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Travel Policy</td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        <button
                                                                                            className="btn button_color test2  btn-success"
                                                                                            onClick={() => {
                                                                                                TravelPolicy(passenger.id);
                                                                                                setModal3(true);
                                                                                            }}
                                                                                        >
                                                                                            Travel Policy
                                                                                        </button>
                                                                                    </td>
                                                                                </tr>
                                                                            </React.Fragment>
                                                                        ))}
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div>
                                                {Data.created_type == 'Spoc' ||
                                                    (Data.created_type == 'spoc' && (
                                                        <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className=" w-full table-auto table-striped">
                                                                            {Data && (
                                                                                <tbody>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                    </tr>
                                                                                </tbody>
                                                                            )}
                                                                        </table>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                {has_auth_level == '1' && (
                                                    <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className=" w-full table-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                {Data.approver1_name === Data.approver2_name ? (
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Approver </td>
                                                                                        <td className="mb-5 mr-5 table-cell">
                                                                                            {Data.approver1_name}( {Data.approver1_contact})
                                                                                        </td>
                                                                                    </tr>
                                                                                ) : (
                                                                                    <>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Approver 1 </td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {Data.approver1_name}( {Data.approver1_contact})
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Approver 2 </td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {Data.approver2_name}( {Data.approver2_contact})
                                                                                            </td>
                                                                                        </tr>
                                                                                    </>
                                                                                )}
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                    {Data.status == 'Invoice Created' && Data.invoice_status_str !== 'Billed' && (
                                        <div className="grid md:grid-cols-3 lg:grid-cols-3">
                                            <div>
                                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                                    ? 'NA'
                                                                                    : formatDate(Data.auth_accept_time)}
                                                                            </td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                            <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                        </tr>
                                                                        {ticket_price === '1' ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Voucher</td>
                                                                                <td className="mb-5 mr-5 table-cell title">
                                                                                    {Data.ticket ? (
                                                                                        <a href={Data.ticket} target="_blank" style={{ color: 'blue' }}>
                                                                                            Click To Open
                                                                                        </a>
                                                                                    ) : (
                                                                                        <span style={{ color: 'red' }}>Ticket Not Available</span>
                                                                                    )}
                                                                                </td>
                                                                            </tr>
                                                                        ) : (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Voucher</td>
                                                                                <td className="mb-5 mr-5 table-cell title">
                                                                                    {Data.voucher ? (
                                                                                        <a href={Data.voucher} target="_blank" style={{ color: 'blue' }}>
                                                                                            Click To Open
                                                                                        </a>
                                                                                    ) : (
                                                                                        <span style={{ color: 'red' }}>voucher Not Available</span>
                                                                                    )}
                                                                                </td>
                                                                            </tr>
                                                                        )}
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Usage Type</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.usage_type}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">From</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">To</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.to_city}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Flight Type</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.flight_type}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Trip Type</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.trip_type}</td>
                                                                        </tr>

                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Seat Type </td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.seat_type}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Preferred Flight / Time</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.preferred_flight || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Departure Date </td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate2(Data.departure_date)}</td>
                                                                        </tr>

                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {(() => {
                                                                                    const type = Data.created_type;

                                                                                    if (!type || type === 'NA' || type === '') {
                                                                                        return 'NA';
                                                                                    }

                                                                                    const lowerType = type.toLowerCase();

                                                                                    if (lowerType === 'taxivaxi') {
                                                                                        return 'Cotrav (offline)';
                                                                                    } else if (lowerType === 'employee') {
                                                                                        return 'Employee (online)';
                                                                                    } else if (lowerType === 'spoc') {
                                                                                        return 'Spoc (online)';
                                                                                    } else {
                                                                                        return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                                    }
                                                                                })()}
                                                                            </td>
                                                                        </tr>
                                                                        {has_assessment_codes ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                        ? 'NA'
                                                                                        : Data.assessment_code}
                                                                                </td>
                                                                            </tr>
                                                                        ) : (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                        ? 'NA'
                                                                                        : Data.assessment_code}
                                                                                </td>
                                                                            </tr>
                                                                        )}
                                                                        {Admin_id == '13' ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                            </tr>
                                                                        ) : (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                            </tr>
                                                                        )}
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMMENTS</h5>
                                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className=" w-full table-auto table-striped">
                                                                    <tbody>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Company Comment</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.comment_client || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Vendor Reply</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.comment_taxivaxi || 'NA'}</td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div>
                                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">ASSIGNED FLIGHT DETAILS</h5>
                                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className=" w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Assign Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.taxivaxi_assign_time)}</td>
                                                        </tr> */}
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Onward Jounery Details
                                                                                </th>
                                                                            </tr>
                                                                            {Flight && Flight.length > 0 ? (
                                                                                Flight.map((flight: any, index: number) => (
                                                                                    <React.Fragment key={index}>
                                                                                        <tr>
                                                                                            <th colSpan={2} className="theme p-2 ">
                                                                                                From {flight.from_city} To {flight.to_city}
                                                                                            </th>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">From City</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{flight.from_city || 'NA'}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">To City</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{flight.to_city || 'NA'}</td>
                                                                                        </tr>

                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Arrives Date | Time</td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {flight.arrival_datetime === '0000-00-00 00:00:00' ||
                                                                                                    flight.arrival_datetime === 'NA' ||
                                                                                                    flight.arrival_datetime === null
                                                                                                    ? 'NA'
                                                                                                    : formatDate(flight.arrival_datetime)}
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Departure Date | Time</td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {flight.departure_datetime === '0000-00-00 00:00:00' ||
                                                                                                    flight.departure_datetime === 'NA' ||
                                                                                                    flight.departure_datetime === null
                                                                                                    ? 'NA'
                                                                                                    : formatDate(flight.departure_datetime)}
                                                                                            </td>
                                                                                        </tr>

                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Flight Name</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{flight.flight_name || 'NA'}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Flight Number</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{flight.flight_no || 'NA'}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">PNR Number</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{flight.pnr_no || ''}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Boarding Pass</td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {' '}
                                                                                                <button
                                                                                                    className="btn button_color test2  btn-success"
                                                                                                    onClick={() => {
                                                                                                        const passengers =
                                                                                                            flight.passenger_data?.map((p: any) => ({
                                                                                                                name: p.people_name || 'Unknown Passenger',
                                                                                                                boardingPass: p.boarding_pass || null,
                                                                                                            })) || [];

                                                                                                        setSelectedPassengers(passengers);
                                                                                                        setModal4(true);
                                                                                                    }}
                                                                                                >
                                                                                                    Boarding Pass
                                                                                                </button>
                                                                                            </td>
                                                                                        </tr>
                                                                                    </React.Fragment>
                                                                                ))
                                                                            ) : (
                                                                                <tr>
                                                                                    <th colSpan={2} className="  p-2 ">
                                                                                        No Journey Details Available
                                                                                    </th>
                                                                                </tr>
                                                                            )}
                                                                            {Data.trip_type === 'Round Trip' && (
                                                                                <>
                                                                                    <tr>
                                                                                        <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                            Return Journey Details
                                                                                        </th>
                                                                                    </tr>
                                                                                    {returnFlight && returnFlight.length > 0 ? (
                                                                                        returnFlight.map((flight: any, index: number) => (
                                                                                            <React.Fragment key={index}>
                                                                                                <tr>
                                                                                                    <th colSpan={2} className="theme p-2 ">
                                                                                                        From {flight.from_city} To {flight.to_city}
                                                                                                    </th>
                                                                                                </tr>
                                                                                                <tr>
                                                                                                    <td className="mb-5 mr-5 table-cell title">From City</td>
                                                                                                    <td className="mb-5 mr-5 table-cell">{flight.from_city || 'NA'}</td>
                                                                                                </tr>
                                                                                                <tr>
                                                                                                    <td className="mb-5 mr-5 table-cell title">To City</td>
                                                                                                    <td className="mb-5 mr-5 table-cell">{flight.to_city || 'NA'}</td>
                                                                                                </tr>
                                                                                                <tr>
                                                                                                    <td className="mb-5 mr-5 table-cell title">Arrives Date | Time</td>
                                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                                        {flight.arrival_datetime === '0000-00-00 00:00:00' ||
                                                                                                            flight.arrival_datetime === 'NA' ||
                                                                                                            flight.arrival_datetime === null
                                                                                                            ? 'NA'
                                                                                                            : formatDate(flight.arrival_datetime)}
                                                                                                    </td>
                                                                                                </tr>
                                                                                                <tr>
                                                                                                    <td className="mb-5 mr-5 table-cell title">Departure Date | Time</td>
                                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                                        {flight.departure_datetime === '0000-00-00 00:00:00' ||
                                                                                                            flight.departure_datetime === 'NA' ||
                                                                                                            flight.departure_datetime === null
                                                                                                            ? 'NA'
                                                                                                            : formatDate(flight.departure_datetime)}
                                                                                                    </td>
                                                                                                </tr>

                                                                                                <tr>
                                                                                                    <td className="mb-5 mr-5 table-cell title">Flight Name</td>
                                                                                                    <td className="mb-5 mr-5 table-cell">{flight.flight_name || 'NA'}</td>
                                                                                                </tr>
                                                                                                <tr>
                                                                                                    <td className="mb-5 mr-5 table-cell title">Flight Number</td>
                                                                                                    <td className="mb-5 mr-5 table-cell">{flight.flight_no || 'NA'}</td>
                                                                                                </tr>
                                                                                                <tr>
                                                                                                    <td className="mb-5 mr-5 table-cell title">PNR Number</td>
                                                                                                    <td className="mb-5 mr-5 table-cell">{flight.pnr_no || ''}</td>
                                                                                                </tr>
                                                                                                <tr>
                                                                                                    <td className="mb-5 mr-5 table-cell title">Boarding Pass</td>
                                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                                        {flight.passenger_data?.every((p: any) => !p.boarding_pass || p.boarding_pass.trim() === '') ? (
                                                                                                            <span className="text-red-500 font-semibold">Not Available</span>
                                                                                                        ) : (
                                                                                                            <button
                                                                                                                className="btn button_color test2 btn-success"
                                                                                                                onClick={() => {
                                                                                                                    const passengers =
                                                                                                                        flight.passenger_data?.map((p: any) => ({
                                                                                                                            name: p.people_name || 'Unknown Passenger',
                                                                                                                            boardingPass: p.boarding_pass?.trim() || null,
                                                                                                                        })) || [];

                                                                                                                    setSelectedPassengers(passengers);
                                                                                                                    setModal4(true);
                                                                                                                }}
                                                                                                            >
                                                                                                                Boarding Pass
                                                                                                            </button>
                                                                                                        )}
                                                                                                    </td>
                                                                                                </tr>
                                                                                            </React.Fragment>
                                                                                        ))
                                                                                    ) : (
                                                                                        <tr>
                                                                                            <th colSpan={2} className="  p-2 ">
                                                                                                No Return Journey Details Available
                                                                                            </th>
                                                                                        </tr>
                                                                                    )}
                                                                                </>
                                                                            )}
                                                                        </tbody>
                                                                    )}
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                {/* <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full h-full bg-white card_shadow rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className=" theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Invoice Date | Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">{formatDate(Data.created)}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Ticket</td>
                                                                                <td className="mb-5 mr-5 table-cell title">
                                                                                    {Data.ticket ? (
                                                                                        <a href={Data.ticket} target="blank" style={{ color: 'blue' }}>
                                                                                            {' '}
                                                                                            Click To Open
                                                                                        </a>
                                                                                    ) : (
                                                                                        <span style={{ color: 'red' }}>Ticket Not Available</span>
                                                                                    )}
                                                                                </td>
                                                                            </tr>

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Total</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Invoice Status</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.invoice_status_str}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    )}
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div> */}
                                            </div>
                                            <div>
                                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                            <div className="w-full table-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        {passengerData.map((passenger, index) => (
                                                                            <React.Fragment key={index}>
                                                                                <tr>
                                                                                    <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                        Passenger {index + 1}
                                                                                    </th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                                </tr>

                                                                                {/* Find the matching ticket for this passenger */}
                                                                                {Ticket.filter((ticket) => ticket.people_id === passenger.id).map((ticket: any, ticketIndex: any) => (
                                                                                    <tr key={ticketIndex}>
                                                                                        <td className="mb-5 mr-5 table-cell title">Ticket Number</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{ticket.ticket_no}</td>
                                                                                    </tr>
                                                                                ))}
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Travel Policy</td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        <button
                                                                                            className="btn button_color test2  btn-success"
                                                                                            onClick={() => {
                                                                                                TravelPolicy(passenger.id);
                                                                                                setModal3(true);
                                                                                            }}
                                                                                        >
                                                                                            Travel Policy
                                                                                        </button>
                                                                                    </td>
                                                                                </tr>
                                                                            </React.Fragment>
                                                                        ))}
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                {Data.created_type == 'Spoc' ||
                                                    (Data.created_type == 'spoc' && (
                                                        <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className=" w-full table-auto table-striped">
                                                                            {Data && (
                                                                                <tbody>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                    </tr>
                                                                                </tbody>
                                                                            )}
                                                                        </table>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                {has_auth_level == '1' && (
                                                    <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className=" w-full table-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                {Data.approver1_name === Data.approver2_name ? (
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Approver</td>
                                                                                        <td className="mb-5 mr-5 table-cell">
                                                                                            {Data.approver1_name}( {Data.approver1_contact})
                                                                                        </td>
                                                                                    </tr>
                                                                                ) : (
                                                                                    <>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Approver 1 </td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {Data.approver1_name}( {Data.approver1_contact})
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Approver 2 </td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {Data.approver2_name}( {Data.approver2_contact})
                                                                                            </td>
                                                                                        </tr>
                                                                                    </>
                                                                                )}
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                    {Data.status == 'Assigned' && (
                                        <div className="grid md:grid-cols-3 lg:grid-cols-3">
                                            <div>
                                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                                    ? 'NA'
                                                                                    : formatDate(Data.auth_accept_time)}
                                                                            </td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                            <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                        </tr>
                                                                        {ticket_price === '1' ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Voucher</td>
                                                                                <td className="mb-5 mr-5 table-cell title">
                                                                                    {Data.ticket ? (
                                                                                        <a href={Data.ticket} target="_blank" style={{ color: 'blue' }}>
                                                                                            Click To Open
                                                                                        </a>
                                                                                    ) : (
                                                                                        <span style={{ color: 'red' }}>Ticket Not Available</span>
                                                                                    )}
                                                                                </td>
                                                                            </tr>
                                                                        ) : (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Voucher</td>
                                                                                <td className="mb-5 mr-5 table-cell title">
                                                                                    {Data.voucher ? (
                                                                                        <a href={Data.voucher} target="_blank" style={{ color: 'blue' }}>
                                                                                            Click To Open
                                                                                        </a>
                                                                                    ) : (
                                                                                        <span style={{ color: 'red' }}>voucher Not Available</span>
                                                                                    )}
                                                                                </td>
                                                                            </tr>
                                                                        )}
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Usage Type</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.usage_type}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">From</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">To</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.to_city}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title ">Flight Type</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.flight_type}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Trip Type</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.trip_type}</td>
                                                                        </tr>

                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Seat Type </td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.seat_type}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Preferred Flight / Time</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.preferred_flight || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Departure Date </td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate2(Data.departure_date)}</td>
                                                                        </tr>

                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {(() => {
                                                                                    const type = Data.created_type;

                                                                                    if (!type || type === 'NA' || type === '') {
                                                                                        return 'NA';
                                                                                    }

                                                                                    const lowerType = type.toLowerCase();

                                                                                    if (lowerType === 'taxivaxi') {
                                                                                        return 'Cotrav (offline)';
                                                                                    } else if (lowerType === 'employee') {
                                                                                        return 'Employee (online)';
                                                                                    } else if (lowerType === 'spoc') {
                                                                                        return 'Spoc (online)';
                                                                                    } else {
                                                                                        return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                                    }
                                                                                })()}
                                                                            </td>
                                                                        </tr>
                                                                        {has_assessment_codes ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                        ? 'NA'
                                                                                        : Data.assessment_code}
                                                                                </td>
                                                                            </tr>
                                                                        ) : (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                        ? 'NA'
                                                                                        : Data.assessment_code}
                                                                                </td>
                                                                            </tr>
                                                                        )}
                                                                        {Admin_id == '13' ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                            </tr>
                                                                        ) : (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                            </tr>
                                                                        )}
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                {Data.created_type == 'Spoc' ||
                                                    (Data.created_type == 'spoc' && (
                                                        <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className=" w-full table-auto table-striped">
                                                                            {Data && (
                                                                                <tbody>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                    </tr>
                                                                                </tbody>
                                                                            )}
                                                                        </table>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                {has_auth_level == '1' && (
                                                    <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className=" w-full table-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                {Data.approver1_name === Data.approver2_name ? (
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Approver </td>
                                                                                        <td className="mb-5 mr-5 table-cell">
                                                                                            {Data.approver1_name}( {Data.approver1_contact})
                                                                                        </td>
                                                                                    </tr>
                                                                                ) : (
                                                                                    <>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Approver 1 </td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {Data.approver1_name}( {Data.approver1_contact})
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Approver 2 </td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {Data.approver2_name}( {Data.approver2_contact})
                                                                                            </td>
                                                                                        </tr>
                                                                                    </>
                                                                                )}
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMMENTS</h5>
                                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className=" w-full table-auto table-striped">
                                                                    <tbody>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Company Comment</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.comment_client || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Vendor Reply</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.comment_taxivaxi || 'NA'}</td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div>
                                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">ASSIGNED FLIGHT DETAILS</h5>
                                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className=" w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell">Assign Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.taxivaxi_assign_time)}</td>
                                                        </tr> */}
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Onward Jounery Details
                                                                                </th>
                                                                            </tr>
                                                                            {Flight && Flight.length > 0 ? (
                                                                                Flight.map((flight: any, index: number) => (
                                                                                    <React.Fragment key={index}>
                                                                                        <tr>
                                                                                            <th colSpan={2} className="  p-2 ">
                                                                                                From {flight.from_city} To {flight.to_city}
                                                                                            </th>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">From City</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{flight.from_city || 'NA'}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">To City</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{flight.to_city || 'NA'}</td>
                                                                                        </tr>

                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Arrives Date | Time</td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {flight.arrival_datetime === '0000-00-00 00:00:00' ||
                                                                                                    flight.arrival_datetime === 'NA' ||
                                                                                                    flight.arrival_datetime === null
                                                                                                    ? 'NA'
                                                                                                    : formatDate(flight.arrival_datetime)}
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Departure Date | Time</td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {flight.departure_datetime === '0000-00-00 00:00:00' ||
                                                                                                    flight.departure_datetime === 'NA' ||
                                                                                                    flight.departure_datetime === null
                                                                                                    ? 'NA'
                                                                                                    : formatDate(flight.departure_datetime)}
                                                                                            </td>
                                                                                        </tr>

                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Flight Name</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{flight.flight_name || 'NA'}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Flight Number</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{flight.flight_no || 'NA'}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">PNR Number</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{flight.pnr_no || ''}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Boarding Pass</td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {flight.passenger_data?.every((p: any) => !p.boarding_pass || p.boarding_pass.trim() === '') ? (
                                                                                                    <span className="text-red-500 font-semibold">Not Available</span>
                                                                                                ) : (
                                                                                                    <button
                                                                                                        className="btn button_color test2 btn-success"
                                                                                                        onClick={() => {
                                                                                                            const passengers =
                                                                                                                flight.passenger_data?.map((p: any) => ({
                                                                                                                    name: p.people_name || 'Unknown Passenger',
                                                                                                                    boardingPass: p.boarding_pass?.trim() || null,
                                                                                                                })) || [];

                                                                                                            setSelectedPassengers(passengers);
                                                                                                            setModal4(true);
                                                                                                        }}
                                                                                                    >
                                                                                                        Boarding Pass
                                                                                                    </button>
                                                                                                )}
                                                                                            </td>
                                                                                        </tr>
                                                                                    </React.Fragment>
                                                                                ))
                                                                            ) : (
                                                                                <tr>
                                                                                    <th colSpan={2} className="  p-2 ">
                                                                                        No Journey Details Available
                                                                                    </th>
                                                                                </tr>
                                                                            )}
                                                                            {Data.trip_type === 'Round Trip' && (
                                                                                <>
                                                                                    <tr>
                                                                                        <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                            Return Journey Details
                                                                                        </th>
                                                                                    </tr>
                                                                                    {returnFlight && returnFlight.length > 0 ? (
                                                                                        returnFlight.map((flight: any, index: number) => (
                                                                                            <React.Fragment key={index}>
                                                                                                <tr>
                                                                                                    <th colSpan={2} className="theme p-2 ">
                                                                                                        From {flight.from_city} To {flight.to_city}
                                                                                                    </th>
                                                                                                </tr>
                                                                                                <tr>
                                                                                                    <td className="mb-5 mr-5 table-cell title">From City</td>
                                                                                                    <td className="mb-5 mr-5 table-cell">{flight.from_city || 'NA'}</td>
                                                                                                </tr>
                                                                                                <tr>
                                                                                                    <td className="mb-5 mr-5 table-cell title">To City</td>
                                                                                                    <td className="mb-5 mr-5 table-cell">{flight.to_city || 'NA'}</td>
                                                                                                </tr>
                                                                                                <tr>
                                                                                                    <td className="mb-5 mr-5 table-cell title">Arrives Date | Time</td>
                                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                                        {flight.arrival_datetime === '0000-00-00 00:00:00' ||
                                                                                                            flight.arrival_datetime === 'NA' ||
                                                                                                            flight.arrival_datetime === null
                                                                                                            ? 'NA'
                                                                                                            : formatDate(flight.arrival_datetime)}
                                                                                                    </td>
                                                                                                </tr>
                                                                                                <tr>
                                                                                                    <td className="mb-5 mr-5 table-cell title">Departure Date | Time</td>
                                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                                        {flight.departure_datetime === '0000-00-00 00:00:00' ||
                                                                                                            flight.departure_datetime === 'NA' ||
                                                                                                            flight.departure_datetime === null
                                                                                                            ? 'NA'
                                                                                                            : formatDate(flight.departure_datetime)}
                                                                                                    </td>
                                                                                                </tr>

                                                                                                <tr>
                                                                                                    <td className="mb-5 mr-5 table-cell title">Flight Name</td>
                                                                                                    <td className="mb-5 mr-5 table-cell">{flight.flight_name || 'NA'}</td>
                                                                                                </tr>
                                                                                                <tr>
                                                                                                    <td className="mb-5 mr-5 table-cell title">Flight Number</td>
                                                                                                    <td className="mb-5 mr-5 table-cell">{flight.flight_no || 'NA'}</td>
                                                                                                </tr>
                                                                                                <tr>
                                                                                                    <td className="mb-5 mr-5 table-cell title">PNR Number</td>
                                                                                                    <td className="mb-5 mr-5 table-cell">{flight.pnr_no || ''}</td>
                                                                                                </tr>
                                                                                                <tr>
                                                                                                    <td className="mb-5 mr-5 table-cell title">Boarding Pass</td>
                                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                                        {flight.passenger_data?.every((p: any) => !p.boarding_pass || p.boarding_pass.trim() === '') ? (
                                                                                                            <span className="text-red-500 font-semibold">Not Available</span>
                                                                                                        ) : (
                                                                                                            <button
                                                                                                                className="btn button_color test2 btn-success"
                                                                                                                onClick={() => {
                                                                                                                    const passengers =
                                                                                                                        flight.passenger_data?.map((p: any) => ({
                                                                                                                            name: p.people_name || 'Unknown Passenger',
                                                                                                                            boardingPass: p.boarding_pass?.trim() || null,
                                                                                                                        })) || [];

                                                                                                                    setSelectedPassengers(passengers);
                                                                                                                    setModal4(true);
                                                                                                                }}
                                                                                                            >
                                                                                                                Boarding Pass
                                                                                                            </button>
                                                                                                        )}
                                                                                                    </td>
                                                                                                </tr>
                                                                                            </React.Fragment>
                                                                                        ))
                                                                                    ) : (
                                                                                        <tr>
                                                                                            <th colSpan={2} className="  p-2 ">
                                                                                                No Return Journey Details Available
                                                                                            </th>
                                                                                        </tr>
                                                                                    )}
                                                                                </>
                                                                            )}
                                                                        </tbody>
                                                                    )}
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                {/* <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full h-full bg-white card_shadow rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className=" theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    {Data && (
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Invoice Date | Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">{formatDate(Data.created)}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Ticket</td>
                                                                                <td className="mb-5 mr-5 table-cell title">
                                                                                    {Data.ticket ? (
                                                                                        <a href={Data.ticket} target="blank" style={{ color: 'blue' }}>
                                                                                            {' '}
                                                                                            Click To Open
                                                                                        </a>
                                                                                    ) : (
                                                                                        <span style={{ color: 'red' }}>Ticket Not Available</span>
                                                                                    )}
                                                                                </td>
                                                                            </tr>

                                                                            
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Invoice Status</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.invoice_status_str}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    )}
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div> */}
                                            </div>
                                            <div>
                                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                            <div className="w-full table-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        {passengerData.map((passenger, index) => (
                                                                            <React.Fragment key={index}>
                                                                                <tr>
                                                                                    <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                        Passenger {index + 1}
                                                                                    </th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Travel Policy</td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        <button
                                                                                            className="btn button_color test2  btn-success"
                                                                                            onClick={() => {
                                                                                                TravelPolicy(passenger.id);
                                                                                                setModal3(true);
                                                                                            }}
                                                                                        >
                                                                                            Travel Policy
                                                                                        </button>
                                                                                    </td>
                                                                                </tr>
                                                                            </React.Fragment>
                                                                        ))}
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    {(Data.status == 'Rejected By Vendor' || Data.status == 'Rejected By Cotrav' || Data.status == 'Rejected By TaxiVaxi') && (
                                        <div className="grid md:grid-cols-3 lg:grid-cols-3">
                                            <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                                ? 'NA'
                                                                                : formatDate(Data.auth_accept_time)}
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                        <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Rejection Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell title text-red-500">{Data.taxivaxi_comment}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Rejection Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.taxivaxi_reject_time)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Usage Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.usage_type}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">From</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">To</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.to_city}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title ">Flight Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.flight_type}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Trip Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.trip_type}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Seat Type </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.seat_type}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Preferred Flight / Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.preferred_flight || 'NA'}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Departure Date </td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate2(Data.departure_date)}</td>
                                                                    </tr>

                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {(() => {
                                                                                const type = Data.created_type;

                                                                                if (!type || type === 'NA' || type === '') {
                                                                                    return 'NA';
                                                                                }

                                                                                const lowerType = type.toLowerCase();

                                                                                if (lowerType === 'taxivaxi') {
                                                                                    return 'Cotrav (offline)';
                                                                                } else if (lowerType === 'employee') {
                                                                                    return 'Employee (online)';
                                                                                } else if (lowerType === 'spoc') {
                                                                                    return 'Spoc (online)';
                                                                                } else {
                                                                                    return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                                }
                                                                            })()}
                                                                        </td>
                                                                    </tr>
                                                                    {has_assessment_codes ? (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                    ? 'NA'
                                                                                    : Data.assessment_code}
                                                                            </td>
                                                                        </tr>
                                                                    ) : (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                    ? 'NA'
                                                                                    : Data.assessment_code}
                                                                            </td>
                                                                        </tr>
                                                                    )}
                                                                    {Admin_id == '13' ? (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                        </tr>
                                                                    ) : (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                        </tr>
                                                                    )}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                            <div className="w-full table-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        {passengerData.map((passenger, index) => (
                                                                            <React.Fragment key={index}>
                                                                                <tr>
                                                                                    <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                        Passenger {index + 1}
                                                                                    </th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Travel Policy</td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        <button
                                                                                            className="btn button_color test2  btn-success"
                                                                                            onClick={() => {
                                                                                                TravelPolicy(passenger.id);
                                                                                                setModal3(true);
                                                                                            }}
                                                                                        >
                                                                                            Travel Policy
                                                                                        </button>
                                                                                    </td>
                                                                                </tr>
                                                                            </React.Fragment>
                                                                        ))}
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div>
                                                {Data.created_type == 'Spoc' ||
                                                    (Data.created_type == 'spoc' && (
                                                        <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className=" w-full table-auto table-striped">
                                                                            {Data && (
                                                                                <tbody>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                    </tr>
                                                                                </tbody>
                                                                            )}
                                                                        </table>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                {has_auth_level == '1' && (
                                                    <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className=" w-full table-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                {Data.approver1_name === Data.approver2_name ? (
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Approver</td>
                                                                                        <td className="mb-5 mr-5 table-cell">
                                                                                            {Data.approver1_name}( {Data.approver1_contact})
                                                                                        </td>
                                                                                    </tr>
                                                                                ) : (
                                                                                    <>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Approver 1 </td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {Data.approver1_name}( {Data.approver1_contact})
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Approver 2 </td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {Data.approver2_name}( {Data.approver2_contact})
                                                                                            </td>
                                                                                        </tr>
                                                                                    </>
                                                                                )}
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                    {(Data.status == 'Accepted By Vendor' || Data.status == 'Accepted By Cotrav') && (
                                        <div className="grid md:grid-cols-3 lg:grid-cols-3">
                                            <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                                ? 'NA'
                                                                                : formatDate(Data.auth_accept_time)}
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                        <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Usage Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.usage_type}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">From</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">To</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.to_city}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Flight Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.flight_type}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Trip Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.trip_type}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Seat Type </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.seat_type}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Preferred Flight / Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.preferred_flight || 'NA'}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Departure Date </td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate2(Data.departure_date)}</td>
                                                                    </tr>

                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {(() => {
                                                                                const type = Data.created_type;

                                                                                if (!type || type === 'NA' || type === '') {
                                                                                    return 'NA';
                                                                                }

                                                                                const lowerType = type.toLowerCase();

                                                                                if (lowerType === 'taxivaxi') {
                                                                                    return 'Cotrav (offline)';
                                                                                } else if (lowerType === 'employee') {
                                                                                    return 'Employee (online)';
                                                                                } else if (lowerType === 'spoc') {
                                                                                    return 'Spoc (online)';
                                                                                } else {
                                                                                    return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                                }
                                                                            })()}
                                                                        </td>
                                                                    </tr>
                                                                    {has_assessment_codes ? (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                    ? 'NA'
                                                                                    : Data.assessment_code}
                                                                            </td>
                                                                        </tr>
                                                                    ) : (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                    ? 'NA'
                                                                                    : Data.assessment_code}
                                                                            </td>
                                                                        </tr>
                                                                    )}
                                                                    {Admin_id == '13' ? (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                        </tr>
                                                                    ) : (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                        </tr>
                                                                    )}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                            <div className="w-full table-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        {passengerData.map((passenger, index) => (
                                                                            <React.Fragment key={index}>
                                                                                <tr>
                                                                                    <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                        Passenger {index + 1}
                                                                                    </th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Travel Policy</td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        <button
                                                                                            className="btn button_color test2  btn-success"
                                                                                            onClick={() => {
                                                                                                TravelPolicy(passenger.id);
                                                                                                setModal3(true);
                                                                                            }}
                                                                                        >
                                                                                            Travel Policy
                                                                                        </button>
                                                                                    </td>
                                                                                </tr>
                                                                            </React.Fragment>
                                                                        ))}
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div>
                                                {Data.created_type == 'Spoc' ||
                                                    (Data.created_type == 'spoc' && (
                                                        <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className=" w-full table-auto table-striped">
                                                                            {Data && (
                                                                                <tbody>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                    </tr>
                                                                                </tbody>
                                                                            )}
                                                                        </table>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                {has_auth_level == '1' && (
                                                    <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className=" w-full table-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                {Data.approver1_name === Data.approver2_name ? (
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Approver </td>
                                                                                        <td className="mb-5 mr-5 table-cell">
                                                                                            {Data.approver1_name}( {Data.approver1_contact})
                                                                                        </td>
                                                                                    </tr>
                                                                                ) : (
                                                                                    <>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Approver 1 </td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {Data.approver1_name}( {Data.approver1_contact})
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Approver 2 </td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {Data.approver2_name}( {Data.approver2_contact})
                                                                                            </td>
                                                                                        </tr>
                                                                                    </>
                                                                                )}
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                    {Data.status == 'Pending for Approval' && (
                                        <div className="grid md:grid-cols-3 lg:grid-cols-3">
                                            <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.auth_accept_time === '0000-00-00 00:00:00' || Data.auth_accept_time === 'NA' || Data.auth_accept_time === null
                                                                                ? 'NA'
                                                                                : formatDate(Data.auth_accept_time)}
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                        <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.status)}`}>{Data.status}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Usage Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.usage_type}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">From</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.from_city}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">To</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.to_city}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title ">Flight Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.flight_type}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Trip Type</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.trip_type}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Seat Type </td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.seat_type}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Preferred Flight / Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.preferred_flight || 'NA'}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Departure Date </td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate2(Data.departure_date)}</td>
                                                                    </tr>

                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Raised By</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {(() => {
                                                                                const type = Data.created_type;

                                                                                if (!type || type === 'NA' || type === '') {
                                                                                    return 'NA';
                                                                                }

                                                                                const lowerType = type.toLowerCase();

                                                                                if (lowerType === 'taxivaxi') {
                                                                                    return 'Cotrav (offline)';
                                                                                } else if (lowerType === 'employee') {
                                                                                    return 'Employee (online)';
                                                                                } else if (lowerType === 'spoc') {
                                                                                    return 'Spoc (online)';
                                                                                } else {
                                                                                    return type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
                                                                                }
                                                                            })()}
                                                                        </td>
                                                                    </tr>
                                                                    {has_assessment_codes ? (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                    ? 'NA'
                                                                                    : Data.assessment_code}
                                                                            </td>
                                                                        </tr>
                                                                    ) : (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === ''
                                                                                    ? 'NA'
                                                                                    : Data.assessment_code}
                                                                            </td>
                                                                        </tr>
                                                                    )}
                                                                    {Admin_id == '13' ? (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Remark</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                        </tr>
                                                                    ) : (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                        </tr>
                                                                    )}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div>
                                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                            <div className="w-full table-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        {passengerData.map((passenger, index) => (
                                                                            <React.Fragment key={index}>
                                                                                <tr>
                                                                                    <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                        Passenger {index + 1}
                                                                                    </th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Employee Id</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Contact Number</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_contact || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Travel Policy</td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        <button
                                                                                            className="btn button_color test2  btn-success"
                                                                                            onClick={() => {
                                                                                                TravelPolicy(passenger.id);
                                                                                                setModal3(true);
                                                                                            }}
                                                                                        >
                                                                                            Travel Policy
                                                                                        </button>
                                                                                    </td>
                                                                                </tr>
                                                                            </React.Fragment>
                                                                        ))}
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div>
                                                {Data.created_type == 'Spoc' ||
                                                    (Data.created_type == 'spoc' && (
                                                        <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className=" w-full table-auto table-striped">
                                                                            {Data && (
                                                                                <tbody>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Name</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Email</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                    </tr>
                                                                                </tbody>
                                                                            )}
                                                                        </table>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                {has_auth_level == '1' && (
                                                    <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className=" w-full table-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                {Data.approver1_name === Data.approver2_name ? (
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Approver </td>
                                                                                        <td className="mb-5 mr-5 table-cell">
                                                                                            {Data.approver1_name}( {Data.approver1_contact})
                                                                                        </td>
                                                                                    </tr>
                                                                                ) : (
                                                                                    <>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Approver 1 </td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {Data.approver1_name}( {Data.approver1_contact})
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Approver 2 </td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {Data.approver2_name}( {Data.approver2_contact})
                                                                                            </td>
                                                                                        </tr>
                                                                                    </>
                                                                                )}
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default ActiveUnassignedFlightDetail;
