import React, { Fragment, useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { API_BASE_URL } from '../../API';
import useAuth from '../../UseAuth';
import IconX from '../../../components/Icon/IconX';
import Swal from 'sweetalert2';
import { Dialog, Transition } from '@headlessui/react';
import IconLoader from '../../../components/Icon/IconLoader';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FaStar } from 'react-icons/fa';
interface InputState {
    Comment: string;
    issue_type: string;
    rating: string;
}
interface Passenger {
    people_cid: string;
    people_name: string;
    people_email: string;
    people_contact: string;
    id_proof_type: string;
    id_proof_no: string;
    // Add other properties if needed
}
interface PackageData {
    user_cancel_date: string;
    spoc_cancel_reason: string;
    cancel_reason: string;
    date_of_journey: string;
    tour_type_name: string;
    booking_status: string;
    extra_hours_charge: string;
    duty_slip: string | undefined;
    bill_created: string;
    invoice_status_str: string;
    rate_name: string; // Add other properties as needed
    kms: string; // Add other properties as needed
    hours: string;
    km_rate: string;
    hour_rate: string;
    base_rate: string;
    start_km: string;
    end_km: string;
    extra_kms: string;
    kms_done: string;
    pickup_time: string;
    drop_time: string;
    tour_type: string;
    hours_done: string;
    extra_hours: string;
    pickup_date: string;
    drop_date: string;
    extra_kms_charge: string;
    driver: string;
    extras: string;
    tax: string;
    total: string;
    taxi_mgmt_fee: string;
    taxivaxi_tax_charge: string;
    sub_total: string;
    taxi_model_name_o: string;
    user_email: string;
    city: string;
    reference_no: string;
    booking_date: string;
    approved_date: string;
    taxi_type_name: string;
    pickup_location: string;
    drop_location: string;
    pickup_datetime: string;
    ass_code: string;
    reason_booking: string;
    invoice_created: string;
    bill_reference_no: string;
    user_name: string;
    user_contact: string;
    assign_date: string;
    taxi_reg_no: string;
    driver_name: string;
    driver_contact: string;
    comment_client: string;
    comment_taxivaxi: string;
    status: string;
    is_invoice: string;
    approver1_name: string;
    approver2_name: string;
    approver2_contact: number;
    approver1_contact: number;
    booking_type: string;
    rating: string;
    issue_type: string;
    issue_types: string;
    feedback_detail: string;
    feedback_comment: string;
    rejected_date:string;
    Feedback_Details: FeedbackDetails[];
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

const Detail: React.FC = () => {
    useAuth();
    const location = useLocation();
    const { index, id } = location.state || {};
    // console.log(index);
    const [rowData, setRowData] = useState(location.state?.rowData);
    const [passengerData, setPassengerData] = useState<Passenger[]>([]);
    const [Data, setData] = useState<PackageData>();
    const access_token = localStorage.getItem('spoc_access_token');
    const spoc_admin_id = localStorage.getItem('spoc_admin_id');
    const spoc_id = localStorage.getItem('spoc_id');
    const [isuueType, setIssueType] = useState<string>('--Select One--');
    // console.log(spoc_id);

    const [Comment, setComment] = useState('');
    const [modal3, setModal3] = useState(false);
    const [status, setStatus] = useState('');
    const [invoice_id, setInvoice] = useState('');
    const [Package, setPackage] = useState('');
    const [tour_type_name, setTaxiName] = useState('');
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true); // State to track loading
    const [modal1, setModal1] = useState(false);
    const has_assessment_codes = localStorage.getItem('spoc_has_assessment_codes') == '1';
    const has_auth_level = localStorage.getItem('spoc_has_auth_level') === '1';
    // console.log(has_auth_level);

    var paramsId = useParams(); // Destructure 'id' from the params

    const [InputValues, setInputValues] = useState<InputState>({
        Comment: '',
        issue_type: '',
        rating: '',
    });
    const [selectedIssue, setSelectedIssue] = useState(''); // State for selected value
    const [isError, setIsError] = useState(false); // State for validation error

    const handleInputChange = (field: string, value: any) => {
        setInputValues((prevValues) => ({ ...prevValues, [field]: value }));
    };
    const issues = (e: any) => {
        setIssueType(e);
        // console.log(e);
    };
    const handleRatingChange = (e: any) => {
        setRating(e);
        console.log(e);
    };
    const handlecomment = (e: any) => {
        setComment(e);
    };
    const [currentBookingIndex, setCurrentBookingIndex] = useState(index);
    const [fetchBookingId, setFetchBookingId] = useState<number | null>(null); // Change to single number
    const [bookingIds, setBookingIds] = useState<number[]>([]); // Explicitly specify type here
    const [Ticket, setTicket] = useState('');
    const [reference, setReference] = useState('');
    const [feedbackTypes, setFeedbackTypes] = useState<FeedbackType[]>([]);
    const [feedbackDetails, setFeedbackDetails] = useState<FeedbackDetails[]>([]);
    const [userFeedback, setuserfeedback] = useState<FeedbackDetails[]>([]);
    const [selectedFeedback, setSelectedFeedback] = useState<string | null>(null);
    const [selectedFeedbackDetails, setSelectedFeedbackDetails] = useState<string | null>(null);

    const [rating, setRating] = useState(0); // Track selected rating
    const [spocrating, setspocrating] = useState('');

    useEffect(() => {
        // Fetch data from API
        unbilliedData();
    }, []);

