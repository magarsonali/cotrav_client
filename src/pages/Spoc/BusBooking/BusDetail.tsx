import { Dialog, Transition } from '@headlessui/react';
import React, { Fragment, useEffect, useState } from 'react';
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import IconX from '../../../components/Icon/IconX';
import { API_BASE_URL } from '../../API';
import useAuth from '../../UseAuth';
import Swal from 'sweetalert2';
import IconLoader from '../../../components/Icon/IconLoader';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowRight, faBusSimple, faCancel, faCheckCircle, faExclamationCircle, faLock } from '@fortawesome/free-solid-svg-icons';
import { FaStar } from 'react-icons/fa';
import { Rating } from '@mantine/core';
import { isEmptyArray } from 'formik';
interface Passenger {
    people_cid: string;
    people_name: string;
    people_email: string;
    people_contact: string;
    id_proof_type: string;
    id_proof_no: string;
    seat_no: string;
    bus_budget: string;
    bus_eligibilty: string;
    designation_name: string;
    id: string;
    // Add other properties if needed
}

interface InputState {
    Comment: string;
}
interface PackageData {
    last_reject_reason: string;
    user_contact: string;
    user_name: string;
    created_type: string;
    preferred_bus: string;
    spoc_cancel_date: string;
    taxivaxi_reject_time: string;
    auth_reject_time: string;
    last_reject_date: string;
    booking_email: string;
    cancellation_charge: string;
    taxi_model_name: string;
    feedback_detail: any;
    issue_types: string;
    taxivaxi_assign_time: string;
    rate_name: string; // Add other properties as needed
    kms: string; // Add other properties as needed
    hours: string;
    km_rate: string;
    created: string;
    bus_mgmt_fee: string;
    invoice_status_str: string;
    assign_time: string;
    booking_status: string;
    user_email: string;
    reference_no: string;
    booking_datetime: string;
    bus_type_priority_1: string;
    bus_type_priority_2: string;
    bus_type_priority_3: string;
    auth_accept_time: string;
    pickup_city: string;
    drop_city: string;
    assessment_code: string;
    reason_of_booking: string;
    invoice_created: string;
    bus_type_allocated: string;
    operator_name: string;
    ticket_number: string;
    pnr_number: string;
    operator_contact: string;
    boarding_point_taxivaxi: string;
    pickup_datetime_taxivaxi: string;
    approver1_name: string;
    approver2_name: string;
    approver2_contact: number;
    approver1_contact: number;
    is_assign: number;
    is_invoice: number;
    auth_reject_reason: string;
    rating: string;
    taxivaxi_accept_time: string;
    feedback_comment: string;
    spoc_cancel_reason: string;
    Feedback_Details: FeedbackDetails[];
    comment_client: string;
    taxivaxi_comment: string;
    time_range: string;
    date_of_journey: string;
    boarding_point: string;
    employee_cancel_date: string;
    employee_cancel_reason: string;
}
interface Company {
    invoice_status_str: string;
    total: string;
    bus_mgmt_fee: string;
    taxivaxi_tax_charge: string;
    sub_total: string;
    ticket: string;
    status: string;
}
type FeedbackType = {
    id: string;
    type: string;
};
type FeedbackDetails = {
    user_type: string;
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
    bus_budget: string;
    bus_eligibilty: string;
}
const ActveUnassignBustDetail: React.FC = () => {
    useAuth();
    const location = useLocation();
    const { index, id } = location.state || {};
    // console.log(index);
    const [rowData, setRowData] = useState(location.state?.rowData);
    var paramsId = useParams(); // Destructure 'id' from the params
    const [passengerData, setPassengerData] = useState<Passenger[]>([]);
    const [Data, setData] = useState<PackageData>();
    const [Company, setCompany] = useState<Company[]>([]);
    const [modal1, setModal1] = useState(false);

    const [invoice, setInvoice] = useState('');
    const navigate = useNavigate();
    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(true); // State to track loading
    const [loading2, setLoading2] = useState(false);
    const [loading3, setLoading3] = useState(false);
    const access_token = localStorage.getItem('spoc_access_token');
    const has_auth_level = localStorage.getItem('spoc_has_auth_level') || '';
    const [reference, setReference] = useState('');
    const [currentBookingIndex, setCurrentBookingIndex] = useState(index);
    const [fetchBookingId, setFetchBookingId] = useState<number | null>(null); // Change to single number
    const [bookingIds, setBookingIds] = useState<number[]>([]); // Explicitly specify type here
    const [Ticket, setTicket] = useState('');
    const [InputValues, setInputValues] = useState<InputState>({
        Comment: '',
    });

    const spoc_id = localStorage.getItem('spoc_id');
    const [policydata, setPolicyData] = useState<TravelPolicy[]>([]);
    const [modal4, setModal4] = useState(false);
    const [modal3, setModal3] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [booking_ids, setBooking_id] = useState('');
    const [feedbackTypes, setFeedbackTypes] = useState<FeedbackType[]>([]);
    const [feedbackDetails, setFeedbackDetails] = useState<FeedbackDetails[]>([]);
    const [selectedFeedback, setSelectedFeedback] = useState<string | null>(null);
    const [selectedFeedbackDetails, setSelectedFeedbackDetails] = useState<string | null>(null);
    const [isuueType, setIssueType] = useState<string>('--Select One--');
    const [rating, setRating] = useState(0); // Track selected rating
    const [UserRating, setUserRating] = useState('');
    const [Comment, setComment] = useState('');
    const [BookingStatus, setBookingStatus] = useState('');
    const [userFeedback, setuserfeedback] = useState<FeedbackDetails[]>([]);
    const user_type = localStorage.getItem('userRole');
    const [Apierror, setApierror] = useState('');
    const currentRole = localStorage.getItem('currentRole');
    const Admin_id = localStorage.getItem(`${currentRole}_admin_id`);
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body['main color']);
        // document.documentElement.style.setProperty('--variable--body--text2', themeColor.Body['textColor2']);
        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body['Hover-color']);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);

        document.documentElement.style.setProperty('--variable--body--title--text', themeColor.Body['textColor']);
        document.documentElement.style.setProperty('--variable--body--hover--text', themeColor.Body['textColor2']);
    }
    const handleInputChange = (field: string, value: any) => {
        setInputValues((prevValues) => ({ ...prevValues, [field]: value }));
    };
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
            if (!access_token || !spoc_id) {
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
            const user_type = 'spoc';

            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
            formData.append('booking_id', booking_id);
            formData.append('user_type', user_type);
            formData.append('user_id', spoc_id);
            formData.append('issue_detail', selectedFeedbackDetails?.toString() ?? 'null');
            formData.append('issue_type', selectedFeedback?.toString() ?? '');

            formData.append('rating', rating.toString());
            formData.append('comment', Comment.toString());

            // console.log(formData.toString());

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

            const response = await fetch(`${API_BASE_URL}/bus/addBusFeedbackBooking`, {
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
                        console.log(responseData);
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
    const has_assessment_codes = localStorage.getItem('spoc_has_assessment_codes') == '1';

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                if (access_token && user_type) {
                    const booking_id: any = paramsId.id;

                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('user_type', user_type);
                    formData.append('booking_id', booking_id);

                    const response = await fetch(`${API_BASE_URL}/bus/viewBusBookingTaxivaxi`, {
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
                    // console.log(responseData);
                    const data = responseData.response.BookingDetail;
                    const ref = data.reference_no;
                    setBooking_id(data.id || []);
                    setReference(data.reference_no);
                    setBookingStatus(data.booking_status);
                    const data2 = data.Feedback_type; // Feedback types array
                    setFeedbackTypes(data2);
                    setReference(ref);
                    const bookings = responseData.response.BookingDetail.People;
                    const Company = data.InvoiceDetail || [];
                    // const invoice_id = Company[0].id;
                    const Billslip = Company.ticket;
                    setTicket(Billslip);
                    const status = data.invoice_status;
                    if (Company.length > 0 && Company[0].id) {
                        const invoice_id = data.invoice_id;
                        const status = data.invoice_status;
                        // console.log(invoice_id);
                        setInvoice(invoice_id);
                        setStatus(status);
                    }

                    setCompany(Company);
                    setData(data);
                    setPassengerData(bookings);
                    const userfeedback = data.Feedback_details;
                    setuserfeedback(userfeedback);
                    const Userrating = userfeedback.find((feedback: any) => feedback.user_id == spoc_id)?.rating;

                    setUserRating(Userrating);
                    setLoading(false); // Set loading state to false when data fetching is complete
                }
            } catch (error) {
                // console.error('Error fetching data:', error);
                setLoading(false); // Set loading state to false when data fetching is complete
            }
        };

        if (paramsId.id) {
            fetchData();
        }
    }, [paramsId.id]);

    const [isFileAvailable, setIsFileAvailable] = useState(true);
    useEffect(() => {
        // Check if the file is available
        const checkFile = async () => {
            try {
                const response = await fetch(Ticket, { method: 'HEAD' });
                if (!response.ok) {
                    setIsFileAvailable(false);
                }
            } catch (error) {
                setIsFileAvailable(false);
            }
        };

        checkFile();
    }, [Ticket]);
    const formatDateTime = (dateTimeStr: string) => {
        // Split the dateTimeStr into two parts using "::"
        const parts = dateTimeStr.split('::');

        if (parts.length < 2) {
            return ''; // If the string format is incorrect, return an empty string
        }

        // Helper function to format date in 'DD MMM YYYY'
        const formatDate = (dateStr: string) => {
            const [year, month, day] = dateStr.split('-');
            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            return `${parseInt(day)} ${months[parseInt(month) - 1]} ${year}`; // Return formatted date as 'DD MMM YYYY'
        };

        // Helper function to format time
        const formatTime = (timeStr: string) => {
            const [hour, minute] = timeStr.split(':');
            let formattedHour = parseInt(hour);
            let period = 'am';

            // Convert to 12-hour format
            if (formattedHour >= 12) {
                period = 'pm';
                if (formattedHour > 12) {
                    formattedHour -= 12;
                }
            } else if (formattedHour === 0) {
                formattedHour = 12;
            }

            return `${formattedHour}:${minute} ${period}`;
        };

        // Function to format each date-time part
        const formatDateTimePart = (part: string) => {
            const [datePart, timePart] = part.trim().split(' ');
            const formattedDate = formatDate(datePart); // Format date
            const formattedTime = formatTime(timePart); // Format time with AM/PM
            return `${formattedDate} | ${formattedTime}`; // Combine formatted date and time
        };

        // Format both date-time parts
        const formattedStart = formatDateTimePart(parts[0]);
        const formattedEnd = formatDateTimePart(parts[1]);

        return (
            <span>
                {formattedEnd} <br />
                To
                <br /> {formattedStart}
            </span>
        ); // Join the two formatted parts with "To", and place the earlier date first
    };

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
    useEffect(() => {
        // Fetch data from API
        pendingData();
    }, []);

    const pendingData = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/bus/getAllSpocBusBookings`, {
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
                const data = responseData.response;
                const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'unbilled');
                // console.log(pendingBookings);
                // setBookingIds(pendingBookings);
                if (Array.isArray(pendingBookings)) {
                    const bookingIds = pendingBookings.map((booking: any) => booking.id);
                    setBookingIds(bookingIds); // Update state here
                    // console.log(bookingIds); // Logs the array of booking IDs
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    // console.log(bookingIds);
    const data2 = bookingIds.length;
    // console.log(data2);
    const handleNextBooking = () => {
        if (currentBookingIndex < data2 - 1) {
            const nextIndex = currentBookingIndex + 1;
            setCurrentBookingIndex(nextIndex);
            //   console.log(currentBookingIndex);
            setFetchBookingId(bookingIds[nextIndex]);
            //   console.log(fetchBookingId);
            navigate(`/Spoc/Bus/view/${bookingIds[nextIndex]}`, { state: { rowData } });
        }
    };
    // console.log('bookingid',fetchBookingId);

    const handlePreviousBooking = () => {
        if (currentBookingIndex > 0) {
            const prevIndex = currentBookingIndex - 1;
            setCurrentBookingIndex(prevIndex);
            //   console.log(currentBookingIndex);
            setFetchBookingId(bookingIds[prevIndex]);
            //   console.log(fetchBookingId);
            navigate(`/Spoc/Bus/view/${bookingIds[prevIndex]}`, { state: { rowData } });
        }
    };
    const renderNavigationButtons = () => {
        const data = bookingIds.length - 1;
        // console.log(data);
        const isLastBooking = currentBookingIndex === data;
        // console.log(isLastBooking);
        const isFirstBooking = currentBookingIndex === 0;
        // console.log(isFirstBooking);

        return (
            <div className="flex justify-center gap-2">
                {!isFirstBooking && (
                    <div style={{ alignContent: 'center' }} onClick={handlePreviousBooking}>
                        <FontAwesomeIcon icon={faArrowLeft} />
                    </div>
                )}

                <button type="submit" className="btn btn-outline-success" onClick={() => Approve({ reference_no: reference })}>
                    Approve
                </button>
                <button type="submit" className="btn btn-outline-danger" onClick={() => setModal1(true)}>
                    Reject
                </button>

                {!isLastBooking && (
                    <div style={{ alignContent: 'center' }} onClick={handleNextBooking}>
                        <FontAwesomeIcon icon={faArrowRight} />
                    </div>
                )}
            </div>
        );
    };

    const Approve = async ({ reference_no }: { reference_no: string }) => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('invoice_id', invoice);
                // console.log('Form Data:', formData.toString());
                const confirmation = await Swal.fire({
                    title: 'Approve Booking',
                    html: `<span style="color: green;">Are you sure you want to approve this bus invoice?</span><br/><span style="color:blue;">Booking ID: ${reference_no}</span>`,
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    setLoading2(true);
                    const response = await fetch(`${API_BASE_URL}/bus/spocClearBusInvoice`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }

                    const data = await response.json();
                    setLoading2(false);
                    if (response.ok && data.success === '1') {
                        Swal.fire({
                            title: 'Booking Approved',
                            html: `<span style="color: green;">The booking has been successfully approved</span><br/><span style="color:blue;">Booking ID: ${reference_no}</span>`,

                            icon: 'success',
                            customClass: 'sweet-alerts',
                        });
                        window.location.reload();
                        // navigate('/Spoc/Bus');
                    } else {
                        const message2 = data.error;
                        alert(message2);
                        //  navigate('/Spoc/Hotel', { state: { message2 } });
                    }
                }
            }
        } catch (error) {
            setLoading2(false);
            // console.error('Error fetching additional data:', error);
        }
    };
    const Reject = async ({ reference_no }: { reference_no: string }) => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                const rejected_by = 'spoc';
                formData.append('access_token', access_token);
                formData.append('invoice_id', invoice);
                formData.append('rejected_by', rejected_by);
                formData.append('comment', InputValues.Comment);

                // console.log('Form Data:', formData.toString());
                const confirmation = await Swal.fire({
                    title: 'Reject Booking',
                    html: `<span style="color: red;">Are you sure you want to reject this bus invoice?</span><br/><strong>Booking ID: ${reference_no}</strong>`,
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    setLoading3(true);
                    const response = await fetch(`${API_BASE_URL}/bus/spocCommentBusInvoice`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }

                    const data = await response.json();
                    setLoading3(false);
                    if (response.ok && data.success === '1') {
                        Swal.fire({
                            title: 'Booking Rejected',
                            html: `<span style="color: red;">The booking has been successfully rejected</span><br/><strong>Booking ID: ${reference_no}</strong>`,
                            iconHtml: '<i class="fa fa-check" style="font-size: 2rem; color: red;"></i>', // Custom check icon in red
                            customClass: {
                                popup: 'sweet-alerts',
                                icon: 'no-circle', // Custom class for further styling
                            },
                            didOpen: () => {
                                // This will target the icon container (not the icon itself) if necessary
                                const iconElement = document.querySelector('.swal2-icon.no-circle') as HTMLElement;
                                if (iconElement) {
                                    iconElement.style.borderColor = 'red'; // Set the border color of the icon
                                }
                            },
                        }).then((result) => {
                            if (result.isConfirmed) {
                                window.location.reload(); // Reload the page after the user clicks "OK"
                            }
                        });
                        // window.location.reload();

                        // navigate('/Spoc/Bus');
                    } else {
                        const message2 = data.error;
                        alert(message2);
                        //  navigate('/Spoc/Hotel', { state: { message2 } });
                    }
                }
            }
        } catch (error) {
            setLoading3(false);
            // console.error('Error fetching additional data:', error);
        }
    };
    const getStatusClass = (status: any) => {
        switch (status) {
            case 'Approved':
            case 'Assigned':
            case 'Invoice Created':
                return 'text-green-500'; // green color class
            case 'Active':
            case 'Accepted By Vendor':
                return 'text-blue-500'; // blue color class
            case 'Pending Approval':
            case 'Approved':
            case 'Pending for Approval':
                return 'text-orange-500'; // orange color class
            case 'Rejected By Approver':
            case 'Rejected By Vendor':
            case 'Cancelled':
            case 'Cancelled By SPOC':
            case 'Invoice Cancelled':
            case 'Rejected | Approver':
            case 'Cancelled By Employee':
                return 'text-red-500'; // red color class
            default:
                return 'text-black'; // default color
        }
    };
    const handleClear = async () => {
        setModal1(false);
        setModal2(false);
        setModal3(false);
        setModal4(false);
        setInputValues({
            Comment: '',
        });
    };
    const JourneyDate = (dateString: string) => {
        const date = new Date(dateString);
        const options: Intl.DateTimeFormatOptions = {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
        };
        const formattedDate = date.toLocaleDateString('en-GB', options).replace(',', '');
        return formattedDate;
    };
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
        // Approved Date with Icon and Vendor
        if (
            (BookingStatus === 'Approved' ||
                BookingStatus === 'Assigned' ||
                BookingStatus === 'Rejected By Vendor' ||
                BookingStatus === 'Accepted By Vendor' ||
                BookingStatus === 'Invoice Cancelled') &&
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
        if (BookingStatus === 'Rejected By Vendor') {
            steps.push(
                <div className="timeline-step" key="rejected">
                    {/* <FaStopCircle fill='#785eff' /> */}
                    <div className="timeline-arrow" style={{ backgroundColor: 'red' }}></div>
                    <div className="timeline">
                        <FontAwesomeIcon icon={faCancel} fill="red" style={{ height: '25px', color: 'red' }} />
                        <div className="timeline-circle timeline mt-2 ml-2" style={{ color: 'Red' }}>
                            Rejected By Vendor
                        </div>
                        <div className="timeline-text">
                            {Data?.taxivaxi_reject_time === '0000-00-00 00:00:00' || Data?.taxivaxi_reject_time === 'NA' || Data?.taxivaxi_reject_time === null
                                ? 'NA'
                                : formatDate(Data?.taxivaxi_reject_time || '')}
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
        // Accepted by Cotrav Date with Icon and Arrow
        if (BookingStatus === 'Accepted By Vendor' || BookingStatus === 'Assigned' || BookingStatus === 'Invoice Cancelled') {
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
                                : formatDate(Data?.taxivaxi_accept_time || '')}
                        </div>
                    </div>
                </div>
            );
        }
        if (BookingStatus === 'Assigned' || BookingStatus === 'Invoice Cancelled') {
            steps.push(
                <div className="timeline-step" key="Assigned">
                    <div className="timeline-arrow" style={{ backgroundColor: 'green' }}></div>
                    {/* <FaTaxi fill='#785eff' /> */}
                    <div className="timeline">
                        <FontAwesomeIcon icon={faCheckCircle} fill="Green" style={{ height: '30px', color: 'green' }} />
                        <div className="timeline-circle timeline mt-2 ml-2" style={{ color: 'green' }}>
                            Assigned By Vendor
                        </div>
                        <div className="timeline-text">
                            {Data?.taxivaxi_assign_time === '0000-00-00 00:00:00' || Data?.taxivaxi_assign_time === 'NA' || Data?.taxivaxi_assign_time === null
                                ? 'NA'
                                : formatDate(Data?.taxivaxi_assign_time || '')}
                        </div>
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
        if (BookingStatus === 'Invoice Cancelled') {
            steps.push(
                <div className="timeline-step" key="cancelled-by-spoc">
                    <div className="timeline-arrow" style={{ backgroundColor: 'red' }}></div>
                    {/* <FaStopCircle fill='#785eff' /> */}
                    <div className="timeline">
                        <FontAwesomeIcon icon={faCancel} fill="red" style={{ height: '25px', color: 'red' }} />
                        <div className="timeline-circle timeline mt-2 ml-2" style={{ color: 'Red' }}>
                            Invoice Cancelled
                        </div>
                        <div className="timeline-text">
                            {Data?.last_reject_date === '0000-00-00 00:00:00' || Data?.last_reject_date === 'NA' || Data?.last_reject_date === null ? 'NA' : formatDate(Data?.last_reject_date || '')}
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
                            {Data?.auth_reject_time === '0000-00-00 00:00:00' || Data?.auth_reject_time === 'NA' || Data?.auth_accept_time === null ? 'NA' : formatDate(Data?.auth_reject_time || '')}
                        </div>
                    </div>
                </div>
            );
        }

        return steps;
    };
    const Apierrorpage = () => {
        navigate(`/Spoc/Bus`);
    };
    const [copied, setcopied] = useState(false);
    const copyToClipboard = () => {
        const employeeNames = passengerData.map((passengerData) => `${passengerData.people_name}(${passengerData.people_cid})`).join(', ');

        let details = `Booking ID :${Data?.reference_no}
            Booking Status : ${Data?.booking_status}
            Pickup City: ${Data?.pickup_city}
            Drop City:${Data?.drop_city}
            Boarding Point: ${Data?.boarding_point}
            Pickup Date | Time: ${formatDate(Data?.date_of_journey || '')}
            Employee Details:  ${employeeNames}`;
        if (Data?.booking_status === 'Assigned') {
            details += `
            Bus Type: ${Data?.bus_type_allocated}
            Ticket Number : ${Data?.ticket_number}
            PNR Number: ${Data?.pnr_number}
            Operator Number:${Data?.operator_contact}
    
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

            const response = await fetch(`${API_BASE_URL}/bus/getBusTravelPolicyByPeople`, {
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
        <div className="panel">
            {(loading2 || loading3) && (
                <div className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-white bg-opacity-70">
                    <div className="theme loader mb-4">
                        <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                    </div>
                    <p className="text-md theme-text font-semibold">{loading2 ? 'Approving your booking, please wait...' : 'Rejecting your booking, please wait...'}</p>
                </div>
            )}
            {Data && (
                <>
                    <div className="mb-5">
                        <Transition appear show={modal3} as={Fragment}>
                            <Dialog as="div" open={modal3} onClose={() => setModal3(false)}>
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
                                                    <div className="text-sm font-bold">Feedback </div>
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
                                                                    {userFeedback.every((feedback) => feedback.user_id !== spoc_id) || userFeedback.length === 0 ? (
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
                                                                            .filter((feedback: any) => feedback.user_id === spoc_id)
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
                                                                        {userFeedback.every((feedback) => feedback.user_id !== spoc_id) || userFeedback.length === 0 ? (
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
                                                                                .filter((feedback: any) => feedback.user_id === spoc_id)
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
                                                                        {userFeedback.every((feedback) => feedback.user_id !== spoc_id) || userFeedback.length === 0 ? (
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
                                                                                .filter((feedback: any) => feedback.user_id === spoc_id)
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
                                                                    {userFeedback.every((feedback) => feedback.user_id !== spoc_id) || userFeedback.length === 0 ? (
                                                                        <textarea id="comment" placeholder="Enter your remark" className="textarea" onChange={(e) => handlecomment(e.target.value)} />
                                                                    ) : (
                                                                        userFeedback
                                                                            .filter((feedback: any) => feedback.user_id === spoc_id)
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

                                                    {userFeedback.every((feedback) => feedback.user_id !== spoc_id) && (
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
                        <Transition appear show={modal2} as={Fragment}>
                            <Dialog as="div" open={modal2} onClose={() => setModal2(true)}>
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
                                                    <div className="text-sm font-bold">Employee Feedback </div>
                                                    <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => handleClear()}>
                                                        <IconX />
                                                    </button>
                                                </div>
                                                <div className="p-5 space-y-5">
                                                    <div className="overflow-x-auto">
                                                        <table className="table-auto w-full border-collapse border border-gray-300">
                                                            {/* Table Header */}
                                                            <thead>
                                                                <tr className="theme_color text-white">
                                                                    <th className="border border-gray-300 text-xs px-4 py-2">User Type</th>
                                                                    <th className="border border-gray-300 text-xs px-4 py-2">User Name</th>
                                                                    <th className="border border-gray-300 text-xs px-4 py-2">User ID</th>
                                                                    <th className="border border-gray-300 text-xs px-4 py-2">Rating</th>
                                                                    <th className="border border-gray-300 text-xs px-4 py-2">Issue Type</th>
                                                                    <th className="border border-gray-300 text-xs px-4 py-2">Reason</th>
                                                                    <th className="border border-gray-300 text-xs px-4 py-2">Remark</th>
                                                                </tr>
                                                            </thead>
                                                            {/* Table Body */}
                                                            <tbody>
                                                                {userFeedback
                                                                    .filter((feedback: any) => feedback.user_type === 'employee')
                                                                    .map((feedback: any) => (
                                                                        <tr key={index} className="hover:bg-gray-50">
                                                                            <td className="border border-gray-300 text-xs px-4 py-2">{feedback.user_type}</td>
                                                                            <td className="border border-gray-300 text-xs px-4 py-2">{feedback.user_name}</td>
                                                                            <td className="border border-gray-300 text-xs px-4 py-2">{feedback.user_id}</td>
                                                                            <td className="border border-gray-300 text-xs px-4 py-2">
                                                                                <div className="flex gap-1 justify-center">
                                                                                    {[1, 2, 3, 4, 5].map((starValue) => (
                                                                                        <FaStar key={starValue} size={16} color={starValue <= Number(feedback.rating) ? '#FFD700' : '#C0C0C0'} />
                                                                                    ))}
                                                                                </div>
                                                                            </td>
                                                                            <td className="border border-gray-300 text-xs px-4 py-2">{feedback.rating !== '5' ? feedback.issue_types : 'N/A'}</td>
                                                                            <td className="border border-gray-300 text-xs px-4 py-2">{feedback.rating !== '5' ? feedback.feedback_detail : 'N/A'}</td>
                                                                            <td className="border border-gray-300 text-xs px-4 py-2">{feedback.comment}</td>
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
                                                    <div className="text-sm font-bold">Bus Travel Policy</div>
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
                                                                            <td className="border border-gray-300 text-xs px-4 py-2">{Policy.bus_eligibilty || 'NA'}</td>
                                                                            <td className="border border-gray-300 text-xs px-4 py-2">{Policy.bus_budget || 'NA'}</td>
                                                                        </tr>
                                                                    ))}
                                                                </tbody>
                                                            ) : (
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={3} className="border border-gray-300 text-xs px-4 py-2">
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
                </>
            )}
            {Company.length > 0 && Company[0].status === '1' && renderNavigationButtons()}
            <div className="mb-1">
                <Transition appear show={modal1} as={Fragment}>
                    <Dialog as="div" open={modal1} onClose={() => setModal1(true)}>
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
                            <div className="testste flex min-h-screen items-start justify-center px-4" style={{ width: '30%', margin: 'auto' }}>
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
                                            <div className="text-sm font-bold">Reason</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={handleClear}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-5">
                                            <div className="flex flex-row items-center w-full gap-4">
                                                <label htmlFor="horizontalAssessmentCode" className="mb-0 sm:w-1/2 sm:ltr:mr-2 rtl:ml-2">
                                                    Rejection Reason*
                                                </label>
                                                <input
                                                    id="horizontalAssessmentCode"
                                                    type="type"
                                                    placeholder="Enter the rejection reason"
                                                    value={InputValues.Comment}
                                                    onChange={(e) => handleInputChange('Comment', e.target.value)}
                                                    className="form-input"
                                                    required
                                                />
                                            </div>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-danger test2" onClick={handleClear}>
                                                    Close
                                                </button>
                                                <button type="submit" className="btn btn-primary test2 ltr:ml-4 rtl:mr-4" onClick={() => Reject({ reference_no: reference })}>
                                                    Submit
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
                <div>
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
                                <div className="content-center">
                                    {Data.pickup_datetime_taxivaxi && Data.booking_status == 'Assigned' && new Date() > new Date(Data.pickup_datetime_taxivaxi.toString()) && (
                                        <>
                                            <div className="flex md:items-center md:flex-row flex-col">
                                                <div className="ltr:ml-auto rtl:mr-auto flex ">
                                                    {userFeedback.every((feedback) => feedback.user_id !== spoc_id) || userFeedback.length === 0 ? (
                                                        <button className="btn button_color btn-success test2 buttonmargin" onClick={() => setModal3(true)}>
                                                            Share Your Feedback
                                                        </button>
                                                    ) : (
                                                        <div className="flex buttonmargin  " onClick={() => setModal3(true)}>
                                                            <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/2 sm:ltr:mr-2 rtl:ml-2 mt-1  text-xs">
                                                                Your Rating
                                                            </label>
                                                            <Rating
                                                                value={Number(userFeedback.filter((feedback: any) => feedback.user_id === spoc_id).map((feedback: any) => feedback.rating)[0])}
                                                                fractions={2}
                                                                readOnly
                                                                size="xs"
                                                                style={{ alignItems: 'center' }}
                                                            />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="rtl:mr-auto flex gap-2 ml-1 ">
                                                    {userFeedback.some((feedback) => feedback.user_type === 'employee') && (
                                                        <div className="flex buttonmargin " onClick={() => setModal2(true)}>
                                                            <label htmlFor="horizontalPassword" className="  mb-0 sm:w-1/2 sm:ltr:mr-1 rtl:ml-1 mt-1  text-xs" style={{ marginRight: '1.25rem' }}>
                                                                Passenger Rating
                                                            </label>
                                                            <Rating
                                                                value={Number(
                                                                    userFeedback.filter((feedback: any) => feedback.user_type === 'employee').map((feedback: any) => feedback.average_rating)[0]
                                                                )}
                                                                readOnly
                                                                fractions={2}
                                                                size="xs"
                                                                style={{ alignItems: 'center' }}
                                                            />
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                            <div className="">
                                {Data.is_invoice == 1 && Data.booking_status == 'Assigned' && (
                                    <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12  ">
                                        <div className=" sm:col-span-1  md:col-span-4 lg:col-span-4 grid-rows-7  ">
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking ID</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                    </tr>
                                                                    {/* <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.booking_type}</td>
                                                                            </tr> */}
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Approval Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.auth_accept_time === '0000-00-00 00:00:00' ||
                                                                                Data.auth_accept_time === 'NA' ||
                                                                                Data.auth_accept_time === null ||
                                                                                Data.auth_accept_time === '1970-01-01 05:30:00'
                                                                                ? 'NA'
                                                                                : formatDate(Data.auth_accept_time)}
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                        <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Ticket</td>
                                                                        {Company.map((CompanyData, index) => (
                                                                            <td className="mb-5 mr-5 table-cell title">
                                                                                {CompanyData.ticket ? (
                                                                                    <a href={CompanyData.ticket} target="blank" style={{ color: 'blue' }}>
                                                                                        {' '}
                                                                                        Click To Open
                                                                                    </a>
                                                                                ) : (
                                                                                    <span style={{ color: 'red' }}>Ticket Not Available</span>
                                                                                )}
                                                                            </td>
                                                                        ))}
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Booking Email</td>
                                                                        <td className="mb-5 mr-5 table-cell title">
                                                                            {Data.booking_email ? (
                                                                                <a
                                                                                    href={Data.booking_email}
                                                                                    target="_blank"
                                                                                    rel="noopener noreferrer"
                                                                                    style={{ textDecoration: 'underline', color: 'blue' }}
                                                                                >
                                                                                    Click To Open
                                                                                </a>
                                                                            ) : (
                                                                                <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                            )}
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Bus Priority Requseted</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {Data.bus_type_priority_1}
                                                                            <br /> {Data.bus_type_priority_2}
                                                                            <br /> {Data.bus_type_priority_3}
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Pickup City</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.pickup_city}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Drop City</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.drop_city}</td>
                                                                    </tr>
                                                                    {passengerData.map((passenger, index) => (
                                                                        <React.Fragment key={index}>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Passenger Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                            </tr>
                                                                        </React.Fragment>
                                                                    ))}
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
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Reason For Booking</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            {Data.is_assign == 1 && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">ASSIGNED BUS DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        {/* {passengerData.map((passenger, index) => (
                                                                                    <React.Fragment key={index}>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Passenger Name</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                                        </tr>
                                                                                    </React.Fragment>
                                                                                ))} */}
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Assign Date | Time</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.assign_time}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Bus Type</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.bus_type_allocated}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Operator Name</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.operator_name}</td>
                                                                        </tr>
                                                                        {/* <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Seat Number</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.seat_number}</td>
                                                                                </tr> */}
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Ticket Number</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.ticket_number}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">P Number</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.pnr_number}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Operator Contact</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.operator_contact}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Boarding Point </td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.boarding_point_taxivaxi}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Boarding Date |Time </td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.pickup_datetime_taxivaxi)}</td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                            {/* <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    {Company.map((CompanyData, index) => (
                                                                        <React.Fragment key={index}>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Invoice Date</td>
                                                                                <td className="mb-5 mr-5 table-cell">{formatDate(Data.created)}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Ticket Price</td>
                                                                                <td className="mb-5 mr-5 table-cell">{CompanyData.total}</td>
                                                                            </tr>

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Cancellation Charges</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.cancellation_charge}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Management Fee</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.bus_mgmt_fee}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">GST</td>
                                                                                <td className="mb-5 mr-5 table-cell">{CompanyData.taxivaxi_tax_charge}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Sub Total</td>
                                                                                <td className="mb-5 mr-5 table-cell">{CompanyData.sub_total}</td>
                                                                            </tr>

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Ticket</td>
                                                                                <td className="mb-5 mr-5 table-cell title">
                                                                                    {CompanyData.ticket ? (
                                                                                        <a href={CompanyData.ticket} target="blank" style={{ color: 'blue' }}>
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
                                                                                <td className="mb-5 mr-5 table-cell">{CompanyData.invoice_status_str}</td>
                                                                            </tr>
                                                                        </React.Fragment>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div> */}

                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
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
                                                                                <td className="mb-5 mr-5 table-cell title">Seat Number</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.seat_no}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.designation_name || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Travel Policy</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    <button
                                                                                        className="btn button_color test2  btn-success"
                                                                                        onClick={() => {
                                                                                            TravelPolicy(passenger.id);
                                                                                            setModal4(true);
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
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="w-full table-auto table-striped">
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

                                            {/* <div className="grid grid-rows-7"> */}

                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light"> COMMENTS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Client Comment</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.comment_client || 'NA'}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Vendor Reply</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_comment || 'NA'}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className=" md:col-span-8 py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                            {Company.map((CompanyData, index) => (
                                                <div className="  Height-adjustments w-full h-full  bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    {CompanyData.ticket ? (
                                                        <>
                                                            {' '}
                                                            {isFileAvailable ? (
                                                                <>
                                                                    <React.Fragment key={index}>
                                                                        <iframe className="w-full h-full" src={CompanyData.ticket}></iframe>
                                                                    </React.Fragment>
                                                                </>
                                                            ) : (
                                                                <img src="/assets/images/ticketnotfound.png" alt="File not available" className="w-full h-full" />
                                                            )}
                                                        </>
                                                    ) : (
                                                        <img src="/assets/images/ticketnotfound.png" alt="File not available" className="w-full h-full" />
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {Data.booking_status == 'Assigned' && Data.is_invoice == 0 && (
                                    <div>
                                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                            <div>
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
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
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Date | Time </td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.auth_accept_time === '0000-00-00 00:00:00' ||
                                                                                    Data.auth_accept_time === 'NA' ||
                                                                                    Data.auth_accept_time === null ||
                                                                                    Data.auth_accept_time === '1970-01-01 05:30:00'
                                                                                    ? 'NA'
                                                                                    : formatDate(Data.auth_accept_time)}
                                                                            </td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                            <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Booking Email</td>
                                                                            <td className="mb-5 mr-5 table-cell title">
                                                                                {Data.booking_email ? (
                                                                                    <a
                                                                                        href={Data.booking_email}
                                                                                        target="_blank"
                                                                                        rel="noopener noreferrer"
                                                                                        style={{ textDecoration: 'underline', color: 'blue' }}
                                                                                    >
                                                                                        Click To Open
                                                                                    </a>
                                                                                ) : (
                                                                                    <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                                )}
                                                                            </td>
                                                                        </tr>
                                                                        {/* <tr>
                                        <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                        <td className="mb-5 mr-5 table-cell" style={{color:'red'}}>Email Not Attached</td>
                                    </tr> */}
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Bus Priority Requested</td>
                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                {Data.bus_type_priority_1}
                                                                                <br />
                                                                                {Data.bus_type_priority_2}
                                                                                <br />
                                                                                {Data.bus_type_priority_3}
                                                                            </td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Pickup City</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.pickup_city}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Drop City</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.drop_city}</td>
                                                                        </tr>
                                                                        {passengerData.map((passenger, index) => (
                                                                            <React.Fragment key={index}>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Passenger Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                                </tr>
                                                                            </React.Fragment>
                                                                        ))}
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Requested Time Range</td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                                        </tr>

                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.date_of_journey)}</td>
                                                                        </tr>

                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Preferred Bus</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.preferred_bus || 'NA'}</td>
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
                                            </div>
                                            <div>
                                                <div className=" py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">ASSIGNED BUS DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        {/* {passengerData.map((passenger, index) => (
                                           <React.Fragment key={index}>
                                               
                                               <tr>
                                                   <td className="mb-5 mr-5 table-cell">Passenger Name</td>
                                                   <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                               </tr>
                                           </React.Fragment>
                                       ))} */}
                                                                        {Data && (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Assign Date | Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.assign_time}</td>
                                                                            </tr>
                                                                        )}
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Bus Type</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.bus_type_allocated}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Operator Name</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.operator_name}</td>
                                                                        </tr>
                                                                        {/* <tr>
                                           <td className="mb-5 mr-5 table-cell">Seat Number</td>
                                           <td className="mb-5 mr-5 table-cell">{Data.seat_no}</td>
                                       </tr> */}
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Ticket Number</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.ticket_number}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell">PRN Number</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.pnr_number}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Operator Contact</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.operator_contact}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Boarding Point </td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.boarding_point_taxivaxi}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell  title">Boarding Date |Time </td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.pickup_datetime_taxivaxi)}</td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                {Data.created_type == 'Spoc' ||
                                                    (Data.created_type == 'spoc' && (
                                                        <div className="py-4 px-6  md:py-4 md:px-5 lg:py-4 lg:px-5 ">
                                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className="overflow-x-auto table-striped">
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
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="w-full table-auto table-striped">
                                                                        <tbody>
                                                                            {Data.approver1_name === Data.approver2_name ? (
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Approver </td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        {Data.approver1_name || 'NA'}( {Data.approver1_contact || 'NA'})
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
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}

                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMMENTS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Client Comment</td>
                                                                            <td className="mb-5 mr-5  table-cell">{Data.comment_client || 'NA'}</td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Vendor Reply</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.taxi_model_name || 'NA'}</td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div>
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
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
                                                                                    <td className="mb-5 mr-5 table-cell">{passenger.designation_name || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Travel Policy</td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        <button
                                                                                            className="btn button_color test2  btn-success"
                                                                                            onClick={() => {
                                                                                                TravelPolicy(passenger.id);
                                                                                                setModal4(true);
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
                                    </div>
                                )}
                                {Data.booking_status == 'Pending for Approval' && Data.is_invoice == 0 && (
                                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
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
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' ||
                                                                            Data.auth_accept_time === 'NA' ||
                                                                            Data.auth_accept_time === null ||
                                                                            Data.auth_accept_time === '1970-01-01 05:30:00'
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Email</td>
                                                                    <td className="mb-5 mr-5 table-cell title">
                                                                        {Data.booking_email ? (
                                                                            <a
                                                                                href={Data.booking_email}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                style={{ textDecoration: 'underline', color: 'blue' }}
                                                                            >
                                                                                Click To Open
                                                                            </a>
                                                                        ) : (
                                                                            <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                        )}
                                                                    </td>
                                                                </tr>
                                                                {/* <tr>
                                             <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                             <td className="mb-5 mr-5 table-cell" style={{color:'red'}}>Email Not Attached</td>
                                         </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Bus Priority Requested</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.bus_type_priority_1}
                                                                        <br />
                                                                        {Data.bus_type_priority_2}
                                                                        <br />
                                                                        {Data.bus_type_priority_3}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Bus</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_bus || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Boarding Point</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.boarding_point || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Requested Time Range</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.date_of_journey)}</td>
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
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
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
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.designation_name || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Travel Policy</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    <button
                                                                                        className="btn button_color test2  btn-success"
                                                                                        onClick={() => {
                                                                                            TravelPolicy(passenger.id);
                                                                                            setModal4(true);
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
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="overflow-x-auto table-striped">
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
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        {Data.approver1_name === Data.approver2_name ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Approver</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {Data.approver1_name || 'NA'}( {Data.approver1_contact || 'NA'})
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
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                                {Data.booking_status == 'Approved' && (
                                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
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
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' ||
                                                                            Data.auth_accept_time === 'NA' ||
                                                                            Data.auth_accept_time === null ||
                                                                            Data.auth_accept_time === '1970-01-01 05:30:00'
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Email</td>
                                                                    <td className="mb-5 mr-5 table-cell title">
                                                                        {Data.booking_email ? (
                                                                            <a
                                                                                href={Data.booking_email}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                style={{ textDecoration: 'underline', color: 'blue' }}
                                                                            >
                                                                                Click To Open
                                                                            </a>
                                                                        ) : (
                                                                            <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                        )}
                                                                    </td>
                                                                </tr>
                                                                {/* <tr>
                                            <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                            <td className="mb-5 mr-5 table-cell" style={{color:'red'}}>Email Not Attached</td>
                                        </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Bus Priority Requested</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.bus_type_priority_1}
                                                                        <br />
                                                                        {Data.bus_type_priority_2}
                                                                        <br />
                                                                        {Data.bus_type_priority_3}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Bus</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_bus || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Boarding Point</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.boarding_point || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Requested Time Range</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.date_of_journey)}</td>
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
                                            {Data.created_type == 'Spoc' ||
                                                (Data.created_type == 'spoc' && (
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="overflow-x-auto table-striped">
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
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        {Data.approver1_name === Data.approver2_name ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Approver </td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {Data.approver1_name || 'NA'}( {Data.approver1_contact || 'NA'})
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
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMMENTS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Client Comment</td>
                                                                        <td className="mb-5 mr-5  table-cell">{Data.comment_client || 'NA'}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Vendor Reply</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxi_model_name || 'NA'}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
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
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.designation_name || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Travel Policy</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    <button
                                                                                        className="btn button_color test2  btn-success"
                                                                                        onClick={() => {
                                                                                            TravelPolicy(passenger.id);
                                                                                            setModal4(true);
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
                                {Data.booking_status == 'Accepted By Vendor' && (
                                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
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
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' ||
                                                                            Data.auth_accept_time === 'NA' ||
                                                                            Data.auth_accept_time === null ||
                                                                            Data.auth_accept_time === '1970-01-01 05:30:00'
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Email</td>
                                                                    <td className="mb-5 mr-5 table-cell title">
                                                                        {Data.booking_email ? (
                                                                            <a
                                                                                href={Data.booking_email}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                style={{ textDecoration: 'underline', color: 'blue' }}
                                                                            >
                                                                                Click To Open
                                                                            </a>
                                                                        ) : (
                                                                            <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                        )}
                                                                    </td>
                                                                </tr>
                                                                {/* <tr>
                                            <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                            <td className="mb-5 mr-5 table-cell" style={{color:'red'}}>Email Not Attached</td>
                                        </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Bus Priority Requested</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.bus_type_priority_1}
                                                                        <br />
                                                                        {Data.bus_type_priority_2}
                                                                        <br />
                                                                        {Data.bus_type_priority_3}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Bus</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_bus || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Boarding Point</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.boarding_point || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Requested Time Range</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.date_of_journey)}</td>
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
                                            {Data.created_type == 'Spoc' ||
                                                (Data.created_type == 'spoc' && (
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="overflow-x-auto table-striped">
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
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        {Data.approver1_name === Data.approver2_name ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Approver </td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {Data.approver1_name || 'NA'}( {Data.approver1_contact || 'NA'})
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
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMMENTS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Client Comment</td>
                                                                        <td className="mb-5 mr-5  table-cell">{Data.comment_client || 'NA'}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Vendor Reply</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxi_model_name || 'NA'}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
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
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.designation_name || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Travel Policy</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    <button
                                                                                        className="btn button_color test2  btn-success"
                                                                                        onClick={() => {
                                                                                            TravelPolicy(passenger.id);
                                                                                            setModal4(true);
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
                                {Data.booking_status == 'Cancelled By Employee' && (
                                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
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
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' ||
                                                                            Data.auth_accept_time === 'NA' ||
                                                                            Data.auth_accept_time === null ||
                                                                            Data.auth_accept_time === '1970-01-01 05:30:00'
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Email</td>
                                                                    <td className="mb-5 mr-5 table-cell title">
                                                                        {Data.booking_email ? (
                                                                            <a
                                                                                href={Data.booking_email}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                style={{ textDecoration: 'underline', color: 'blue' }}
                                                                            >
                                                                                Click To Open
                                                                            </a>
                                                                        ) : (
                                                                            <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                        )}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Cancellation Reason</td>
                                                                    <td className="mb-5 mr-5 table-cell text-red-500 title">{Data.employee_cancel_reason || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Cancellation Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data?.employee_cancel_date === '0000-00-00 00:00:00' ||
                                                                            Data?.employee_cancel_date === 'NA' ||
                                                                            Data?.employee_cancel_date === null
                                                                            ? 'NA'
                                                                            : formatDate(Data?.employee_cancel_date || '')}
                                                                    </td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Bus Priority Requested</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.bus_type_priority_1}
                                                                        <br />
                                                                        {Data.bus_type_priority_2}
                                                                        <br />
                                                                        {Data.bus_type_priority_3}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Bus</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_bus || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Boarding Point</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.boarding_point || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Requested Time Range</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.date_of_journey)}</td>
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
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="overflow-x-auto table-striped">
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
                                            {has_auth_level == '1' && (
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        {Data.approver1_name === Data.approver2_name ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Approver </td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {Data.approver1_name || 'NA'}( {Data.approver1_contact || 'NA'})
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
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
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
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.designation_name || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Travel Policy</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    <button
                                                                                        className="btn button_color test2  btn-success"
                                                                                        onClick={() => {
                                                                                            TravelPolicy(passenger.id);
                                                                                            setModal4(true);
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
                                {Data.booking_status == 'Cancelled By SPOC' && (
                                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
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
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' ||
                                                                            Data.auth_accept_time === 'NA' ||
                                                                            Data.auth_accept_time === null ||
                                                                            Data.auth_accept_time === '1970-01-01 05:30:00'
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Email</td>
                                                                    <td className="mb-5 mr-5 table-cell title">
                                                                        {Data.booking_email ? (
                                                                            <a
                                                                                href={Data.booking_email}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                style={{ textDecoration: 'underline', color: 'blue' }}
                                                                            >
                                                                                Click To Open
                                                                            </a>
                                                                        ) : (
                                                                            <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                        )}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Cancellation Reason</td>
                                                                    <td className="mb-5 mr-5 table-cell text-red-500 title">{Data.spoc_cancel_reason || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Cancellation Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data?.spoc_cancel_date === '0000-00-00 00:00:00' || Data?.spoc_cancel_date === 'NA' || Data?.spoc_cancel_date === null
                                                                            ? 'NA'
                                                                            : formatDate(Data?.spoc_cancel_date || '')}
                                                                    </td>
                                                                </tr>

                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Bus Priority Requested</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.bus_type_priority_1}
                                                                        <br />
                                                                        {Data.bus_type_priority_2}
                                                                        <br />
                                                                        {Data.bus_type_priority_3}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Bus</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_bus || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Boarding Point</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.boarding_point || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Requested Time Range</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.date_of_journey)}</td>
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
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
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
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.designation_name || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Travel Policy</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    <button
                                                                                        className="btn button_color test2  btn-success"
                                                                                        onClick={() => {
                                                                                            TravelPolicy(passenger.id);
                                                                                            setModal4(true);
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
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="overflow-x-auto table-striped">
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
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        {Data.approver1_name === Data.approver2_name ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Approver </td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {Data.approver1_name || 'NA'}( {Data.approver1_contact || 'NA'})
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
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                                {Data.booking_status == 'Rejected By Vendor' && (
                                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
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
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' ||
                                                                            Data.auth_accept_time === 'NA' ||
                                                                            Data.auth_accept_time === null ||
                                                                            Data.auth_accept_time === '1970-01-01 05:30:00'
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Email</td>
                                                                    <td className="mb-5 mr-5 table-cell title">
                                                                        {Data.booking_email ? (
                                                                            <a
                                                                                href={Data.booking_email}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                style={{ textDecoration: 'underline', color: 'blue' }}
                                                                            >
                                                                                Click To Open
                                                                            </a>
                                                                        ) : (
                                                                            <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                        )}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Rejection Reason</td>
                                                                    <td className="mb-5 mr-5 table-cell text-red-500 title">{Data.taxivaxi_comment}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Rejection Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.taxivaxi_reject_time)}</td>
                                                                </tr>

                                                                {/* <tr>
                                             <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                             <td className="mb-5 mr-5 table-cell" style={{color:'red'}}>Email Not Attached</td>
                                         </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Bus Priority Requested</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.bus_type_priority_1}
                                                                        <br />
                                                                        {Data.bus_type_priority_2}
                                                                        <br />
                                                                        {Data.bus_type_priority_3}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Bus</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_bus || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Boarding Point</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.boarding_point || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Requested Time Range</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.date_of_journey)}</td>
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
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Reason</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.reason_of_booking}</td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            {Data.created_type == 'Spoc' ||
                                                (Data.created_type == 'spoc' && (
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="overflow-x-auto table-striped">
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
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        {Data.approver1_name === Data.approver2_name ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Approver</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {Data.approver1_name || 'NA'}( {Data.approver1_contact || 'NA'})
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
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMMENTS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Client Comment</td>
                                                                        <td className="mb-5 mr-5  table-cell">{Data.comment_client || 'NA'}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Vendor Reply</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxi_model_name || 'NA'}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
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
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.designation_name || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Travel Policy</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    <button
                                                                                        className="btn button_color test2  btn-success"
                                                                                        onClick={() => {
                                                                                            TravelPolicy(passenger.id);
                                                                                            setModal4(true);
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
                                {Data.booking_status == 'Rejected By Approver' && (
                                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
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
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                </tr>
                                                                {/* <tr>
                                                                <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                <td className="mb-5 mr-5 table-cell">
                                                                    {Data.auth_accept_time === '0000-00-00 00:00:00' ? 'NA' : formatDate(Data.auth_accept_time)}
                                                                </td>
                                                            </tr> */}
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Email</td>
                                                                    <td className="mb-5 mr-5 table-cell title">
                                                                        {Data.booking_email ? (
                                                                            <a
                                                                                href={Data.booking_email}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                style={{ textDecoration: 'underline', color: 'blue' }}
                                                                            >
                                                                                Click To Open
                                                                            </a>
                                                                        ) : (
                                                                            <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                        )}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Rejection Reason</td>
                                                                    <td className="mb-5 mr-5 table-cell text-red-500 title">{Data.auth_reject_reason}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Rejection Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.auth_reject_time)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Bus Priority Requested</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.bus_type_priority_1}
                                                                        <br />
                                                                        {Data.bus_type_priority_2}
                                                                        <br />
                                                                        {Data.bus_type_priority_3}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Bus</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_bus || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Boarding Point</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.boarding_point || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Requested Time Range</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.date_of_journey)}</td>
                                                                </tr>
                                                                {/* <tr>
                                             <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                             <td className="mb-5 mr-5 table-cell">{Data.status_company}</td>
                                         </tr> */}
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
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            {Data.created_type == 'Spoc' ||
                                                (Data.created_type == 'spoc' && (
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="overflow-x-auto table-striped">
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
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        {Data.approver1_name === Data.approver2_name ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Approver</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {Data.approver1_name || 'NA'}( {Data.approver1_contact || 'NA'})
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
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMMENTS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Client Comment</td>
                                                                        <td className="mb-5 mr-5  table-cell">{Data.comment_client || 'NA'}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Vendor Reply</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxi_model_name || 'NA'}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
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
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.designation_name || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Travel Policy</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    <button
                                                                                        className="btn button_color test2  btn-success"
                                                                                        onClick={() => {
                                                                                            TravelPolicy(passenger.id);
                                                                                            setModal4(true);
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

                                {Data.booking_status == 'Invoice Cancelled' && (
                                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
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
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_datetime)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Approval Date | Time </td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.auth_accept_time === '0000-00-00 00:00:00' ||
                                                                            Data.auth_accept_time === 'NA' ||
                                                                            Data.auth_accept_time === null ||
                                                                            Data.auth_accept_time === '1970-01-01 05:30:00'
                                                                            ? 'NA'
                                                                            : formatDate(Data.auth_accept_time)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Email</td>
                                                                    <td className="mb-5 mr-5 table-cell title">
                                                                        {Data.booking_email ? (
                                                                            <a
                                                                                href={Data.booking_email}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                style={{ textDecoration: 'underline', color: 'blue' }}
                                                                            >
                                                                                Click To Open
                                                                            </a>
                                                                        ) : (
                                                                            <p style={{ color: 'red' }}>Email Not Attached</p>
                                                                        )}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Booking Status</td>
                                                                    <td className={`mb-5 mr-5 table-cell title ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Rejection Reason</td>
                                                                    <td className="mb-5 mr-5 table-cell text-red-500">{Data.last_reject_reason}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Rejection Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data?.last_reject_date === '0000-00-00 00:00:00' || Data?.last_reject_date === 'NA' || Data?.last_reject_date === null
                                                                            ? 'NA'
                                                                            : formatDate(Data?.last_reject_date || '')}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Bus Priority Requested</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.bus_type_priority_1}
                                                                        <br />
                                                                        {Data.bus_type_priority_2}
                                                                        <br />
                                                                        {Data.bus_type_priority_3}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.pickup_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Drop City</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.drop_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Bus</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_bus || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Preferred Boarding Point</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.boarding_point || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Requested Time Range</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDateTime(Data.time_range)}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Pickup Date | Time</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.date_of_journey)}</td>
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
                                                                {/* <tr>
                                             <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                             <td className="mb-5 mr-5 table-cell">{Data.status_company}</td>
                                         </tr> */}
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
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            {Data.created_type == 'Spoc' ||
                                                (Data.created_type == 'spoc' && (
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                        <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="overflow-x-auto table-striped">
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
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                    <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className="w-full table-auto table-striped">
                                                                    <tbody>
                                                                        {Data.approver1_name === Data.approver2_name ? (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Approver</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {Data.approver1_name || 'NA'}( {Data.approver1_contact || 'NA'})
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
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMMENTS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Client Comment</td>
                                                                        <td className="mb-5 mr-5  table-cell">{Data.comment_client || 'NA'}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Vendor Reply</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxi_model_name || 'NA'}</td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5">
                                                <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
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
                                                                                <td className="mb-5 mr-5 table-cell">{passenger.designation_name || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Travel Policy</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    <button
                                                                                        className="btn button_color test2  btn-success"
                                                                                        onClick={() => {
                                                                                            TravelPolicy(passenger.id);
                                                                                            setModal4(true);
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

                                {/* <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12  "> */}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ActveUnassignBustDetail;
