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
}
interface InputState {
    Comment: string;
}

const Detail: React.FC = () => {
    useAuth();
    const location = useLocation();

    const { index, id } = location.state || {};
    // console.log(index);
    const [rowData, setRowData] = useState(location.state?.rowData);
    const [passengerData, setPassengerData] = useState<Passenger[]>([]);
    const [Data, setData] = useState<PackageData>();
    const access_token = localStorage.getItem('approver1_access_token');
    const [isuueType, setIssueType] = useState([]);
    const [rating, setRating] = useState(null);
    const [Comment, setComment] = useState('');

    const [status, setStatus] = useState('');
    const [invoice_id, setInvoice] = useState('');
    const [Package, setPackage] = useState('');
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true); // State to track loading
    const [modal1, setModal1] = useState(false);
    const has_assessment_codes = localStorage.getItem('approver1_has_assessment_codes') == '1';

    var paramsId = useParams(); // Destructure 'id' from the params

    const [InputValues, setInputValues] = useState<InputState>({
        Comment: '',
    });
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
    const [currentBookingIndex, setCurrentBookingIndex] = useState(index);
    const [fetchBookingId, setFetchBookingId] = useState<number | null>(null); // Change to single number
    const [bookingIds, setBookingIds] = useState<number[]>([]); // Explicitly specify type here
    const [Ticket, setTicket] = useState('');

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
                    // console.error('Error: Response data is not an array');
                }
            }
        } catch (error) {
            // console.error('Error fetching data');
        }
    };
    // console.log(bookingIds);

    const handleNextBooking = () => {
        if (currentBookingIndex < bookingIds.length - 1) {
            const nextIndex = currentBookingIndex + 1;
            setCurrentBookingIndex(nextIndex);
            // console.log(currentBookingIndex);
            setFetchBookingId(bookingIds[nextIndex]);
            navigate(`/Spoc/Taxi/Invoice/view/${bookingIds[nextIndex]}`, { state: { rowData } });
        }
    };
    // console.log('bookingid',fetchBookingId);

    const handlePreviousBooking = () => {
        if (currentBookingIndex > 0) {
            const prevIndex = currentBookingIndex - 1;
            setCurrentBookingIndex(prevIndex);
            // console.log(currentBookingIndex);
            setFetchBookingId(bookingIds[prevIndex]);
            navigate(`/Spoc/Taxi/Invoice/view/${bookingIds[prevIndex]}`, { state: { rowData } });
        }
    };
    const renderNavigationButtons = () => {
        const data = bookingIds.length - 1;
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

                <button type="submit" className="btn btn-outline-success" onClick={Approve}>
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
                    // console.log(data);
                    const Packages = data.tour_type_name;
                    setPackage(Packages);
                    const status = data.invoice_status;
                    const id = data.invoice_id;
                    const Billslip = data.duty_slip;
                    setTicket(Billslip);
                    const bookings = responseData.response.BookingDetail.People;
                    setStatus(status);
                    setInvoice(id);
                    setData(data);
                    // console.log(id)
                    setData(data);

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
    const [isFileAvailable, setIsFileAvailable] = useState(false);

    // useEffect(() => {
    //   if (!Ticket) {
    //       setIsFileAvailable(false); // If no duty_slip, mark as not available
    //       // setLoading(false);
    //       return;
    //     }
    //   // Check if the file is available
    //   const checkFile = async () => {
    //     try {
    //       const response = await fetch(`https://cors-anywhere.herokuapp.com/${Ticket}`, { method: 'HEAD' });
    //       if (response.ok) {
    //           setIsFileAvailable(true); // File exists
    //         } else {
    //         //   console.error("File not found. Status:", response.status); // Log status if not OK
    //           setIsFileAvailable(false); // File does not exist
    //         }
    //     } catch (error) {
    //       setIsFileAvailable(false);
    //     }
    //   };

    //   checkFile();
    // }, [Ticket]);

    const handlesubmit = async () => {
        try {
            if (access_token) {
                // const access_token = '9183df851e2d7d5ee6fe409d287d70d8';
                const booking_id = rowData.id;
                const user_type = 'spoc';
                //console.log(booking_id);
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('booking_id', booking_id);
                formData.append('user_type', user_type);
                formData.append('comment', Comment.toString());
                formData.append('issue_type', isuueType.toString());

                const confirmation = await Swal.fire({
                    title: 'Confirm To Submit',
                    text: 'Are you sure you want to submit the feedback form',

                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                });
                // console.log(formData.toString());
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

                if (responseData.ok) {
                    // If the API call is successful, display the success message
                    // Display success message
                    Swal.fire({
                        title: 'Booking Added',
                        text: 'The booking has been successfully Added.',
                        icon: 'success',
                    });
                } else {
                    // Handle other response status codes if needed
                    // For example, display an error message
                    Swal.fire({
                        icon: 'error',
                        title: 'Oops...',
                        text: 'Something went wrong!',
                        padding: '2em',
                        customClass: 'sweet-alerts',
                    });
                }
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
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
    const Approve = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('invoice_id', invoice_id);

                const confirmation = await Swal.fire({
                    title: 'Approve Booking',
                    // text: 'Are You Sure You Want To Approve This Taxi Booking',
                    html: '<span style="color: green;">Are you sure you want to approve this Taxi booking?</span>',
                    // icon: 'warning',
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

                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }

                    const data = await response.json();
                    if (response.ok && data.success === '1') {
                        window.location.reload();
                        // navigate('/Spoc/Taxi');
                    } else {
                        const message2 = data.error;
                        alert(message2);
                        //  navigate('/Spoc/Hotel', { state: { message2 } });
                    }
                }
            }
        } catch (error) {
            // console.error('Error fetching additional data:', error);
        }
    };
    const Reject = async () => {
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
                    text: 'Are You Sure You Want To Reject This Taxi Booking',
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
                        window.location.reload();
                        // navigate('/Spoc/Taxi');
                    } else {
                        const message2 = data.error;
                        alert(message2);
                        //  navigate('/Spoc/Hotel', { state: { message2 } });
                    }
                }
            }
        } catch (error) {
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
            case 'Accepted By TaxiVaxi':
                return 'text-blue-500'; // blue color class
            case 'Pending Approval':
            case 'Approved':
            case 'Pending for Approval':
                return 'text-orange-500'; // orange color class
            case 'Rejected By Approver':
            case 'Rejected By TaxiVaxi':
            case 'Cancelled':
            case 'Cancelled By SPOC':
                return 'text-red-500'; // red color class
            default:
                return 'text-black'; // default color
        }
    };
    return (
        <div className="panel">
            {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (
                <div className="flex flex-wrap justify-center ">
                    {Data && (
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                            <div className=" lg:grid-rows-2">
                                <div className="py-4 px-6">
                                    <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">BOOKING DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking ID:</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reference_no}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Date | Time :</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.booking_date)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Approval Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.approved_date ? formatDate(rowData.approved_date) : 'NA'}</td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Usage Type</td>
                                                            <td className="mb-5 mr-5 table-cell">{Data.tour_type_name} </td>
                                                        </tr>
                                                        {/* <tr>
                                         <td className="mb-5 mr-5 table-cell">Package</td>
                                         <td className="mb-5 mr-5 table-cell">{Data.rate_name} </td>
                                     </tr> */}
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
                                                            <td className="mb-5 mr-5 table-cell"> City</td>
                                                            <td className="mb-5 mr-5 table-cell">{Data.city}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Pickup Location</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.pickup_location}</td>
                                                        </tr>
                                                        {/* {Package ==='Outstation' &&( */}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Drop Location</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.drop_location}</td>
                                                        </tr>
                                                        {/* )} */}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Pickup Date | Time</td>
                                                            <td className="mb-5 mr-5 table-cell">{formatDate(rowData.pickup_datetime)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                            <td className={`mb-5 mr-5 table-cell ${getStatusClass(Data.booking_status)}`}>{Data.booking_status}</td>
                                                        </tr>
                                                        {has_assessment_codes && (
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Assessment Code</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.ass_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-5 mr-5 table-cell">Reason For Booking</td>
                                                            <td className="mb-5 mr-5 table-cell">{rowData.reason_booking}</td>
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
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    {Data && (
                                                        <tbody>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Name</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.user_name}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Contact</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.user_contact}</td>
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
                            </div>
                            <div>
                                <div className=" lg:grid-rows-3">
                                    {Data.invoice_status_str == 'Unbilled' && (
                                        <div>
                                            <div className="py-4 px-6">
                                                <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-5 px-6 cards-top-border">
                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Invoice Date</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.invoice_created)}</td>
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
                                                                        <td className="mb-5 mr-5 table-cell">Hours Done</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.hours_done}</td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Extra Hours</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.extra_hours}</td>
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
                                                                    {/* <tr>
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
                                             </tr> */}
                                                                    {/* <tr>
                                                 <td className="mb-5 mr-5 table-cell">Invoice Amount</td>
                                                 <td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
                                             </tr> */}
                                                                    {/* <tr>
                                                 <td className="mb-5 mr-5 table-cell">Approval / Booking Email</td>
                                                 <td className="mb-5 mr-5 table-cell" style={{color:'red'}}>No Email Attatchment</td>
                                             </tr> */}
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Duty Slip</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {isFileAvailable ? (
                                                                                <a href={rowData.duty_slip} target="blank" style={{ color: 'blue' }}>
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
                         </div> */}
                                            {/* </div> */}
                                            {/* </div> */}
                                        </div>
                                    )}
                                    {Data.invoice_status_str == 'Cleared by SPOC' && (
                                        <div>
                                            <div className="py-4 px-6">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Invoice Date</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.invoice_created)}</td>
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
                                             </tr> */}
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Duty Slip</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {isFileAvailable ? (
                                                                                <a href={rowData.duty_slip} target="blank" style={{ color: 'blue' }}>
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
                         </div> */}
                                            {/* </div> */}
                                            {/* </div> */}
                                        </div>
                                    )}
                                    {/* <div className="grid grid-rows-7"> */}
                                    {Data.invoice_status_str == 'Cleared for Billing' && (
                                        <>
                                            {' '}
                                            <div className="py-4 px-6">
                                                <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                    <div className="py-7 px-6 cards-top-border">
                                                        <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                        <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                            <table className="w-full table-auto table-striped">
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Invoice Date</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(rowData.invoice_created)}</td>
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
                                                                        <td className="mb-5 mr-5 table-cell">Hours Done</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.hours_done}</td>
                                                                    </tr>
                                                                    {/*                                                    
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
                                                     <tr >
                                                         <td className="mb-5 mr-5 table-cell">Others(Parking, Toll, etc)</td>
                                                         <td className="mb-5 mr-5 table-cell">{Data.extras}</td>
                                                     </tr>
                                                     <tr>
                                                         <td className="mb-5 mr-5 table-cell">Reimbursement Tax</td>
                                                         <td className="mb-5 mr-5 table-cell">{Data.tax}</td>
                                                     </tr>
                                                     <tr >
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
                                                     </tr> */}
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Invoice Amount</td>
                                                                        <td className="mb-5 mr-5 table-cell">{Data.sub_total}</td>
                                                                    </tr>
                                                                    {/* <tr>
                                                         <td className="mb-5 mr-5 table-cell">Approval / Booking Email</td>
                                                         <td className="mb-5 mr-5 table-cell">No Email Attatchment</td>
                                                     </tr> */}
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell">Duty Slip</td>
                                                                        <td className="mb-5 mr-5 table-cell">
                                                                            {isFileAvailable ? (
                                                                                <a href={rowData.duty_slip} target="blank" style={{ color: 'blue' }}>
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
                                        </>
                                    )}
                                    {Data.invoice_status_str == 'Corection Needed' && (
                                        <div className="py-4 px-6">
                                            <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-5 px-6 cards-top-border">
                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Invoice Date</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(rowData.invoice_created)}</td>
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
                                                                            <a href={rowData.duty_slip} target="blank" style={{ color: 'blue' }}>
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
                                        <div className="py-4 px-6">
                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Invoice Date</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(rowData.invoice_created)}</td>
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
                                                                            <a href={rowData.duty_slip} target="blank" style={{ color: 'blue' }}>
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
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.bill_reference_no}</td>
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
                                        <div className="py-4 px-6">
                                            <div className=" w-full h-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell">Invoice Date</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(rowData.invoice_created)}</td>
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
                                                                            <a href={rowData.duty_slip} target="blank" style={{ color: 'blue' }}>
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
                                                                    <td className="mb-5 mr-5 table-cell">{rowData.bill_reference_no}</td>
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

                                    <div className="py-4 px-6">
                                        <div className=" w-full bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                            <div className="py-7 px-6 cards-top-border">
                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">ASSIGNED TAXI DETAILS</h5>
                                                <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className="w-full table-auto table-striped">
                                                        <tbody>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Assign Date | Time</td>
                                                                <td className="mb-5 mr-5 table-cell">{formatDate(rowData.assign_date)}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Model Type</td>
                                                                <td className="mb-5 mr-5 table-cell">{Data.taxi_model_name_o}</td>
                                                            </tr>

                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Registeration Number</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.taxi_reg_no}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Driver Name</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.driver_name}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Driver Mobile</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.driver_contact}</td>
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
                                                <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">COMMENTS</h5>
                                                <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                    <table className=" w-full table-auto table-striped">
                                                        <tbody>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell ">Company Comment</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.comment_client}</td>
                                                            </tr>
                                                            <tr>
                                                                <td className="mb-5 mr-5 table-cell">Cotrav Reply</td>
                                                                <td className="mb-5 mr-5 table-cell">{rowData.comment_taxivaxi}</td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className=" lg:grid-rows-1 ">
                                <div className="py-4 px-6 gap">
                                    <div className=" w-full h-auto bg-white shadow-[4px_6px_10px_-3px_#bfc9d4] rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                        <div className="py-7 px-6 cards-top-border">
                                            <h5 className="text-[#3b3f5c] text-sm font-semibold mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                            <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                <table className="w-full table-auto table-striped">
                                                    <tbody>
                                                        {passengerData.map((passenger, index) => (
                                                            <React.Fragment key={index}>
                                                                <tr>
                                                                    <td colSpan={2} className="mb-5 mt-5 nav-color2 w-5 h-8" style={{ textAlign: 'center' }}>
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
                                                                        {passenger.id_proof_type} |{passenger.id_proof_no}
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
                    
                </div>
            )}
        </div>
    );
};

export default Detail;