    const unbilliedData = async () => {
        try {
            if (access_token) {
                // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // Fetch data from API

                const response = await fetch(`${API_BASE_URL}/taxis/getAllSPOCTaxiBookings`, {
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

                if (Array.isArray(pendingBookings)) {
                    const bookingIds = pendingBookings.map((booking: any) => booking.id);
                    setBookingIds(bookingIds); // Update state here
                    // console.log(bookingIds); // Logs the array of booking IDs
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
        } catch (error) {
            // console.error('Error fetching data');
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

    // console.log(bookingIds);

    const handleNextBooking = () => {
        if (currentBookingIndex < bookingIds.length - 1) {
            const nextIndex = currentBookingIndex + 1;
            setCurrentBookingIndex(nextIndex);
            // console.log(currentBookingIndex);
            setFetchBookingId(bookingIds[nextIndex]);
            navigate(`/Spoc/Taxi/view/${bookingIds[nextIndex]}`, { state: { rowData } });
        }
    };
    // console.log('bookingid',fetchBookingId);

    const handlePreviousBooking = () => {
        if (currentBookingIndex > 0) {
            const prevIndex = currentBookingIndex - 1;
            setCurrentBookingIndex(prevIndex);
            // console.log(currentBookingIndex);
            setFetchBookingId(bookingIds[prevIndex]);
            navigate(`/Spoc/Taxi/view/${bookingIds[prevIndex]}`, { state: { rowData } });
        }
    };
    const renderNavigationButtons = () => {
        const data2 = bookingIds.length;
        const data = data2 - 1;
        // console.log(data);
        const isLastBooking = currentBookingIndex === data;
        // console.log(currentBookingIndex);
        const isFirstBooking = currentBookingIndex === 0;
        // console.log(bookingIds.length);

        return (
            <div className="flex justify-center gap-2">
                {!isFirstBooking && (
                    <div style={{ alignContent: 'center' }} onClick={handlePreviousBooking}>
                        <FontAwesomeIcon icon={faArrowLeft} />
                    </div>
                )}

                <button type="submit" className="btn btn-outline-success" onClick={() => Approve({ reference_no: reference, invoice_id })}>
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
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true); // Set loading state to true while fetching data

                if (access_token) {
                    const booking_id: any = paramsId.id;
                    //console.log(booking_id);
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('booking_id', booking_id);
                    // console.log(formData.toString());
                    const response = await fetch(`${API_BASE_URL}/taxis/viewBookingTaxivaxi`, {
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
                    const data = responseData.response.BookingDetail;
                    console.log(data);

                    const data2 = data.Feedback_type; // Feedback types array
                    setFeedbackTypes(data2);
                    const userfeedback = responseData.response.BookingDetail.Feedback_details;

                    setuserfeedback(userfeedback);
                    // console.log(userFeedback)
                    // console.log(userFeedback);

                    const ref = data.reference_no;
                    // console.log(ref);
                    setReference(ref);
                    const Taxi = data.tour_type_name;
                    setTaxiName(Taxi);
                    const Packages = data.tour_type_name;
                    setPackage(Packages);
                    const status = data.invoice_status;
                    const id = data.invoice_id;
                    const Billslip = data.duty_slip;
                    // console.log(Packages);
                    setTicket(Billslip);
                    const bookings = responseData.response.BookingDetail.People;
                    setStatus(status);
                    setInvoice(id);
                    setData(data);
                    // console.log(id)

                    setPassengerData(bookings);

                    setLoading(false); // Set loading state to true while fetching data
                }
            } catch (error) {
                // console.error('Error fetching data:', error);
                setLoading(false); // Set loading state to true while fetching data
            }
        };

        if (paramsId.id) {
            fetchData();
        }
    }, [paramsId.id]);
    // console.log(feedbackDetails);
    // console.log(spoc_id);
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

            // Validate comment
            if (!Comment) {
                Swal.fire({
                    title: 'Incomplete Feedback',
                    text: 'Please provide a comment before submitting.',
                    customClass: 'sweet-alerts',
                });
                return;
            }

            const booking_id = rowData.id;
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

            const response = await fetch(`${API_BASE_URL}/taxis/addTaxiFeedbackBooking`, {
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
                    text: 'The feedback has been successfully submitted.',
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
    function formatDate2(date: string | Date): string {
        const options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short', year: 'numeric' };
        return new Date(date).toLocaleDateString('en-GB', options);
    }

    const Approve = async ({ reference_no, invoice_id }: { reference_no: string; invoice_id: string }) => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('invoice_id', invoice_id); // Ensure `invoice_id` is passed here

                const confirmation = await Swal.fire({
                    title: 'Approve Booking',
                    html: `<span style="color: green;">Are you sure you want to approve this taxi booking?</span><br/><span style="color:blue;">Booking ID: ${reference_no}</span>`,
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    const response = await fetch(`${API_BASE_URL}/taxis/spocClearInvoice`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();

                    if (response.ok && data.success === '1') {
                        Swal.fire({
                            title: 'Booking Accepted',
                            html: `<span style="color: green;">The booking has been successfully accept</span><br/><span style="color:blue;">Booking ID: ${reference_no}</span>`,

                            icon: 'success',
                            customClass: 'sweet-alerts',
                        });
                        // window.location.reload();
                    } else {
                        alert(data.error);
                    }
                }
            }
        } catch (error) {
            console.error('Error fetching additional data:', error);
        }
    };

    const Reject = async ({ reference_no }: { reference_no: string }) => {
        if (!InputValues.Comment.trim()) {
            Swal.fire({
                // title: 'Error',
                title: 'Rejection reason is required',
                confirmButtonColor: '#d33',
                // icon: 'error',
                customClass: 'sweet-alerts',
            });
            return; // Exit if the comment is empty
        }
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                const rejected_by = 'Spoc';
                formData.append('access_token', access_token);
                formData.append('invoice_id', invoice_id);
                formData.append('rejected_by', rejected_by);
                formData.append('comment', InputValues.Comment);

                // console.log('Form Data:', formData.toString());
                const confirmation = await Swal.fire({
                    title: 'Reject Booking',
                    html: `<span style="color: red;">Are you sure you want to reject this taxi booking?</span><br/><strong>Booking ID: ${reference_no}</strong>`,
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    const response = await fetch(
                        `${API_BASE_URL}/taxis/spocCommentInvoice
`,
                        {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: formData.toString(),
                        }
                    );

                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }

                    const data = await response.json();
                    if (response.ok && data.success === '1') {
                        Swal.fire({
                            title: 'Booking Rejected',
                            html: `<span style="color: red;">The booking has been successfully rejected</span><br/><strong>Booking ID: ${reference_no}</strong>`,

                            icon: 'error',
                            customClass: 'sweet-alerts',
                        });
                        // window.location.reload();
                        // navigate('/Spoc/Taxi');
                    } else {
                        const message2 = data.error;
                        alert(message2);
                        //  navigate('/Spoc/Hotel', { state: { message2 } });
                    }
                }
            }
        } catch (error) {
            console.error('Error fetching additional data:', error);
        }
    };
    const getStatusClass = (status: any) => {
        switch (status) {
            case 'Approved':
            case 'Assigned':
            case 'Invoice Created':
                return 'text-green-500'; // green color class
            case 'Active':
            case 'Accepted By Cotrav':
                return 'text-blue-500'; // blue color class
            case 'Pending Approval':
            case 'Approved':
            case 'Pending for Approval':
                return 'text-orange-500'; // orange color class
            case 'Rejected By Approver':
            case 'Rejected By Cotrav':
            case 'Cancelled':
            case 'Cancelled By SPOC':
                return 'text-red-500'; // red color class
            default:
                return 'text-black'; // default color
        }
    };
    const [isFileAvailable, setIsFileAvailable] = useState(false);

    useEffect(() => {
        if (!rowData.duty_slip) {
            setIsFileAvailable(false); // If no duty_slip, mark as not available
            // setLoading(false);
            return;
        }
        // Check if the file is available
        const checkFile = async () => {
            let retries = 3; // Number of retries
            let delay = 1000; // Initial delay in ms

            while (retries > 0) {
                try {
                    const response = await fetch(`https://cors-anywhere.herokuapp.com/${Ticket}`, { method: 'HEAD' });

                    if (response.ok) {
                        setIsFileAvailable(true); // File exists
                        return; // Exit once the file is found
                    } else if (response.status === 429) {
                        // console.error('Rate limit exceeded. Retrying...');
                        // Delay and retry
                        await new Promise((resolve) => setTimeout(resolve, delay));
                        retries--;
                        delay *= 2; // Exponential backoff
                    } else {
                        // console.error('File not found. Status:', response.status); // Log other errors
                        setIsFileAvailable(false);
                        return;
                    }
                } catch (error) {
                    // console.error('Error checking file:', error);
                    setIsFileAvailable(false);
                    return;
                }
            }

            // If we run out of retries, set as not available
            setIsFileAvailable(false);
        };

        checkFile();
    }, [Ticket]);
    const handleClear = () => {
        setModal1(false);
        setModal3(false);
        setInputValues({
            Comment: '',
            issue_type: '',
            rating: '',
        });
    };
    console.log(spoc_id);
    // console.log(userFeedback.filter((feedback: any) =>feedback.user_id));
    console.log('Condition:', userFeedback.filter((feedback: any) => feedback.user_id !== spoc_id).length === 0, userFeedback.length === 0);
    return (
        <div className="panel">
            {Data && (
                <>
                    <div className="mb-5">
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
                                                    <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => handleClear()}>
                                                        <IconX />
                                                    </button>
                                                </div>
                                                <div className="p-5">
                                                    <div className="flex flex-row items-center w-full gap-4">
                                                        <label htmlFor="horizontalAssessmentCode" className="mb-0 sm:w-1/2 sm:ltr:mr-2 rtl:ml-2">
                                                            Rejection Reason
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
                                                        <button type="button" className="btn btn-danger test2" onClick={() => handleClear()}>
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
                                                    <div className="text-sm font-bold">Feedback Form</div>
                                                    <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => handleClear()}>
                                                        <IconX />
                                                    </button>
                                                </div>

                                                <div className="p-5 space-y-5 ">
                                                    {/* Rating */}

                                                    <div>
                                                        <table className="table-auto w-full">
                                                            <tbody className="table_border">
                                                                <tr>
                                                                    <td className="text-sm">Rating</td>
                                                                    <td className="text-xs">
                                                                        {userFeedback.some((feedback) => String(feedback.user_id).trim() !== String(spoc_id).trim()) || userFeedback.length === 0 ? (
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

                                                                {rating < 5 && Data.rating !== '5' && (
                                                                    <tr>
                                                                        <td className="text-sm">Issue Type</td>
                                                                        <td className="text-xs">
                                                                            {userFeedback.some((feedback) => String(feedback.user_id).trim() !== String(spoc_id).trim()) ||
                                                                            userFeedback.length === 0 ? (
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
                                                                                            {feedback.issue_types || 'NA'}
                                                                                        </div>
                                                                                    ))
                                                                            )}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {rating < 5 && Data.rating !== '5' && (
                                                                    <tr>
                                                                        <td className="text-sm">selected Reason</td>
                                                                        <td className="text-xs">
                                                                            {userFeedback.some((feedback) => String(feedback.user_id).trim() !== String(spoc_id).trim()) ||
                                                                            userFeedback.length === 0 ? (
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
                                                                                            {feedback.feedback_detail || 'NA'}
                                                                                        </div>
                                                                                    ))
                                                                            )}
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                <tr>
                                                                    <td className="text-sm">Remark</td>
                                                                    <td className="text-xs">
                                                                        {userFeedback.some((feedback) => String(feedback.user_id).trim() !== String(spoc_id).trim()) || userFeedback.length === 0 ? (
                                                                            <textarea
                                                                                id="comment"
                                                                                placeholder="Enter your remark"
                                                                                className="textarea"
                                                                                onChange={(e) => handlecomment(e.target.value)}
                                                                            />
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

                                                        {userFeedback.some((feedback) => String(feedback.user_id).trim() !== String(spoc_id).trim()) ||
                                                            (userFeedback.length === 0 && (
                                                                <div className="mt-8 flex items-center justify-end">
                                                                    <button type="button" className="btn btn-danger" onClick={() => handleClear()}>
                                                                        Close
                                                                    </button>
                                                                    <button type="submit" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={handlesubmit}>
                                                                        Submit
                                                                    </button>
                                                                </div>
                                                            ))}
                                                    </div>
                                                    {/* ))}  */}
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

            {status === '1' && renderNavigationButtons()}
            <div>
                {Data && (
                    <div>
                        {loading ? ( // Display loader if loading state is true
                            <div className="loader custom-loader item-center justify-center">
                                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                            </div>
                        ) : (
                            <div>
                                {Data.pickup_datetime && Data.booking_status == 'Assigned' && new Date() > new Date(Data.pickup_datetime.toString()) && (
                                    <div>
                                        <div className="flex md:items-center md:flex-row flex-col">
                                            <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                                                {userFeedback.some((feedback) => String(feedback.user_id).trim() !== String(spoc_id).trim()) || userFeedback.length === 0 ? (
                                                    <button className="btn button_color btn-success test2" onClick={() => setModal3(true)}>
                                                        Share Your Feedback
                                                    </button>
                                                ) : (
                                                    <div className="flex" onClick={() => setModal3(true)}>
                                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/2 sm:ltr:mr-2 rtl:ml-2 text-xs">
                                                            User Rating
                                                        </label>
                                                        {[1, 2, 3, 4, 5].map((starValue) => (
                                                            <FaStar
                                                                key={starValue}
                                                                size={15}
                                                                color={
                                                                    starValue <= Number(userFeedback.filter((feedback: any) => feedback.user_id === spoc_id).map((feedback: any) => feedback.rating)[0])
                                                                        ? '#FFD700'
                                                                        : '#C0C0C0'
                                                                }
                                                            />
                                                        ))}
                                                    </div>
                                                )}
                                                {/* Check if rating is null or not, and display feedback button if necessary */}
                                                {/* {(!Data.Feedback_Details || !Data.Feedback_Details.some((feedback : any) => feedback.rating !== null)) && (
                                                                    <button className="btn button_color btn-success test2" onClick={() => setModal3(true)}>
                                                                       Share Your FeedBack
                                                                    </button>
                                                                )} */}

                                                {/* {Data.Feedback_Details && Data.Feedback_Details.some((feedback :any) => feedback.rating !== null) && (
                                                                    <div className="flex" onClick={() => setModal3(true)}>
                                                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/2 sm:ltr:mr-2 rtl:ml-2 text-xs">
                                                                            User Rating
                                                                        </label>
                                                                        {[1, 2, 3, 4, 5].map((starValue) => (
                                                                            <FaStar
                                                                                key={starValue}
                                                                                size={15}
                                                                                color={
                                                                                    starValue <= Number(Data.rating) 
                                                                                        ? '#FFD700'
                                                                                        : '#C0C0C0'
                                                                                }
                                                                            />
                                                                        ))}
                                                                    </div>
                                                                )} */}
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <div className="flex flex-wrap justify-center  ">
                                    <div>
                                        {rowData.status == 'Cancelled By TaxiVaxi' && (
                                            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                                <div>
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="w-full table-auto table-striped">
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                                            </tr>
                                                                            {spoc_admin_id == '1' && (
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.booking_type}</td>
                                                                                </tr>
                                                                            )}
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>

                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {rowData.approved_date === '0000-00-00 00:00:00' || rowData.approved_date === null
                                                                                        ? 'NA'
                                                                                        : formatDate(rowData.approved_date)}
                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                                                <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                            </tr>
                                                                            <><tr>
                                                                        <td className="mb-5 mr-5 table-cell">Rejection Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.cancel_reason}</td>
                                                                    </tr><tr>
                                                                            <td className="mb-5 mr-5 table-cell">Rejection Date | Time</td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.rejected_date)}</td>
                                                                        </tr></>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Booking Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {rowData.booking_email ? rowData.booking_email : <span style={{ color: 'red' }}>Email not attached</span>}
                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Usage Type</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.tour_type}</td>
                                                                            </tr>

                                                                            {(Package === 'Local' || Package === 'Outstation') && (
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Taxi Type</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.taxi_type_name}</td>
                                                                                </tr>
                                                                            )}

                                                                            {Package === 'Local' && (
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Package</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                                </tr>
                                                                            )}

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                            </tr>

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Pickup Location</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.pickup_location}</td>
                                                                            </tr>
                                                                            {/* {Package === 'Outstation' &&( */}
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Drop Location</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.drop_location || 'NA'}</td>
                                                                            </tr>
                                                                            {/* )} */}
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Pickup Date | Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">{formatDate(rowData.pickup_datetime)}</td>
                                                                            </tr>

                                                                            {has_assessment_codes && (
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Assessment Code</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                                                </tr>
                                                                            )}
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell"> Reason For Booking</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* // <div className=" grid-rows-2"> */}

                                                <div>
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PACKAGE DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="w-full table-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Package Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Kms Included</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.kms}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Hours Included</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.hours}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Extra Km Rate(Rs)</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.km_rate}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Extra Hour Rate(Rs)</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.hour_rate}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Base Rate(Rs)</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.base_rate}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="w-full table-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    {has_auth_level && (
                                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className="w-full table-auto table-striped">
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Approver 1 </td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        {Data.approver1_name}( {Data.approver1_contact})
                                                                                    </td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Approver 2 </td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        {Data.approver2_name}( {Data.approver2_contact})
                                                                                    </td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMMENTS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="w-full table-auto table-striped">
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Client Comment</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.comment_client || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Cotrav Reply</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.taxivaxi_comment || 'NA'}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div>
                                                    {Data && (
                                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className="w-full table-auto table-striped">
                                                                            <tbody>
                                                                                {passengerData.map((passenger, index) => (
                                                                                    <React.Fragment key={index}>
                                                                                        <tr>
                                                                                            <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
                                                                                                Passenger {index + 1}
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Employee Id</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Name</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Email</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Contact Number</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_contact}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Govt. ID Type | Number</td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {passenger.id_proof_type || 'NA'} | {passenger.id_proof_no}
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
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                        {Data.status === null && (
                                            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                                <div>
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="w-full table-auto table-striped">
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                                            </tr>
                                                                            {spoc_admin_id == '1' && (
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.booking_type}</td>
                                                                                </tr>
                                                                            )}
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                                            </tr>

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {rowData.approved_date === '0000-00-00 00:00:00' || rowData.approved_date === null
                                                                                        ? 'NA'
                                                                                        : formatDate(rowData.approved_date)}
                                                                                </td>
                                                                            </tr>
                                                                            
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                                                <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                            </tr>
                                                                            {Data.booking_status=='Cancelled By SPOC'&& (
                                                                    <><tr>
                                                                    <td className="mb-5 mr-5 table-cell">Rejection Reason</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.spoc_cancel_reason}</td>
                                                                </tr><tr>
                                                                        <td className="mb-5 mr-5 table-cell">Rejection Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.user_cancel_date)}</td>
                                                                    </tr></>
                                                                    )}
                                                            {Data.booking_status=='Rejected By Approver' &&(
                                                                    <><tr>
                                                                        <td className="mb-5 mr-5 table-cell">Rejection Reason</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.cancel_reason}</td>
                                                                    </tr><tr>
                                                                            <td className="mb-5 mr-5 table-cell">Rejection Date | Time</td>
                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.rejected_date)}</td>
                                                                        </tr></>
                                                                    )}
                                                                    { Data.booking_status=='Rejected By Cotrav' &&(
                                                                     <><tr>
                                                                     <td className="mb-5 mr-5 table-cell">Rejection Reason</td>
                                                                     <td className="mb-5 mr-5 table-cell">{Data.cancel_reason}</td>
                                                                 </tr><tr>
                                                                         <td className="mb-5 mr-5 table-cell">Rejection Date | Time</td>
                                                                         <td className="mb-5 mr-5 table-cell">{formatDate(Data.rejected_date)}</td>
                                                                     </tr></>
                                                                    )}
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Usage Type</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.tour_type_name}</td>
                                                                            </tr>
                                                                            {(Package === 'Local' || Package === 'Outstation') && (
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Taxi Type</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.taxi_type_name}</td>
                                                                                </tr>
                                                                            )}
                                                                            {Package === 'Local' && (
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Package</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                                </tr>
                                                                            )}

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                            </tr>

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Pickup Location</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.pickup_location}</td>
                                                                            </tr>
                                                                            {/* {Package === 'Outstation' &&( */}
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Drop Location</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.drop_location || 'NA'}</td>
                                                                            </tr>
                                                                            {/* )} */}
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Pickup Date | Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">{formatDate(rowData.pickup_datetime)}</td>
                                                                            </tr>

                                                                            {has_assessment_codes && (
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Assessment Code</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                                                </tr>
                                                                            )}
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell"> Reason For Booking</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* // <div className=" grid-rows-2"> */}

                                                <div>
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="w-full table-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    {has_auth_level && (
                                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className="w-full table-auto table-striped">
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Approver 1 </td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        {Data.approver1_name}( {Data.approver1_contact})
                                                                                    </td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Approver 2 </td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        {Data.approver2_name}( {Data.approver2_contact})
                                                                                    </td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMMENTS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="w-full table-auto table-striped">
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Client Comment</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.comment_client || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Cotrav Reply</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.taxivaxi_comment || 'NA'}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div>
                                                    {Data && (
                                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className="w-full table-auto table-striped">
                                                                            <tbody>
                                                                                {passengerData.map((passenger, index) => (
                                                                                    <React.Fragment key={index}>
                                                                                        <tr>
                                                                                            <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
                                                                                                Passenger {index + 1}
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Employee Id</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Name</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Email</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Contact Number</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_contact}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Govt. ID Type | Number</td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {passenger.id_proof_type || 'NA'} | {passenger.id_proof_no}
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
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                        {Data.status === 'Cancelled' && (
                                            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                                <div>
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="w-full table-auto table-striped">
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                                            </tr>
                                                                            {spoc_admin_id == '1' && (
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.booking_type}</td>
                                                                                </tr>
                                                                            )}
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {rowData.approved_date === '0000-00-00 00:00:00' || rowData.approved_date === null
                                                                                        ? 'NA'
                                                                                        : formatDate(rowData.approved_date)}
                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                                                <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                            </tr>
                                                                            {Data.booking_status == 'Rejected By Approver' && (
                                                                                <>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Rejection Reason</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{rowData.cancel_reason}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Rejection Date | Time</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{rowData.rejected_date}</td>
                                                                                    </tr>
                                                                                </>
                                                                            )}
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Usage Type</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.tour_type_name}</td>
                                                                            </tr>
                                                                            {(Package === 'Local' || Package === 'Outstation') && (
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Taxi Type</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.taxi_type_name}</td>
                                                                                </tr>
                                                                            )}
                                                                            {Package === 'Local' && (
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Package</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                                </tr>
                                                                            )}

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                            </tr>

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Pickup Location</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.pickup_location}</td>
                                                                            </tr>
                                                                            {/* {Package === 'Outstation' &&( */}
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Drop Location</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.drop_location || 'NA'}</td>
                                                                            </tr>
                                                                            {/* )} */}
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Pickup Date | Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">{formatDate(rowData.pickup_datetime)}</td>
                                                                            </tr>

                                                                            {has_assessment_codes && (
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Assessment Code</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                                                </tr>
                                                                            )}
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell"> Reason For Booking</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* // <div className=" grid-rows-2"> */}

                                                <div>
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="w-full table-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    {has_auth_level && (
                                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className="w-full table-auto table-striped">
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Approver 1 </td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        {Data.approver1_name}( {Data.approver1_contact})
                                                                                    </td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Approver 2 </td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        {Data.approver2_name}( {Data.approver2_contact})
                                                                                    </td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMMENTS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="w-full table-auto table-striped">
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Client Comment</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.comment_client || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Cotrav Reply</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.taxivaxi_comment || 'NA'}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div>
                                                    {Data && (
                                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className="w-full table-auto table-striped">
                                                                            <tbody>
                                                                                {passengerData.map((passenger, index) => (
                                                                                    <React.Fragment key={index}>
                                                                                        <tr>
                                                                                            <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
                                                                                                Passenger {index + 1}
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Employee Id</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Name</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Email</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Contact Number</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_contact}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Govt. ID Type | Number</td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {passenger.id_proof_type || 'NA'} | {passenger.id_proof_no}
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
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        {Data.status == 'Active' && (
                                            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                                <div>
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="w-full table-auto table-striped">
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                                            </tr>
                                                                            {spoc_admin_id == '1' && (
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.booking_type}</td>
                                                                                </tr>
                                                                            )}
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                    {rowData.approved_date === '0000-00-00 00:00:00' || rowData.approved_date === null
                                                                                        ? 'NA'
                                                                                        : formatDate(rowData.approved_date)}
                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                                                <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Usage Type</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.tour_type_name}</td>
                                                                            </tr>
                                                                            {(Package === 'Local' || Package === 'Outstation') && (
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Taxi Type</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.taxi_type_name}</td>
                                                                                </tr>
                                                                            )}
                                                                            {Package === 'Local' && (
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Package</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                                </tr>
                                                                            )}

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">City</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                            </tr>

                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Pickup Location</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.pickup_location}</td>
                                                                            </tr>
                                                                            {/* {Package === 'Outstation' &&( */}
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Drop Location</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.drop_location || 'NA'}</td>
                                                                            </tr>
                                                                            {/* )} */}
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Pickup Date | Time</td>
                                                                                <td className="mb-5 mr-5 table-cell">{formatDate(rowData.pickup_datetime)}</td>
                                                                            </tr>

                                                                            {has_assessment_codes && (
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Assessment Code</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                                                </tr>
                                                                            )}
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell"> Reason For Booking</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* // <div className=" grid-rows-2"> */}

                                                <div>
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="w-full table-auto table-striped">
                                                                        {Data && (
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Email</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        )}
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    {has_auth_level && (
                                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className="w-full table-auto table-striped">
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Approver 1 </td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        {Data.approver1_name}( {Data.approver1_contact})
                                                                                    </td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Approver 2 </td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        {Data.approver2_name}( {Data.approver2_contact})
                                                                                    </td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                            <div className="py-7 px-6 cards-top-border">
                                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMMENTS</h5>
                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                    <table className="w-full table-auto table-striped">
                                                                        <tbody>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Client Comment</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.comment_client || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell">Cotrav Reply</td>
                                                                                <td className="mb-5 mr-5 table-cell">{rowData.taxivaxi_comment || 'NA'}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </table>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div>
                                                    {Data && (
                                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className="w-full table-auto table-striped">
                                                                            <tbody>
                                                                                {passengerData.map((passenger, index) => (
                                                                                    <React.Fragment key={index}>
                                                                                        <tr>
                                                                                            <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
                                                                                                Passenger {index + 1}
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Employee Id</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Name</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Email</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Contact Number</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{passenger.people_contact}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Govt. ID Type | Number</td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {passenger.id_proof_type || 'NA'} | {passenger.id_proof_no}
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
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        {rowData.is_invoice == 1 && (
                                            <>
                                                {/* {Data && (
                                            <div>
                                                <div className="flex md:items-center md:flex-row flex-col ">
                                                    <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                                                        {(Data.rating === null || Data.rating === 'null') && (
                                                            <button className="btn button_color btn-success test2" onClick={() => setModal3(true)}>
                                                                FeedBack
                                                            </button>
                                                        )}
                                                        {Data.rating !== null && Data.rating !== 'null' && (
                                                            <div className="flex " onClick={() => setModal3(true)}>
                                                                 <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/2 sm:ltr:mr-2 rtl:ml-2 text-xs">
                                                            User Rating
                                                        </label>
                                                                {[1, 2, 3, 4, 5].map((starValue) => (
                                                                    <FaStar
                                                                        key={starValue}
                                                                        size={15}
                                                                        color={
                                                                            starValue <= Number(Data.rating) // Convert Data.rating to number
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
                                        )} */}

                                                <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12  ">
                                                    <div className=" sm:col-span-1  md:col-span-4 lg:col-span-4 grid-rows-8 ">
                                                        <div>
                                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                                <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                    <div className="py-7 px-6 cards-top-border">
                                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                            <table className="w-full table-auto table-striped">
                                                                                <tbody>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Booking ID:</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.reference_no}</td>
                                                                                    </tr>
                                                                                    {spoc_admin_id == '1' && (
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{rowData.booking_type}</td>
                                                                                        </tr>
                                                                                    )}
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Booking Date | Time :</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.booking_date)}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                                                        <td className="mb-5 mr-5 table-cell">
                                                                                            {rowData.approved_date === '0000-00-00 00:00:00' || rowData.approved_date === null
                                                                                                ? 'NA'
                                                                                                : formatDate(rowData.approved_date)}
                                                                                        </td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                                                        <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Usage Type</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.tour_type_name} </td>
                                                                                    </tr>

                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Taxi Type</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxi_type_name} </td>
                                                                                    </tr>
                                                                                    {Package === 'Local' && (
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Package</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                                        </tr>
                                                                                    )}
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell"> City</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Pickup Location</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.pickup_location}</td>
                                                                                    </tr>
                                                                                    {/* {Package === 'Outstation' &&( */}
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Drop Location</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.drop_location || 'NA'}</td>
                                                                                    </tr>
                                                                                    {/* )} */}
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Pickup Date | Time</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.pickup_datetime)}</td>
                                                                                    </tr>

                                                                                    {has_assessment_codes && (
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Assessment Code / Project Code:</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.ass_code}</td>
                                                                                        </tr>
                                                                                    )}
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.reason_booking}</td>
                                                                                    </tr>
                                                                                </tbody>
                                                                            </table>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="py-4 px-6">
                                                                <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                    <div className="py-7 px-6 cards-top-border">
                                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">ASSIGNED TAXI DETAILS</h5>
                                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                            <table className="w-full table-auto table-striped">
                                                                                <tbody>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Assign Date | Time</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.assign_date)}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Model Type</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxi_model_name_o}</td>
                                                                                    </tr>

                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Registration Number</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxi_reg_no}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Driver Name</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.driver_name}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Driver Mobile</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.driver_contact}</td>
                                                                                    </tr>
                                                                                </tbody>
                                                                            </table>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            {Data.invoice_status_str == 'Unbilled' && (
                                                                <div>
                                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                                        <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                            <div className="py-5 px-6 cards-top-border">
                                                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                                    <table className="w-full table-auto table-striped">
                                                                                        <tbody>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Invoice Date</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{formatDate2(Data.invoice_created)}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Start Km</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.start_km}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">End Km</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.end_km}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Total Km</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.kms_done}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Extra Km</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.extra_kms}</td>
                                                                                            </tr>

                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Pickup Time</td>
                                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                                    {formatDate2(Data.pickup_date)}|{Data.pickup_time}
                                                                                                </td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Drop Time</td>
                                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                                    {formatDate2(Data.drop_date)}|{Data.drop_time}
                                                                                                </td>
                                                                                            </tr>

                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Hours Done</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.hours_done}</td>
                                                                                            </tr>
                                                                                            {/* <tr>
    <td className="mb-5 mr-5 table-cell">Extra Hours</td>
    <td className="mb-5 mr-5 table-cell">{Data.extra_hours}</td>
</tr> */}
                                                                                            {/* <tr>
<td className="mb-5 mr-5 table-cell">Base Rate</td>
<td className="mb-5 mr-5 table-cell">{Data.base_rate}</td>
</tr>
<tr>
<td className="mb-5 mr-5 table-cell">Extra Km Charge</td>
<td className="mb-5 mr-5 table-cell">{Data.extra_kms_charge}</td>
</tr>
<tr>
<td className="mb-5 mr-5 table-cell">Driver Charge</td>
<td className="mb-5 mr-5 table-cell">{Data.driver}</td>
</tr>
<tr>
<td className="mb-5 mr-5 table-cell">Others(Parking, Toll, etc)</td>
<td className="mb-5 mr-5 table-cell">{Data.extras}</td>
</tr>
<tr>
<td className="mb-5 mr-5 table-cell">Reimbursement Tax</td>
<td className="mb-5 mr-5 table-cell">{Data.tax}</td>
</tr>
<tr>
<td className="mb-5 mr-5 table-cell">Reimbursement Of Expense</td>
<td className="mb-5 mr-5 table-cell">{Data.total}</td>
</tr>
<tr>
<td className="mb-5 mr-5 table-cell">Management Fee</td>
<td className="mb-5 mr-5 table-cell">{Data.taxi_mgmt_fee}</td>
</tr>
<tr>
<td className="mb-5 mr-5 table-cell">GST</td>
<td className="mb-5 mr-5 table-cell">{Data.taxivaxi_tax_charge}</td>
</tr>
<tr>
<td className="mb-5 mr-5 table-cell">Invoice Amount</td>
<td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
</tr>
<tr>
<td className="mb-5 mr-5 table-cell">Approval / Booking Email</td>
<td className="mb-5 mr-5 table-cell" style={{color:'red'}}>No Email Attatchment</td>
</tr> */}
                                                                                            {/* <tr>
    <td className="mb-5 mr-5 table-cell">Duty Slip</td>
    <td className="mb-5 mr-5 table-cell">
        {isFileAvailable ? (
            <a href={Data.duty_slip} target="blank" style={{ color: 'blue' }}>
                {' '}
                Click To Open
            </a>
        ) : (
            <span style={{ color: 'red' }}>Duty Slip Not Available</span>
        )}
    </td>
</tr> */}
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Invoice Status</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.invoice_status_str}</td>
                                                                                            </tr>
                                                                                        </tbody>
                                                                                    </table>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>

                                                                    {/* <div className="py-4 px-6">
<div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
<div className="py-7 px-6 cards-top-border">
<h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PACKAGE DETAILS</h5>
<div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
<table className="w-full table-auto table-striped">
    <tbody>
        <tr>
            <td className="mb-5 mr-5 table-cell">Package Name</td>
            <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
        </tr>
        <tr>
            <td className="mb-5 mr-5 table-cell">Kms Included</td>
            <td className="mb-5 mr-5 table-cell">{Data.kms}</td>
        </tr>
        <tr>
            <td className="mb-5 mr-5 table-cell">Hours Included</td>
            <td className="mb-5 mr-5 table-cell">{Data.hours}</td>
        </tr>
        <tr>
            <td className="mb-5 mr-5 table-cell">Extra Km Rate(Rs)</td>
            <td className="mb-5 mr-5 table-cell">{Data.km_rate}</td>
        </tr>
        <tr>
            <td className="mb-5 mr-5 table-cell">Extra Hour Rate(Rs)</td>
            <td className="mb-5 mr-5 table-cell">{Data.hour_rate}</td>
        </tr>
        <tr>
            <td className="mb-5 mr-5 table-cell">Base Rate(Rs)</td>
            <td className="mb-5 mr-5 table-cell">{Data.base_rate}</td>
        </tr>
    </tbody>
</table>
</div>
</div>
</div>
</div> */}
                                                                </div>
                                                            )}
                                                            {Data.invoice_status_str == 'Cleared by SPOC' && (
                                                                <>
                                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                            <div className="py-7 px-6 cards-top-border">
                                                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                                    <table className="w-full table-auto table-striped">
                                                                                        <tbody>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Invoice Date</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{formatDate(Data.invoice_created)}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Start Km</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.start_km}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">End Km</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.end_km}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Total Km</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.kms_done}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Extra Km</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.extra_kms}</td>
                                                                                            </tr>

                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Pickup Time</td>
                                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                                    {formatDate2(Data.pickup_date)} | {Data.pickup_time}
                                                                                                </td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Drop Time</td>
                                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                                    {formatDate2(Data.drop_date)} | {Data.drop_time}
                                                                                                </td>
                                                                                            </tr>

                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Hours Done</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.hours_done}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Extra Hours</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.extra_hours}</td>
                                                                                            </tr>
                                                                                            {/* <tr>
    <td className="mb-5 mr-5 table-cell">Base Rate</td>
    <td className="mb-5 mr-5 table-cell">{Data.base_rate}</td>
</tr>
<tr>
    <td className="mb-5 mr-5 table-cell">Extra Km Charge</td>
    <td className="mb-5 mr-5 table-cell">{Data.extra_kms_charge}</td>
</tr>
<tr>
    <td className="mb-5 mr-5 table-cell">Driver Charge</td>
    <td className="mb-5 mr-5 table-cell">{Data.driver}</td>
</tr>
<tr>
    <td className="mb-5 mr-5 table-cell">Others(Parking, Toll, etc)</td>
    <td className="mb-5 mr-5 table-cell">{Data.extras}</td>
</tr>
<tr>
    <td className="mb-5 mr-5 table-cell">Reimbursement Tax</td>
    <td className="mb-5 mr-5 table-cell">{Data.tax}</td>
</tr>
<tr>
    <td className="mb-5 mr-5 table-cell">Reimbursement Of Expense</td>
    <td className="mb-5 mr-5 table-cell">{Data.total}</td>
</tr>
<tr>
    <td className="mb-5 mr-5 table-cell">Management Fee</td>
    <td className="mb-5 mr-5 table-cell">{Data.taxi_mgmt_fee}</td>
</tr>
<tr>
    <td className="mb-5 mr-5 table-cell">GST</td>
    <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_tax_charge}</td>
</tr>
<tr>
    <td className="mb-5 mr-5 table-cell">Invoice Amount</td>
    <td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
</tr>
<tr>
    <td className="mb-5 mr-5 table-cell">Approval / Booking Email</td>
    <td className="mb-5 mr-5 table-cell">No Email Attatchment</td>
</tr>
<tr>
    <td className="mb-5 mr-5 table-cell">Duty Slip</td>
    <td className="mb-5 mr-5 table-cell">
        {isFileAvailable ? (
            <a href={Data.duty_slip} target="blank" style={{ color: 'blue' }}>
                {' '}
                Click To Open
            </a>
        ) : (
            <span style={{ color: 'red' }}>Duty Slip Not Available</span>
        )}
    </td>
</tr> */}
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Invoice Status</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.invoice_status_str}</td>
                                                                                            </tr>
                                                                                        </tbody>
                                                                                    </table>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </>
                                                            )}
                                                            {/* <div className="grid grid-rows-7"> */}
                                                            {Data.invoice_status_str == 'Cleared for Billing' && (
                                                                <>
                                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                            <div className="py-7 px-6 cards-top-border">
                                                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                                    <table className="w-full table-auto table-striped">
                                                                                        <tbody>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Invoice Date</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{formatDate(Data.invoice_created)}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Start Km</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.start_km}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">End Km</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.end_km}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Total Km</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.kms_done}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Extra Km</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.extra_kms}</td>
                                                                                            </tr>

                                                                                            {/* <tr>
    <td className="mb-5 mr-5 table-cell">Pickup Time</td>
    <td className="mb-5 mr-5 table-cell">
        {Data.pickup_date}|{Data.pickup_time}
    </td>
</tr>
<tr>
    <td className="mb-5 mr-5 table-cell">Drop Time</td>
    <td className="mb-5 mr-5 table-cell">
        {Data.drop_time}|{Data.drop_time}
    </td>
</tr> */}

                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Days Done</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.hours_done}</td>
                                                                                            </tr>

                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Base Rate</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.base_rate}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Extra Km Charge</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.extra_kms_charge}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Extra Hours Charge</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.extra_hours_charge}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Driver Charge</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.driver}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Others(Parking, Toll, etc)</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.extras}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Reimbursement Tax</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.tax}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Reimbursement Of Expense</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.total}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Management Fee</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.taxi_mgmt_fee}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">GST</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_tax_charge}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Invoice Amount</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Approval / Booking Email</td>
                                                                                                <td className="mb-5 mr-5 table-cell">No Email Attatchment</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Duty Slip</td>
                                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                                    {isFileAvailable ? (
                                                                                                        <a href={Data.duty_slip} target="blank" style={{ color: 'blue' }}>
                                                                                                            {' '}
                                                                                                            Click To Open
                                                                                                        </a>
                                                                                                    ) : (
                                                                                                        <span style={{ color: 'red' }}>Duty Slip Not Available</span>
                                                                                                    )}
                                                                                                </td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Invoice Status</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.invoice_status_str}</td>
                                                                                            </tr>
                                                                                        </tbody>
                                                                                    </table>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                                        <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                            <div className="py-7 px-6 cards-top-border">
                                                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PACKAGE DETAILS</h5>
                                                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                                    <table className="w-full table-auto table-striped">
                                                                                        <tbody>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Package Name</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Kms Included</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.kms}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Hours Included</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.hours}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Extra Km Rate(Rs)</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.km_rate}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Extra Hour Rate(Rs)</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.hour_rate}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Base Rate(Rs)</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{Data.base_rate}</td>
                                                                                            </tr>
                                                                                        </tbody>
                                                                                    </table>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        {/* </div> */}
                                                                    </div>
                                                                </>
                                                            )}
                                                            {Data.invoice_status_str == 'Corection Needed' && (
                                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                                    <div className="  w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                        <div className="py-5 px-6 cards-top-border">
                                                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                                <table className="w-full table-auto table-striped">
                                                                                    <tbody>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Invoice Date</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.invoice_created)}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Reimbursement Of Expense</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.total}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Management Fee</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.taxi_mgmt_fee}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">GST</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_tax_charge}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Invoice Amount</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Approval / Booking Email</td>
                                                                                            <td className="mb-5 mr-5 table-cell">No Email Attatchment</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Duty Slip</td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {isFileAvailable ? (
                                                                                                    <a href={Data.duty_slip} target="blank" style={{ color: 'blue' }}>
                                                                                                        {' '}
                                                                                                        Click To Open
                                                                                                    </a>
                                                                                                ) : (
                                                                                                    <span style={{ color: 'red' }}>Duty Slip Not Available</span>
                                                                                                )}
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Invoice Status</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.invoice_status_str}</td>
                                                                                        </tr>
                                                                                    </tbody>
                                                                                </table>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            )}
                                                            {Data.invoice_status_str == 'Billed' && (
                                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                        <div className="py-7 px-6 cards-top-border">
                                                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                                <table className="w-full table-auto table-striped">
                                                                                    <tbody>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Invoice Date</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.invoice_created)}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Reimbursement Of Expense</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.total}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Management Fee</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.taxi_mgmt_fee}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">GST</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_tax_charge}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Invoice Amount</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Approval / Booking Email</td>
                                                                                            <td className="mb-5 mr-5 table-cell">No Email Attatchment</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Duty Slip</td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {isFileAvailable ? (
                                                                                                    <a href={Data.duty_slip} target="blank" style={{ color: 'blue' }}>
                                                                                                        {' '}
                                                                                                        Click To Open
                                                                                                    </a>
                                                                                                ) : (
                                                                                                    <span style={{ color: 'red' }}>Duty Slip Not Available</span>
                                                                                                )}
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Invoice Status</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.invoice_status_str}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Bill Number</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.bill_reference_no}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Bill Date</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.bill_created)}</td>
                                                                                        </tr>
                                                                                    </tbody>
                                                                                </table>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            )}
                                                            {Data.invoice_status_str == 'Paid' && (
                                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                        <div className="py-7 px-6 cards-top-border">
                                                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                                <table className="w-full table-auto table-striped">
                                                                                    <tbody>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Invoice Date</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.invoice_created)}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Reimbursement Of Expense</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.total}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Management Fee</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.taxi_mgmt_fee}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">GST</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_tax_charge}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Invoice Amount</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Approval / Booking Email</td>
                                                                                            <td className="mb-5 mr-5 table-cell">No Email Attatchment</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Duty Slip</td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {isFileAvailable ? (
                                                                                                    <a href={Data.duty_slip} target="blank" style={{ color: 'blue' }}>
                                                                                                        {' '}
                                                                                                        Click To Open
                                                                                                    </a>
                                                                                                ) : (
                                                                                                    <span style={{ color: 'red' }}>Duty Slip Not Available</span>
                                                                                                )}
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Invoice Status</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.invoice_status_str}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Bill Number</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.bill_reference_no}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Bill Date</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{formatDate(Data.bill_created)}</td>
                                                                                        </tr>
                                                                                    </tbody>
                                                                                </table>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            )}

                                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                                <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                    <div className="py-7 px-6 cards-top-border">
                                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                            <table className="w-full table-auto table-striped">
                                                                                {Data && (
                                                                                    <tbody>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Name</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Email</td>
                                                                                            <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                        </tr>
                                                                                    </tbody>
                                                                                )}
                                                                            </table>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            {has_auth_level && (
                                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                                    <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                        <div className="py-7 px-6 cards-top-border">
                                                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                                <table className="w-full table-auto table-striped">
                                                                                    <tbody>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Approver 1 </td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {Data.approver1_name}( {Data.approver1_contact})
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell">Approver 2 </td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {Data.approver2_name}( {Data.approver2_contact})
                                                                                            </td>
                                                                                        </tr>
                                                                                    </tbody>
                                                                                </table>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            )}

                                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                                <div className=" w-full h-auto bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                    <div className="py-7 px-6 cards-top-border">
                                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                            <table className="w-full table-auto table-striped">
                                                                                <tbody>
                                                                                    {passengerData.map((passenger, index) => (
                                                                                        <React.Fragment key={index}>
                                                                                            <tr>
                                                                                                <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
                                                                                                    Passenger {index + 1}
                                                                                                </td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell ">Employee Id</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Name</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Email</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Contact Number</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_contact}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Govt. ID Type | Number</td>
                                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                                    {passenger.id_proof_type || 'NA'} |{passenger.id_proof_no}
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

                                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                                <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                    <div className="py-7 px-6 cards-top-border">
                                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMMENTS</h5>
                                                                        <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                            <table className=" w-full table-auto table-striped">
                                                                                <tbody>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell ">Client Comment</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.comment_client || 'NA'}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Cotrav Reply</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.comment_taxivaxi || 'NA'}</td>
                                                                                    </tr>
                                                                                </tbody>
                                                                            </table>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                    <div className="py-7 px-6 cards-top-border">
                                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">FEEDBACK</h5>
                                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                            <table className="w-full table-auto table-striped">
                                                                                <tbody>
                                                                                    {rating < 5 && Data.issue_types !== '--Select One--' && (
                                                                                        <>
                                                                                            {!Data.issue_types || Data.issue_types === 'null' || Data.issue_types === '' ? (
                                                                                                <tr>
                                                                                                    <td className="mb-5 mr-5 table-cell">Issue Type</td>
                                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                                        <select
                                                                                                            id="ctnSelect1"
                                                                                                            className="form-select text-white-dark"
                                                                                                            onChange={(e) => {
                                                                                                                const selectedValue = e.target.value; // Selected feedback ID
                                                                                                                setSelectedFeedback(selectedValue); // Update state
                                                                                                                issues(selectedValue); // Optionally call a function
                                                                                                            }}
                                                                                                            required
                                                                                                        >
                                                                                                            <option value="">--Select One--</option>
                                                                                                            {feedbackTypes.map((feedback, index) => (
                                                                                                                <option key={index} value={feedback.id}>
                                                                                                                    {feedback.type}
                                                                                                                </option>
                                                                                                            ))}
                                                                                                        </select>
                                                                                                    </td>
                                                                                                </tr>
                                                                                            ) : (
                                                                                                <tr>
                                                                                                    <td className="mb-5 mr-5 table-cell">Issue Type</td>
                                                                                                    <td className="mb-5 mr-5 table-cell">{Data.issue_types}</td>
                                                                                                </tr>
                                                                                            )}
                                                                                            {!Data.feedback_detail || Data.feedback_detail === 'null' || Data.feedback_detail === '' ? (
                                                                                                <tr>
                                                                                                    <td className="mb-5 mr-5 table-cell">Select Reason</td>
                                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                                        <select
                                                                                                            id="ctnSelect1"
                                                                                                            className="form-select text-white-dark"
                                                                                                            onChange={(e) => {
                                                                                                                const selectedValue = e.target.value; // Selected feedback ID
                                                                                                                setSelectedFeedbackDetails(selectedValue); // Update state
                                                                                                                issues(selectedValue); // Optionally call a function
                                                                                                            }}
                                                                                                            required
                                                                                                        >
                                                                                                            <option value="">--Select One--</option>
                                                                                                            {feedbackDetails.map((feedback, index) => (
                                                                                                                <option key={index} value={feedback.id}>
                                                                                                                    {feedback.feedback_detail}
                                                                                                                </option>
                                                                                                            ))}
                                                                                                        </select>
                                                                                                    </td>
                                                                                                </tr>
                                                                                            ) : (
                                                                                                <tr>
                                                                                                    <td className="mb-5 mr-5 table-cell">Reason</td>
                                                                                                    <td className="mb-5 mr-5 table-cell">{Data.feedback_detail}</td>
                                                                                                </tr>
                                                                                            )}
                                                                                        </>
                                                                                    )}
                                                                                </tbody>
                                                                            </table>
                                                                            {(Data.issue_types == null || Data.feedback_comment == null || Data.rating == null) && (
                                                                                <div className="button-center item-center">
                                                                                    <button type="button" className="btn btn-primary mt-2" onClick={handlesubmit}>
                                                                                        Submit Feedback
                                                                                    </button>
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className=" md:col-span-8 py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5">
                                                        <div className=" Height-adjustments w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none">
                                                            {Data.duty_slip ? (
                                                                <>
                                                                    {isFileAvailable === null ? (
                                                                        <img src="/assets/images/ticketnotfound.png" alt="File not available" className="w-full h-full" />
                                                                    ) : isFileAvailable ? (
                                                                        <iframe className="w-full h-full" src={Data.duty_slip}></iframe>
                                                                    ) : (
                                                                        <img src="/assets/images/ticketnotfound.png" alt="File not available" className="w-full h-full" />
                                                                    )}
                                                                </>
                                                            ) : (
                                                                <img src="/assets/images/ticketnotfound.png" alt="File not available" className="w-full h-full" />
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                    </div>

                                    {rowData.status == 'Assigned' && rowData.is_invoice == 0 && (
                                        <div>
                                            {Data && (
                                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                                    <div>
                                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                                                    <div className="overflow-x-auto  table-bordered table-striped">
                                                                        <table className="w-full table-auto table-striped">
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Booking ID</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                                                </tr>

                                                                                {spoc_admin_id == '1' && (
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Booking Reason</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.booking_type}</td>
                                                                                    </tr>
                                                                                )}
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Booking Date | Time</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        {rowData.approved_date === '0000-00-00 00:00:00' || rowData.approved_date === null
                                                                                            ? 'NA'
                                                                                            : formatDate(rowData.approved_date)}
                                                                                    </td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                                                    <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Usage Type</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.tour_type_name}</td>
                                                                                </tr>
                                                                                {(Package === 'Local' || Package === 'Outstation') && (
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Taxi Type</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{rowData.taxi_type_name}</td>
                                                                                    </tr>
                                                                                )}
                                                                                {Package === 'Local' && (
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Package</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.rate_name}</td>
                                                                                    </tr>
                                                                                )}

                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">City</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                                                </tr>

                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Pickup Location</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.pickup_location}</td>
                                                                                </tr>
                                                                                {/* {Package === 'Outstation' &&( */}
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Drop Location</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.drop_location || 'NA'}</td>
                                                                                </tr>
                                                                                {/* )} */}
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Pickup Date | Time</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(rowData.pickup_datetime)}</td>
                                                                                </tr>

                                                                                {has_assessment_codes && (
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Assessment Code</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                                                    </tr>
                                                                                )}
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell"> Reason For Booking</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMMENTS</h5>
                                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className="w-full table-auto table-striped">
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Client Comment</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.comment_client || 'NA'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Cotrav Reply</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.taxivaxi_comment || 'NA'}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* // <div className=" grid-rows-2"> */}

                                                    <div>
                                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className="w-full table-auto table-striped">
                                                                            {Data && (
                                                                                <tbody>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Name</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Email</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                                    </tr>
                                                                                </tbody>
                                                                            )}
                                                                        </table>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        {has_auth_level && (
                                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                    <div className="py-7 px-6 cards-top-border">
                                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">APPROVER DETAILS</h5>
                                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                            <table className="w-full table-auto table-striped">
                                                                                <tbody>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Approver 1 </td>
                                                                                        <td className="mb-5 mr-5 table-cell">
                                                                                            {Data.approver1_name}( {Data.approver1_contact})
                                                                                        </td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Approver 2 </td>
                                                                                        <td className="mb-5 mr-5 table-cell">
                                                                                            {Data.approver2_name}( {Data.approver2_contact})
                                                                                        </td>
                                                                                    </tr>
                                                                                </tbody>
                                                                            </table>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )}
                                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                <div className="py-7 px-6 cards-top-border">
                                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">ASSIGNED VEHICLE DETAILS</h5>
                                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                        <table className="w-full table-auto table-striped">
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Assign Date | Time</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(rowData.assign_date)}</td>
                                                                                </tr>
                                                                                {Data && (
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell">Model Type</td>
                                                                                        <td className="mb-5 mr-5 table-cell">{Data.taxi_model_name_o}</td>
                                                                                    </tr>
                                                                                )}
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Registration Number</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.taxi_reg_no}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Driver Name</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.driver_name}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell">Driver Mobile </td>
                                                                                    <td className="mb-5 mr-5 table-cell">{rowData.driver_contact}</td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div>
                                                        {Data && (
                                                            <div className="py-4 px-6  md:py-6 md:px-5 lg:py-8 lg:px-5 ">
                                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                                    <div className="py-7 px-6 cards-top-border">
                                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                            <table className="w-full table-auto table-striped">
                                                                                <tbody>
                                                                                    {passengerData.map((passenger, index) => (
                                                                                        <React.Fragment key={index}>
                                                                                            <tr>
                                                                                                <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8">
                                                                                                    Passenger {index + 1}
                                                                                                </td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Employee Id</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_cid}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Name</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_name}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Email</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_email}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Contact Number</td>
                                                                                                <td className="mb-5 mr-5 table-cell">{passenger.people_contact}</td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell">Govt. ID Type | Number</td>
                                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                                    {passenger.id_proof_type || 'NA'} | {passenger.id_proof_no}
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
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Detail;
