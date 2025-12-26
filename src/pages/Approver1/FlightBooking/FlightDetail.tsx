import React, { Fragment } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../../store';
import { API_BASE_URL } from '../../API';
import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { setPageTitle } from '../../../store/themeConfigSlice';
import useAuth from '../../UseAuth';
import IconLoader from '../../../components/Icon/IconLoader';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowRight, faLock } from '@fortawesome/free-solid-svg-icons';
import Swal from 'sweetalert2';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '../../../components/Icon/IconX';
interface Passenger {
    people_cid: string;
    people_name: string;
    people_email: string;
    people_contact: string;
    id_proof_type: string;
    id_proof_no: string;
    id: string;
    budget: string;
    flight_eligibility: string;
    desigantion: string;
    // Add other properties if needed
}
interface FlightOption {
    carrier: any;
    duration: string;
    is_refundable: string;
    fare_details: any;
    no_of_stops: string;
    via: string;
    id: string;
    price: string;
    flight_no: string;
    airline_name: string;
    from_city: string;
    to_city: string;
    departure_time: string;
    arrival_time: string;
    return_date: string;
    is_approved: string;
    Faredetails?: FareDetail[];
    fares: FareDetail[];
    booking_id: string;
    flight_option_fare_id: string;
    is_approved_old: string;
    fare_type: string;
    isApproved: string;
}
interface FareDetail {
    fare_type: string;
    price: number;
    currency: string;
    class: string;
}
interface PackageData {
    status_auth_taxivaxi: string;
    spoc_comment: string;
    taxivaxi_reject_time: string;
    comment_taxivaxi: string;
    auth_reject_time: string;
    spoc_cancel_date: string;
    spoc_cancel_reason: string;
    created_type: string;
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
    journey_id: string;
    reference_no: string;
    booking_datetime: string;
    auth_accept_time: string;
    usage_type: string;
    from_city: string;
    to_city: string;
    flight_type: string;
    trip_type: string;
    seat_type: string;
    preferred_flight: string;
    status: string;
    employee_cancel_date: string;
    employee_cancel_reason: string;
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
}
interface InputState {
    Comment: string;
}
interface TravelPolicy {
    class_name: string;
    flight_trip_type: string;
    flight_eligibility: string;
    flight_budget: string;
    people_name: string;
}
const ActiveUnassignedFlightDetail: React.FC = () => {
    useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    var ParamId = useParams();
    const rowData = location.state?.rowData;
    const [passengerData, setPassengerData] = useState<Passenger[]>([]);
    const [Data, setData] = useState<PackageData>();
    const [modal3, setModal3] = useState(false);
    const [modal4, setModal4] = useState(false);
    const [selectedPassengers, setSelectedPassengers] = useState<{ name: string; boardingPass: string | null }[]>([]);
    const [policydata, setPolicyData] = useState<TravelPolicy[]>([]);
    const [returnFlight, setReturnFlight] = useState<any[]>([]); // Define state for return flight
    const [Flight, setFlight] = useState<any[]>([]); // Define state for return flight
    const [loading, setLoading] = useState(true);
    const [loading2, setloading2] = useState(false);
    const [loading3, setloading3] = useState(false); // State to track loading
    const access_token = localStorage.getItem('approver1_access_token');
    const has_assessment_codes = localStorage.getItem('approver1_has_assessment_codes') == '1';
    const [Ticket, setTicket] = useState<any[]>([]);
    const [departuredate, setdeparturedate] = useState('');
    const [reference, setReference] = useState('');
    const approver1_admin_id = localStorage.getItem('approver1_admin_id');
    const user_type = localStorage.getItem('userRole');
    const [Apierror, setApierror] = useState('');
    const [referenceno, setreferenceno] = useState('');
    const currentRole = localStorage.getItem('currentRole');
    const has_auth_level = localStorage.getItem('has_auth_level_after_options') ?? 0;
    const [sbtBooking, setSbtBooking] = useState('');
    const ticket_price = localStorage.getItem(`${currentRole}_ticket_price`);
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
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true); // Set loading state to true while fetching data
                if (access_token && user_type) {
                    const booking_id: any = ParamId.id;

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
                    const status = data.status;
                    const reference = data.reference_no;
                    setreferenceno(reference);
                    // console.log(status);

                    const bookings = responseData.response.BookingDetail.People;
                    const DD = data.departure_date;
                    setdeparturedate(DD);
                    // console.log(departuredate)
                    setData(data);
                    const Sbt = data.is_flight_options_available;
                    setSbtBooking(Sbt);
                    setPassengerData(bookings);
                    if (status === 'Assigned' || status === 'Invoice Created') {
                        const return_flight = data.ReturnFlights; // Assuming this comes from API response
                        setReturnFlight(return_flight);
                        const flights = data.Flights;
                        setFlight(flights);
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

        if (ParamId.id) {
            fetchData();
        }
    }, [ParamId.id]);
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
    const [acceptIds, setAcceptIds] = useState<string[]>([]);
    const [hiddenIds, setHiddenIds] = useState<string[]>([]);
    const [modal1, setModal1] = useState(false);
    const [bookingIds, setBookingIds] = useState<number[]>([]);
    const [modal6, setModal6] = useState(false);
    const [flightOptions, setFlightOptions] = useState<FlightOption[]>([]);

    const handleDetailsButtonClick = async (rowData: any) => {
        try {
            if (access_token) {
                const booking_id: any = ParamId.id;
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('booking_id', booking_id);

                const response = await fetch(`${API_BASE_URL}/flights/getCotravFlightOptions_new`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                if (!response.ok) throw new Error('Network response was not ok');

                const responseData = await response.json();
                const unapprovedData = responseData.data.unapprove_flight_option || [];
                const approvedData = responseData.data.approve_flight_option || [];

                // Add a marker field so UI knows which are approved
                const taggedUnapproved = unapprovedData.map((f: any) => ({
                    ...f,
                    isApproved: false,
                }));
                const taggedApproved = approvedData.map((f: any) => ({
                    ...f,
                    isApproved: true,
                }));

                // Merge both arrays
                const allFlightOptions = [...taggedUnapproved, ...taggedApproved];

                if (responseData.success === '1' && allFlightOptions.length > 0) {
                    setFlightOptions(allFlightOptions);
                    setModal6(true);
                } else {
                    Swal.fire({
                        icon: 'info',
                        title: 'No Flights Available',
                        text: 'No flight options are available for this booking.',
                        confirmButtonColor: '#3085d6',
                        confirmButtonText: 'Okay',
                        customClass: 'sweet-alerts',
                    });
                }
            }
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Something went wrong while fetching flight options.',
                confirmButtonColor: '#d33',
            });
            console.error('Error fetching data:', error);
        }
    };

    const [selectedFlights, setSelectedFlights] = useState<string[]>([]);
    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>, flight: any, index: number) => {
        const { checked } = e.target;
        // Create a unique identifier by combining flight ID with index
        const uniqueId = `${flight.id}-${index}`;

        setSelectedFlights((prev) => {
            if (checked && prev.length >= 2) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Limit Reached',
                    text: 'You can only select up to 2 flights.',
                    customClass: 'sweet-alerts',
                });
                return prev;
            }

            return checked
                ? [...prev, uniqueId] // Add unique ID
                : prev.filter((id) => id !== uniqueId);
        });
    };
    const handleApproveFlightSBT = async () => {
        try {
            if (access_token && selectedFlights.length > 0) {
                // Prepare the flight options data in the required format
                const flightOptionsData = selectedFlights.map((uniqueId) => {
                    const fareId = selectedFare[uniqueId]; // Get selected fare ID

                    return {
                        flight_fare_id: fareId, // Use the fare ID directly
                    };
                });

                // Get booking_id from the first selected flight
                const firstUniqueId = selectedFlights[0];
                const firstFlightIndex = parseInt(firstUniqueId.split('-')[1], 10);
                const booking_id = flightOptions[firstFlightIndex]?.booking_id || '';

                // Prepare the request body
                const requestBody = {
                    booking_id: booking_id,
                    flight_options: flightOptionsData,
                };

                console.log('Request payload:', requestBody); // For debugging

                const confirmation = await Swal.fire({
                    title: 'Approve Options',
                    html: `<span style="color: green;">Are you sure you want to approve these flight options?</span>`,
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    // Show loading state
                    Swal.fire({
                        title: 'Processing...',
                        text: 'Please wait while we approve your flight options',
                        allowOutsideClick: false,
                        didOpen: () => {
                            Swal.showLoading();
                        },
                    });

                    const response = await fetch(`${API_BASE_URL}/flights/approveFlightOptions_new`, {
                        method: 'POST',
                        headers: {
                            Origin: '*',
                            'Access-Control-Request-Method': 'POST',
                        },
                        body: JSON.stringify(requestBody),
                    });

                    const data = await response.json();

                    if (response.ok && data.success === '1') {
                        Swal.fire({
                            title: 'Options Approved',
                            html: `<span style="color: green;">The options have been successfully approved</span>`,
                            icon: 'success',
                            customClass: 'sweet-alerts',
                        });
                        setModal6(false);
                        // Optionally refresh your data here
                    } else {
                        Swal.fire({
                            title: 'Something Went Wrong',
                            text: data.message || 'Please Try Later',
                            icon: 'error',
                            customClass: 'sweet-alerts',
                        });
                    }
                }
            } else {
                Swal.fire({
                    title: 'No Selection',
                    text: 'Please select at least one flight option to approve',
                    icon: 'warning',
                    customClass: 'sweet-alerts',
                });
            }
        } catch (error) {
            Swal.fire({
                title: 'Error',
                text: 'An error occurred while processing your request. Please try again later.',
                icon: 'error',
            });
            console.error('Error approving flight options:', error);
        }
    };
    useEffect(() => {
        if (!modal6) {
            // Reset selections when modal closes
            setSelectedFlights([]);
            setSelectedFare({});
        }
    }, [modal6]);
    const [selectedFare, setSelectedFare] = useState<{ [flightId: string]: string }>({});

    const handleFareCheckboxChange = (flightId: string, fareId: string) => {
        setSelectedFare((prev) => ({
            ...prev,
            [flightId]: fareId, // store unique fareId per flight
        }));
    };
    const Approve = async () => {
        try {
            if (access_token) {
                const id: any = ParamId.id;
                const formData = new URLSearchParams();
                const send_sms = '1';
                const send_email = '1';
                formData.append('access_token', access_token);
                formData.append('booking_id', id);
                formData.append('send_sms', send_sms);
                formData.append('send_email', send_email);
                // console.log('Form Data:', formData.toString());
                const confirmation = await Swal.fire({
                    title: 'Approve Booking',
                    // text: 'Are You Sure You Want To Approve Bus Booking',
                    html: `<span style="color: green;">Are you sure you want to approve this flight booking?</span><br/><span style="color:blue;">Booking ID: ${referenceno}</span>`,
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    setloading2(true);
                    const response = await fetch(`${API_BASE_URL}/flights/acceptAuthoneFlightBooking`, {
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
                    setloading2(false);
                    if (response.ok && data.success === '1') {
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
            setloading2(false);
            // console.error('Error fetching additional data:', error);
        }
    };
    const Reject = async () => {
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
                const id: any = ParamId.id;

                const formData = new URLSearchParams();
                const send_sms = '1';
                const send_email = '1';
                formData.append('access_token', access_token);
                formData.append('booking_id', id);
                formData.append('send_sms', send_sms);
                formData.append('send_email', send_email);
                formData.append('reason_cancel', InputValues.Comment);
                // console.log('Form Data:', formData.toString());
                const confirmation = await Swal.fire({
                    title: 'Reject Booking',
                    html: `<span style="color: red;">Are you sure you want to reject this flight booking?</span><br/><strong>Booking ID: ${referenceno}</strong>`,
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    setloading3(true);
                    const response = await fetch(
                        `${API_BASE_URL}/flights/rejectAuthoneFlightBooking
`,
                        {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: formData.toString(),
                        }
                    );

                    const data = await response.json();
                    setloading3(false);
                    if (response.ok && data.success === '1') {
                        Swal.fire({
                            title: 'Booking Rejected',
                            html: `<span style="color: red;">The booking has been successfully rejected</span><br/><strong>Booking ID: ${referenceno}</strong>`,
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

                        // navigate('/Spoc/Bus');
                    } else {
                        const message = data.error;
                        // setloading3(false);
                        // Handle error or display error message
                        Swal.fire({
                            title: 'Something Went Wrong',
                            text: message,
                            icon: 'error',
                            customClass: 'sweet-alerts',
                        });
                    }
                }
            }
        } catch (error) {
            setloading3(false);
            // console.error('Error fetching additional data:', error);
        }
    };

    const renderNavigationButtons = () => {
        const data = bookingIds.length - 1;

        const journeyDate = new Date(departuredate);
        // console.log(journeyDate);
        const currentDate = new Date();

        // console.log(rowData.date_of_journey);
        // Check if the journey date is greater than or equal to the current date
        const isJourneyDateValid = journeyDate >= currentDate;
        return (
            isJourneyDateValid && (
                <div className="flex justify-center gap-2">
                    {Data && (
                        <>
                            {Data.status === 'Pending for Approval' && Data.journey_id == '0' && (
                                <>
                                    {has_auth_level === '1' ? (
                                        sbtBooking === '1' ? (
                                            <button type="submit" className="btn btn-outline-success" onClick={handleDetailsButtonClick}>
                                                Approve
                                            </button>
                                        ) : null
                                    ) : (
                                        <button type="submit" className="btn btn-outline-success" onClick={Approve}>
                                            Approve
                                        </button>
                                    )}

                                    <button type="submit" className="btn btn-outline-danger" onClick={() => setModal1(true)}>
                                        Reject
                                    </button>
                                </>
                            )}

                            {Data.status == 'Approved' && Data.status_auth_taxivaxi == '0' && Data.journey_id == '0' && (
                                <>
                                    <button type="submit" className="btn btn-outline-danger" onClick={() => setModal1(true)}>
                                        Reject
                                    </button>
                                </>
                            )}
                            {/* {Data.booking_status == 'Rejected By Approver' && Data.status_auth_taxivaxi == '0' &&(
                    <>
                       <button type='submit' className='btn btn-outline-success' onClick={Approve}>
                             Approve
                        </button>
                     </>
                    )} */}
                        </>
                    )}
                </div>
            )
        );
    };
    const [InputValues, setInputValues] = useState<InputState>({
        Comment: '',
    });
    const handleInputChange = (field: string, value: any) => {
        setInputValues((prevValues: any) => ({ ...prevValues, [field]: value }));
    };

    const handleClear = () => {
        setSelectedFlights([]);
        setSelectedFare({});
        setModal6(false);
        setModal4(false);
        setModal3(false);
        setModal1(false);
        setInputValues({
            Comment: '',
        });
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
            case 'Cancelled':
            case 'Cancelled By SPOC':
            case 'Rejected | Approver':
            case 'Cancelled By Employee':
                return 'text-red-500'; // red color class
            default:
                return 'text-black'; // default color
        }
    };
    const Apierrorpage = () => {
        navigate(`/Approver_1/Flight`);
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

    useEffect(() => {
        const TravelPolicy = async () => {
            try {
                const formData = new URLSearchParams();
                const id: any = ParamId.id;
                formData.append('booking_id', id);

                const response = await fetch(`${API_BASE_URL}/policies/getFlightAllBudgetPolicyByBooking`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const responseData = await response.json();
                const Data = responseData.response.Policies;
                setPolicyData(Data);
                //   console.log(Data);
            } catch { }
        };
        if (ParamId) {
            TravelPolicy();
        }
    }, [ParamId]);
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

            <div className="mb-5">
                <Transition appear show={modal6} as={Fragment}>
                    <Dialog as="div" open={modal6} onClose={() => setModal6(false)}>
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-5xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                            <div className="text-sm font-bold">Flight Options</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => setModal6(false)}>
                                                <IconX />
                                            </button>
                                        </div>

                                        <div className="p-3 pt-2 space-y-5">
                                            <div className="overflow-x-auto">
                                                <table className="table-auto w-full border-collapse border border-gray-300">
                                                    {/* Table Header */}
                                                    <thead>
                                                        <tr className="theme_color-200" style={{ fontSize: '12px' }}>
                                                            <th className="border border-gray-300 theme_color text-white px-1 py-1">Select</th>
                                                            <th className="border border-gray-300 theme_color text-white px-2 py-2">Flight Name</th>
                                                            <th className="border border-gray-300 theme_color text-white px-2 py-2">Flight Type</th>
                                                            <th className="border border-gray-300 theme_color text-white px-2 py-2">Departure</th>
                                                            <th className="border border-gray-300 theme_color text-white px-2 py-2">Arrival</th>
                                                            <th className="border border-gray-300 theme_color text-white px-2 py-2">Via</th>
                                                            <th className="border border-gray-300 theme_color text-white px-2 py-2">Duration</th>
                                                            <th className="border border-gray-300 theme_color text-white px-2 py-2">Total Price</th>
                                                            <th className="border border-gray-300 theme_color text-white px-2 py-2">Status</th>
                                                        </tr>
                                                    </thead>
                                                    {/* Table Body */}
                                                    <tbody>
                                                        {(() => {
                                                            // Group flights by flight number and departure time
                                                            const flightGroups = new Map();

                                                            flightOptions.forEach((flight, index) => {
                                                                const key = `${flight.flight_no}-${flight.departure_time}-${flight.isApproved ? 'approved' : 'unapproved'}`;
                                                                if (!flightGroups.has(key)) {
                                                                    flightGroups.set(key, []);
                                                                }
                                                                flightGroups.get(key).push({ ...flight, originalIndex: index });
                                                            });

                                                            // Render each flight group
                                                            return Array.from(flightGroups.entries()).map(([key, flightsInGroup], groupIndex) => {
                                                                const firstFlight = flightsInGroup[0];
                                                                const uniqueFlightId = `${firstFlight.id}-${groupIndex}`;

                                                                // Check if this flight is approved - use the isApproved field we added
                                                                const isApproved =
                                                                    firstFlight.isApproved || firstFlight.is_approved_old === '1' || firstFlight.flight_option_fare_id || firstFlight.fare_type;

                                                                // Combine all fares from all flights in this group and remove duplicates
                                                                const allFares = flightsInGroup.flatMap((flight: any) => {
                                                                    if (flight.fares && flight.fares.length > 0) {
                                                                        return flight.fares;
                                                                    }
                                                                    // For approved flights without fares array, create a fare object from the flight data
                                                                    if (isApproved && !flight.fares) {
                                                                        return [
                                                                            {
                                                                                flight_option_fare_id: flight.flight_option_fare_id,
                                                                                fare_type: flight.fare_type,
                                                                                price: flight.price,
                                                                                source: flight.source,
                                                                                // is_approved: "1"
                                                                            },
                                                                        ];
                                                                    }
                                                                    return [];
                                                                });

                                                                // Remove duplicate fares based on flight_option_fare_id
                                                                const uniqueFares = allFares.reduce((acc: any[], fare: any) => {
                                                                    if (!acc.some((f) => f.flight_option_fare_id === fare.flight_option_fare_id)) {
                                                                        acc.push(fare);
                                                                    }
                                                                    return acc;
                                                                }, []);

                                                                return (
                                                                    <React.Fragment key={uniqueFlightId}>
                                                                        <tr className="hover:bg-gray-50">
                                                                            <td className="border border-gray-300 text-xs px-2 py-2 align-center">
                                                                                {!isApproved ? (
                                                                                    <input
                                                                                        type="checkbox"
                                                                                        value={uniqueFlightId}
                                                                                        onChange={(e) => handleCheckboxChange(e, firstFlight, groupIndex)}
                                                                                        disabled={selectedFlights.length >= 2 && !selectedFlights.includes(uniqueFlightId)}
                                                                                        className="form-checkbox h-4 w-4 text-blue-600"
                                                                                    />
                                                                                ) : (
                                                                                    <span className="text-green-600">✓</span>
                                                                                )}
                                                                            </td>
                                                                            <td className="border border-gray-300 text-xs px-2 py-2 align-justify">
                                                                                <div className="flex items-center">
                                                                                    <div className="flex flex-col items-start mr-2">
                                                                                        {Array.from(new Set(firstFlight.carrier.split(',').map((carrier: string) => carrier.trim()))).map(
                                                                                            (carrier, index) => (
                                                                                                <img
                                                                                                    key={index}
                                                                                                    src={`https://devapi.taxivaxi.com/airline_logo_images/${carrier}.png`}
                                                                                                    alt={firstFlight.airline_name}
                                                                                                    className="w-8 h-6 mb-1"
                                                                                                />
                                                                                            )
                                                                                        )}
                                                                                    </div>
                                                                                    <div className="ml-2">
                                                                                        {firstFlight.flight_no} <br />
                                                                                        {firstFlight.airline_name}
                                                                                        {/* {isApproved && <span className="text-green-600 text-xs block">✓ Approved</span>} */}
                                                                                    </div>
                                                                                </div>
                                                                            </td>
                                                                            <td className="border border-gray-300 text-xs px-2 py-2 text-center font-semibold">
                                                                                {firstFlight.onward_flight_req_id ? (
                                                                                    <span className="text-blue-600">Return</span>
                                                                                ) : (
                                                                                    <span className="text-green-600">Onward</span>
                                                                                )}
                                                                            </td>
                                                                            <td className="border border-gray-300 text-xs px-2 py-2 align-justify">
                                                                                {formatDate(firstFlight.departure_time)}
                                                                                <br />
                                                                                <p className="text-gray-600">{firstFlight.from_city}</p>
                                                                            </td>
                                                                            <td className="border border-gray-300 text-xs px-2 py-2 align-justify">
                                                                                {formatDate(firstFlight.arrival_time)}
                                                                                <br />
                                                                                <p className="text-gray-600">{firstFlight.to_city}</p>
                                                                            </td>
                                                                            <td className="border border-gray-300 text-xs px-2 py-2 align-justify">{firstFlight.via}</td>
                                                                            <td className="border border-gray-300 text-xs px-2 py-2 align-justify">{firstFlight.duration}</td>
                                                                            <td className="border border-gray-300 text-xs px-2 py-2 align-justify">
                                                                                {uniqueFares.length > 0 ? (
                                                                                    uniqueFares.map((fare: any) => (
                                                                                        <div key={fare.flight_option_fare_id} className="mb-1 flex items-center gap-2">
                                                                                            {!isApproved ? (
                                                                                                <input
                                                                                                    type="radio"
                                                                                                    name={`fare-${uniqueFlightId}`}
                                                                                                    value={fare.flight_option_fare_id}
                                                                                                    checked={selectedFare[uniqueFlightId] === fare.flight_option_fare_id}
                                                                                                    onChange={() => handleFareCheckboxChange(uniqueFlightId, fare.flight_option_fare_id)}
                                                                                                    className="form-radio h-4 w-4 text-blue-600"
                                                                                                    disabled={!selectedFlights.includes(uniqueFlightId)}
                                                                                                />
                                                                                            ) : (
                                                                                                <span className="text-green-600"></span>
                                                                                            )}
                                                                                            <div>
                                                                                                <p className="font-semibold">
                                                                                                    {fare.price} <br />
                                                                                                </p>
                                                                                                <p className="text-gray-600">
                                                                                                    {fare.fare_type} <br />
                                                                                                    {firstFlight.is_refundable === '0' ? 'Not Refundable' : 'Refundable'}
                                                                                                    <br />
                                                                                                    {fare.source && `Source: ${fare.source}`}
                                                                                                    {fare.is_approved === '1' && <span className="text-green-600 block">✓ Approved</span>}
                                                                                                </p>
                                                                                            </div>
                                                                                        </div>
                                                                                    ))
                                                                                ) : isApproved ? (
                                                                                    <div>
                                                                                        {firstFlight.price} <br />
                                                                                        <p className="text-gray-600">
                                                                                            {firstFlight.fare_type} <br />
                                                                                            {firstFlight.is_refundable === '0' ? 'Not Refundable' : 'Refundable'}
                                                                                            {firstFlight.source && ` • Source: ${firstFlight.source}`}
                                                                                        </p>
                                                                                    </div>
                                                                                ) : (
                                                                                    <p className="text-gray-500">No fares available</p>
                                                                                )}
                                                                            </td>
                                                                            <td className="border border-gray-300 text-xs px-2 py-2 align-justify">
                                                                                {isApproved ? (
                                                                                    <span className="text-green-600 font-bold">Approved</span>
                                                                                ) : (
                                                                                    <span className="text-orange-600">Pending</span>
                                                                                )}
                                                                            </td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td colSpan={8} className="p-1 bg-gray-100"></td>
                                                                        </tr>
                                                                    </React.Fragment>
                                                                );
                                                            });
                                                        })()}
                                                    </tbody>
                                                </table>
                                            </div>

                                            <div className="mt-8 flex items-center justify-end">
                                                <button className="btn btn-success" onClick={() => handleApproveFlightSBT()}>
                                                    Approve Selected Flights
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
                                            <div className="flex sm:flex-row flex-col">
                                                <label htmlFor="horizontalAssessmentCode" className="mb-0 sm:w-1/2 sm:ltr:mr-2 rtl:ml-2">
                                                    Rejection Reason
                                                </label>
                                                <textarea
                                                    id="horizontalAssessmentCode"
                                                    // type="text"
                                                    placeholder="Enter Rejection Reason"
                                                    value={InputValues.Comment}
                                                    onChange={(e) => handleInputChange('Comment', e.target.value)}
                                                    className="textarea"
                                                    required
                                                />
                                            </div>

                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-danger test2" onClick={() => handleClear()}>
                                                    Close
                                                </button>
                                                <button type="submit" className="btn btn-primary test2 ltr:ml-4 rtl:mr-4" onClick={() => Reject()}>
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

            {renderNavigationButtons()}

            {loading ? ( // Display loader if loading state is true
                <div className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-white bg-opacity-70">
                    <div className="theme loader mb-4">
                        <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                    </div>
                </div>
            ) : (
                <div>
                    {Data && (
                        <div className=" ">
                            <div className=" align-right">
                                <div className="ml-6">
                                    <button onClick={copyToClipboard} className="btn button_color test2  btn-success">
                                        Copy To Clipboard
                                    </button>
                                    <div className="pl-7">{copied && <span className="text-green-500 text-xs">Copied !</span>}</div>
                                </div>
                            </div>
                            {Data.status == 'Approved' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                        <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                                <td className="mb-5 mr-5 table-cell">{Data.preferred_flight}</td>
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
                                                            {/* <tr>
                                                <td className="mb-5 mr-5 table-cell">Booking Status</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.status}</td>
                                            </tr> */}
                                                            {has_assessment_codes ? (
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Assessment Code</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === '' ? 'NA' : Data.assessment_code}
                                                                    </td>
                                                                </tr>
                                                            ) : (
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === '' ? 'NA' : Data.assessment_code}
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
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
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
                                                    <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Maximum Budget</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.flight_budget || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.flight_trip_type}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Class Allowed</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.class_name}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {Data.status == 'Cancelled By SPOC' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                        <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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

                                                                {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell title">Booking Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.booking_email ? rowData.booking_email : <span style={{ color: 'red' }}>Email not attached</span>}
                                                            </td>
                                                        </tr> */}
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
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_flight}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Departure Date</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.departure_date)}</td>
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
                                            <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                    <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Maximum Budget</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.flight_budget || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.flight_trip_type}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Class Allowed</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.class_name}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {Data.status == 'Cancelled By Employee' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                        <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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

                                                                {/* <tr>
                                                            <td className="mb-5 mr-5 table-cell title">Booking Email</td>
                                                            <td className="mb-5 mr-5 table-cell">
                                                                {rowData.booking_email ? rowData.booking_email : <span style={{ color: 'red' }}>Email not attached</span>}
                                                            </td>
                                                        </tr> */}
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
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_flight}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Departure Date</td>
                                                                    <td className="mb-5 mr-5 table-cell">{formatDate(Data.departure_date)}</td>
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
                                            <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                    <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Maximum Budget</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.flight_budget || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.flight_trip_type}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Class Allowed</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.class_name}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {Data.status == 'Rejected By Approver' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                        <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                                <td className="mb-5 mr-5 table-cell">{Data.preferred_flight}</td>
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
                                                                        {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === '' ? 'NA' : Data.assessment_code}
                                                                    </td>
                                                                </tr>
                                                            ) : (
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === '' ? 'NA' : Data.assessment_code}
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
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                                            <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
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
                                                    <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Maximum Budget</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.flight_budget || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.flight_trip_type}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Class Allowed</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.class_name}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {Data.status == 'Invoice Created' && Data.invoice_status_str !== 'Billed' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_flight}</td>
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
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                        <div className="py-7 px-6 cards-top-border">
                                                            <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">SPOC DETAILS</h5>
                                                            <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                                <table className=" w-full table-auto table-striped">
                                                                    <tbody>
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Name </td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.user_name}</td>
                                                                        </tr>
                                                                        {Data && (
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title "> Email</td>
                                                                                <td className="mb-5 mr-5 table-cell">{Data.user_email}</td>
                                                                            </tr>
                                                                        )}
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Contact</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.user_contact}</td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMMENTS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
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
                                    <div className=" grid-rows-3">
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                                                    <td className="mb-5 mr-5 table-cell">{flight.arrival_datetime ? formatDate(flight.arrival_datetime) : 'N/A'}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td className="mb-5 mr-5 table-cell title">Departure Date | Time</td>
                                                                                    <td className="mb-5 mr-5 table-cell">
                                                                                        {flight.departure_datetime ? formatDate(flight.departure_datetime) : 'N/A'}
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
                                                                                                {flight.arrival_datetime ? formatDate(flight.arrival_datetime) : 'N/A'}
                                                                                            </td>
                                                                                        </tr>
                                                                                        <tr>
                                                                                            <td className="mb-5 mr-5 table-cell title">Departure Date | Time</td>
                                                                                            <td className="mb-5 mr-5 table-cell">
                                                                                                {flight.departure_datetime ? formatDate(flight.departure_datetime) : 'N/A'}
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
                                                                                    <th colSpan={2} className=" p-2 ">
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
                                            <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-5 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMPANY BILLING DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className="w-full table-auto table-striped">
                                                            {Data && (
                                                                <tbody>
                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Invoice Date | Time</td>
                                                                        <td className="mb-5 mr-5 table-cell">{formatDate(Data.created)}</td>
                                                                    </tr>
                                                                    {Data && (
                                                                        <tr>
                                                                            <td className="mb-5 mr-5 table-cell title">Ticket Price</td>
                                                                            <td className="mb-5 mr-5 table-cell">{Data.total}</td>
                                                                        </tr>
                                                                    )}
                                                                    <tr>
                                                <td className="mb-5 mr-5 table-cell">Management Fees</td>
                                                <td className="mb-5 mr-5 table-cell">{Data.taxivaxi_charge}</td>
                                            </tr>

                                                                    <tr>
                                                                        <td className="mb-5 mr-5 table-cell title">Voucher</td>
                                                                        <td className="mb-5 mr-5 table-cell title">
                                                                            <a href={Data.voucher} target="blank" style={{ color: 'blue' }}>
                                                                                {' '}
                                                                                Click To Open
                                                                            </a>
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
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Maximum Budget</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.flight_budget || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.flight_trip_type}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Class Allowed</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.class_name}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid-rows-2">
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                                            <td className="mb-5 mr-5 table-cell title">Designation</td>
                                                                            <td className="mb-5 mr-5 table-cell">{passenger.desigantion || 'NA'}</td>
                                                                        </tr>

                                                                        {/* Find the matching ticket for this passenger */}
                                                                        {Array.isArray(Ticket) &&
                                                                            Ticket.filter((ticket) => ticket.people_id === passenger.id).map((ticket, ticketIndex) => (
                                                                                <tr key={ticketIndex}>
                                                                                    <td className="mb-5 mr-5 table-cell title">Ticket Number</td>
                                                                                    <td className="mb-5 mr-5 table-cell">{ticket.ticket_no}</td>
                                                                                </tr>
                                                                            ))}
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

                            {Data.status == 'Assigned' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                                    <td className="mb-5 mr-5 table-cell">{Data.preferred_flight}</td>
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
                                                <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                                    <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                    </div>
                                    <div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">ASSIGNED FLIGHT DETAILS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className=" w-full table-auto table-striped">
                                                            <tbody>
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
                                                                                            {flight.arrival_datetime ? formatDate(flight.arrival_datetime) : 'N/A'}
                                                                                        </td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td className="mb-5 mr-5 table-cell title">Departure Date | Time</td>
                                                                                        <td className="mb-5 mr-5 table-cell">
                                                                                            {flight.departure_datetime ? formatDate(flight.departure_datetime) : 'N/A'}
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
                                                                                                    {flight.arrival_datetime ? formatDate(flight.arrival_datetime) : 'N/A'}
                                                                                                </td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td className="mb-5 mr-5 table-cell title">Departure Date | Time</td>
                                                                                                <td className="mb-5 mr-5 table-cell">
                                                                                                    {flight.departure_datetime ? formatDate(flight.departure_datetime) : 'N/A'}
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
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Maximum Budget</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.flight_budget || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.flight_trip_type}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Class Allowed</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.class_name}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">COMMENTS</h5>
                                                    <div className=" overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        <table className=" w-full table-auto table-striped">
                                                            <tbody>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Client Comment</td>
                                                                    <td className="mb-5 mr-5 table-cell">{Data.comment_client || 'NA'}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title ">Vendor Reply</td>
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
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">PASSENGER DETAILS</h5>
                                                    <div className="  overflow-x-auto whitespace-nowrap table-bordered table-striped">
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

                                                                        {/* Find the matching ticket for this passenger */}
                                                                        {Ticket.filter((ticket) => ticket.people_id === passenger.id).map((ticket: any, ticketIndex: any) => (
                                                                            <tr key={ticketIndex}>
                                                                                <td className="mb-5 mr-5 table-cell title">Ticket Number</td>
                                                                                <td className="mb-5 mr-5 table-cell">{ticket.ticket_no}</td>
                                                                            </tr>
                                                                        ))}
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
                            {(Data.status == 'Rejected By Vendor' || Data.status == 'Rejected By Cotrav') && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                        <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                                <td className="mb-5 mr-5 table-cell">{Data.preferred_flight}</td>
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
                                                                        {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === '' ? 'NA' : Data.assessment_code}
                                                                    </td>
                                                                </tr>
                                                            ) : (
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === '' ? 'NA' : Data.assessment_code}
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
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                    <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Maximum Budget</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.flight_budget || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.flight_trip_type}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Class Allowed</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.class_name}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {(Data.status == 'Accepted By Vendor' || Data.status == 'Accepted By Cotrav') && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                        <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                                <td className="mb-5 mr-5 table-cell">{Data.preferred_flight}</td>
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
                                                                        {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === '' ? 'NA' : Data.assessment_code}
                                                                    </td>
                                                                </tr>
                                                            ) : (
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === '' ? 'NA' : Data.assessment_code}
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
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                    <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Maximum Budget</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.flight_budget || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.flight_trip_type}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Class Allowed</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.class_name}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {Data.status == 'Pending for Approval' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3">
                                    <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                        <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                                <td className="mb-5 mr-5 table-cell">{Data.preferred_flight}</td>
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
                                                                        {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === '' ? 'NA' : Data.assessment_code}
                                                                    </td>
                                                                </tr>
                                                            ) : (
                                                                <tr>
                                                                    <td className="mb-5 mr-5 table-cell title">Project Code</td>
                                                                    <td className="mb-5 mr-5 table-cell">
                                                                        {Data.assessment_code === null || Data.assessment_code === 'NA' || Data.assessment_code === '' ? 'NA' : Data.assessment_code}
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
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                                    <div className="w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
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
                                        <div className="py-4 px-6  md:py-6 md:px-5 lg:py-4 lg:px-5 ">
                                            <div className=" w-full bg-white card_shadow  rounded border border-white-light dark:border-[#1b2e4b] dark:bg-[#191e3a] dark:shadow-none ">
                                                <div className="py-7 px-6 cards-top-border">
                                                    <h5 className="theme text-[#3b3f5c] text-sm  mb-4 dark:text-white-light">TRAVEL POLICY</h5>
                                                    <div className="overflow-x-auto whitespace-nowrap table-bordered table-striped">
                                                        {policydata.length > 0 ? (
                                                            <table className="w-full table-auto table-striped">
                                                                {policydata.map((policy, index) => (
                                                                    <React.Fragment key={index}>
                                                                        <tbody>
                                                                            <tr>
                                                                                <th colSpan={2} className=" nav-color2 p-2 ">
                                                                                    Passenger {index + 1}
                                                                                </th>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Employee Name</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.people_name}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Maximum Budget</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.flight_budget || 'NA'}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Eligibility</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.flight_trip_type}</td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td className="mb-5 mr-5 table-cell title">Class Allowed</td>
                                                                                <td className="mb-5 mr-5 table-cell">{policy.class_name}</td>
                                                                            </tr>
                                                                        </tbody>
                                                                    </React.Fragment>
                                                                ))}
                                                            </table>
                                                        ) : (
                                                            <table>
                                                                <tbody>
                                                                    <tr>
                                                                        <td colSpan={2} className="mb-5 mr-5 table-cell title">
                                                                            <center>Not covered under any travel policy</center>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        )}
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
            )}
        </div>
    );
};

export default ActiveUnassignedFlightDetail;
