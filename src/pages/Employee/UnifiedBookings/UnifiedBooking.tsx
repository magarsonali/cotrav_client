import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import React, { Fragment, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { IRootState } from '../../../store';
import { API_BASE_URL } from '../../API';
import { Dialog, Tab, Transition } from '@headlessui/react';
import IconX from '../../../components/Icon/IconX';
import { allowedNodeEnvironmentFlags } from 'node:process';
import IconLoader from '../../../components/Icon/IconLoader';
import Swal from 'sweetalert2';
import { setPageTitle } from '../../../store/themeConfigSlice';
interface RowData {
    id: string;
    master_booking_id: string;
    remark: string;
    first_journey_date: string;
    ass_code: string;
    all_references: string;
    bookings: [];
    [key: string]: any;
}
interface BookingDetails {
    remark: string;
    master_booking_id: string;
}
interface AllBookingsDetails {
    module: string;
    from_city: string;
    to_city: string;
    departure_date: string;
    pickup_location: string;
    pickup_datetime: string;
    pickup_city: string;
    drop_city: string;
    date_of_journey: string;
    pickup_time_to: string;
    from_station: string;
    to_station: string;
    Location: string;
    arrival_datetime: string;
    dep_datetime: string;
    status: string;
    drop_location: string;
    status_company: string;
    status_company_color: string;
    reference_no: string;
}
interface InputState {
    reason: string;
}
const MasterBooking = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;
    const location = useLocation();
    useEffect(() => {
        dispatch(setPageTitle(' Trip Booking'));
    }, [dispatch]);
    const access_token = localStorage.getItem('employee_access_token');
    const [message, setMessage] = useState('');
    const [search, setSearch] = useState('');
    const [fadeOut, setFadeOut] = useState(false);
    const [loading, setloading] = useState(false);
    const [Cancelpreview, setCancelPreview] = useState(false);
    const [Detailpreview, setDetailpreview] = useState(false);
    const [modal3, setmodal3] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [MasterActiveBooking, setMasterActiveBooking] = useState<RowData[]>([]);
    const [MasterActiveBookingData, setMasterActiveBookingData] = useState<RowData[]>([]);
    const [MasterArchiveBooking, setMasterArchiveBooking] = useState<RowData[]>([]);
    const [MasterArchiveBookingData, setMasterArchiveBookingData] = useState<RowData[]>([]);
    const [Bookingdetails, setBookingdetails] = useState<BookingDetails>();
    const [AllBookingDetails, setAllBookingdetails] = useState<AllBookingsDetails[]>([]);
    const [selectedBookings, setSelectedBookings] = useState<any[]>([]);
    const [selectedMasterbooking, setSelectedMasterbooking] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'first_journey_date', direction: 'asc' });
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const { state } = location || {};
    const selectedIndex = state?.selectedIndex ?? 0;
    const currentRole = localStorage.getItem('currentRole');
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body['main color']);
        document.documentElement.style.setProperty('--variable--body--text2', themeColor.Body['textColor2']);
        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body['Hover-color']);
    }

    const [InputValues, setInputValues] = useState<InputState>({
        reason: '',
    });
    useEffect(() => {
        if (location.state && location.state.message) {
            setMessage(location.state.message);

            // Start the fade-out effect after 5 seconds
            const fadeTimer = setTimeout(() => {
                setFadeOut(true);

                // Remove the message from the state after fade-out animation
                const removeMessageTimer = setTimeout(() => {
                    setMessage('');
                    setFadeOut(false);
                    navigate(location.pathname, { replace: true, state: {} });
                }, 1000); // Delay to allow fade-out animation to complete

                return () => clearTimeout(removeMessageTimer);
            }, 5000);

            // Cleanup the timers on component unmount
            return () => clearTimeout(fadeTimer);
        }
    }, [location.state, navigate]);
    useEffect(() => {
        // Fetch data from API
        fecthActive();
    }, []);
    const fecthActive = async () => {
        try {
            setloading(true);
            if (access_token) {
                //const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/masterbookings/getAllActiveMasterBookings`, {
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
                const Bookings = data.Bookings;
                // const Bookingid=Bookings.bookings;
                // setBookingId(BookingId)
                // const AllBookings=Bookings.all_references[0];
                // console.log(BookingId);

                if (Array.isArray(Bookings)) {
                    setMasterActiveBooking(Bookings);
                    setMasterActiveBookingData(Bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
            setloading(false);
        } catch (error) {
            setloading(false);
            // console.error('Error fetching data');
        }
    };

    useEffect(() => {
        // Fetch data from API
        fectchArchive();
    }, []);
    const fectchArchive = async () => {
        try {
            setloading(true);
            if (access_token) {
                //const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/masterbookings/getAllArchievedMasterBookings`, {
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
                const Bookings = data.Bookings;
                // const Bookingid=Bookings.bookings;
                // setBookingId(BookingId)
                // const AllBookings=Bookings.all_references[0];
                // console.log(BookingId);

                if (Array.isArray(Bookings)) {
                    setMasterArchiveBooking(Bookings);
                    setMasterArchiveBookingData(Bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
            setloading(false);
        } catch (error) {
            setloading(false);
            // console.error('Error fetching data');
        }
    };
    useEffect(() => {
        const filtered = MasterActiveBooking.filter((record) => {
            const searchText = search.toLowerCase();
            return Object.values(record).some((value) => {
                if (value === null || value === undefined) return false;
                return String(value).toLowerCase().includes(searchText);
            });
        });

        const sorted = [...filtered].sort((a, b) => {
            const { columnAccessor, direction } = sortStatus;
            let aValue = a[columnAccessor];
            let bValue = b[columnAccessor];

            if (columnAccessor === 'first_journey_date') {
                aValue = new Date(aValue).getTime();
                bValue = new Date(bValue).getTime();
            }

            if (aValue < bValue) return direction === 'asc' ? -1 : 1;
            if (aValue > bValue) return direction === 'asc' ? 1 : -1;
            return 0;
        });

        const startIndex = (page - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        const paginated = sorted.slice(startIndex, endIndex);

        setMasterActiveBookingData(paginated);
    }, [MasterActiveBooking, search, sortStatus, page, pageSize]);
    useEffect(() => {
        const filtered = MasterArchiveBooking.filter((record) => {
            const searchText = search.toLowerCase();
            return Object.values(record).some((value) => {
                if (value === null || value === undefined) return false;
                return String(value).toLowerCase().includes(searchText);
            });
        });

        const sorted = [...filtered].sort((a, b) => {
            const { columnAccessor, direction } = sortStatus;
            let aValue = a[columnAccessor];
            let bValue = b[columnAccessor];

            if (columnAccessor === 'first_journey_date') {
                aValue = new Date(aValue).getTime();
                bValue = new Date(bValue).getTime();
            }

            if (aValue < bValue) return direction === 'asc' ? -1 : 1;
            if (aValue > bValue) return direction === 'asc' ? 1 : -1;
            return 0;
        });

        const startIndex = (page - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        const paginated = sorted.slice(startIndex, endIndex);

        setMasterArchiveBookingData(paginated);
    }, [MasterArchiveBooking, search, sortStatus, page, pageSize]);

    const handleDetail = async (rowdata: RowData) => {
        if (access_token) {
            //const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token
            const booking_id = rowdata.id;
            const user = 'Employee';
            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
            formData.append('master_booking_id', booking_id);
            formData.append('user', user);
            //console.log(JSON.stringify({ access_token, status }));
            const response = await fetch(`${API_BASE_URL}/masterbookings/getMasterBookingDetail`, {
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
            const Bookings = data.Bookings;
            const Alltravelplan = Bookings.bookings;
            setBookingdetails(Bookings);
            setAllBookingdetails(Alltravelplan);
            // const AllBookings=Bookings.all_references[0];
            // console.log(AllBookings);
        }
    };

    const Handledetailpages = (type: string, id: string) => {
        const bookingid = id;
        let url = '';

        switch (type) {
            case 'taxi':
                url = `/Employee/Taxi/view/${bookingid}`;
                break;
            case 'flight':
                url = `/Employee/Flight/view/${bookingid}`;
                break;
            case 'train':
                url = `/Employee/Train/view/${bookingid}`;
                break;
            case 'bus':
                url = `/Employee/Bus/view/${bookingid}`;
                break;
            case 'hotel':
                url = `/Employee/Hotel/view/${bookingid}`;
                break;
            default:
                url = '/';
        }

        window.open(url, '_blank');
    };

    //Employe Cancel process
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>, bookingId: string) => {
        if (e.target.checked) {
            setSelectedIds((prev) => [...prev, bookingId]);
            setErrorMessage('');
        } else {
            setSelectedIds((prev) => prev.filter((id) => id !== bookingId));
            setErrorMessage('');
        }
    };
    const Handlecancelbookings = () => {
        if (selectedIds.length === 0) {
            setErrorMessage('Please select the bookings first.');
        } else {
            setErrorMessage(''); // Clear error message if bookings are selected
            Handlecancel(); // Open the modal for cancellation
        }
    };
    //Cancellation Raeson
    const handleInputChange = (field: string, value: any) => {
        setInputValues((prevValues) => ({ ...prevValues, [field]: value }));
    };
    const Handlecancel = async () => {
        // const { reference_no: referenceNo } = rowData;
        try {
            if (access_token) {
                // const id = rowData.id;
                // console.log(id)
                // console.log(reference_no)
                const selectedData = selectedBookings
                    .filter((booking) => selectedIds.includes(booking.id))
                    .map((booking) => ({
                        booking_id: booking.id,
                        module: booking.module,
                        reference_no: booking.reference_no,
                    }));
                const Reference_no = {
                    reference_no: selectedBookings
                        .filter((booking) => selectedIds.includes(booking.id))
                        .map((booking) => booking.reference_no)
                        .join(', '),
                };
                //   console.log(Reference_no)
                const reference_no = Reference_no.reference_no;
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('booking_details', JSON.stringify(selectedData));
                formData.append('reason', InputValues.reason);
                formData.append('master_booking_id', selectedMasterbooking);
                if (!InputValues.reason) {
                    Swal.fire({
                        title: 'Cancellation Denied',
                        text: 'Cancellation Reason Is Required.',
                        icon: 'error',
                        customClass: 'sweet-alerts',
                    });
                    return;
                }

                // console.log(formData.toString());
                // Show confirmation dialog
                const confirmation = await Swal.fire({
                    title: 'Confirm Cancellation',
                    html: `<span style="color: red;">Are you sure you want to cancel this Unified booking?</span><br/><strong>Booking ID:${reference_no} </strong>`,
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#d33',
                    // cancelButtonText:'No',
                    confirmButtonText: 'Yes, cancel it!',
                    customClass: 'sweet-alerts',
                });
                formData.forEach((val, key) => {
                    console.log(key + ':' + val);
                });
                if (confirmation.isConfirmed) {
                    // Proceed with cancellation
                    const response = await fetch(`${API_BASE_URL}/masterbookings/rejectEmployeeMasterBookings`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();
                    // console.log(data);
                    // console.log(data);
                    if (data.success == '1') {
                        // Display success message
                        setmodal3(false);
                        Swal.fire({
                            title: 'Booking Cancelled',
                            html: `<span style="color: red;">The booking has been successfully cancelled</span><br/><strong>Booking ID: ${reference_no}</strong>`,
                            // text: 'The booking has been successfully cancelled.',
                            color: '#716add',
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

                        // Update UI to reflect cancellation
                        // setCancelledIds(prevIds => [...prevIds, id]);
                    } else {
                        // Handle error or display error message
                        Swal.fire({
                            title: 'Cancellation Denied',
                            text: 'You are not allowed to cancel this booking.',
                            icon: 'error',
                            customClass: 'sweet-alerts',
                        });
                    }
                }
            }
        } catch (error) {
            // console.error('Error cancelling booking:', error);
            // Handle error, e.g., display a generic error message
            Swal.fire({
                title: 'Error',
                text: 'An error occurred while processing your request. Please try again later.',
                icon: 'error',
                customClass: 'sweet-alerts',
            });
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
    const handleAdd = () => {
        navigate('/Employee/UnifiedBookingForm');
    };

    function formatDate2(date: string | Date): string {
        const options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short', year: 'numeric' };
        return new Date(date).toLocaleDateString('en-GB', options);
    }
    const capitalizeFirstLetter = (text: string | null | undefined) => {
        if (!text) return 'NA'; // Handle null/undefined cases
        return text.charAt(0).toUpperCase() + text.slice(1);
    };

    const handleClear = () => {
        setDetailpreview(false);
        setmodal3(false);
        setCancelPreview(false);
        setSelectedIds([]);
    };
    return (
        <>
            <div className="mb-5">
                <Transition appear show={Detailpreview} as={Fragment}>
                    <Dialog as="div" open={Detailpreview} onClose={() => {}}>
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
                            <div className="testste flex min-h-screen items-start justify-center px-4" style={{ width: '50%', margin: 'auto' }}>
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                            <div className="text-sm font-bold">Booking Details</div>
                                            <button
                                                type="button"
                                                className="text-white-dark hover:text-dark"
                                                style={{ color: 'red' }}
                                                onClick={() => {
                                                    handleClear();
                                                }}
                                            >
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-4">
                                            <>
                                                {Bookingdetails && (
                                                    <p className="text-sm mb-4">
                                                        This is your trip ID: <strong>{Bookingdetails.master_booking_id}</strong>, and the following are the bookings.
                                                    </p>
                                                )}
                                                <table className="w-full">
                                                    <tbody>
                                                        {(AllBookingDetails || []).map((Data, index) => (
                                                            <React.Fragment key={index}>
                                                                <tr style={{ border: 'none' }}>
                                                                    <td colSpan={4} className="text-center p-1">
                                                                        <span className="theme text-md title">
                                                                            {capitalizeFirstLetter(Data.module)}
                                                                            <span className="text-sm pl-2">
                                                                                <strong className="text-black text-xs">{Data.reference_no}</strong>
                                                                            </span>
                                                                        </span>
                                                                    </td>
                                                                </tr>
                                                                {Data.module == 'taxi' && (
                                                                    <tr>
                                                                        <td className="mb-2 mr-2 preview text-xs text-top ">
                                                                            {' '}
                                                                            <strong>Pickup Location </strong> <br />
                                                                            {Data.pickup_location}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs text-top ">
                                                                            {' '}
                                                                            <strong>Drop Location </strong> <br />
                                                                            {Data.drop_location}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            <strong>Pickup Date </strong>
                                                                            <br /> {formatDate(Data.pickup_datetime)}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>Booking Status </strong> <br />
                                                                            <span style={{ color: Data.status_company_color }}>{Data.status_company}</span>
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Data.module == 'bus' && (
                                                                    <tr>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>Pickup City </strong>
                                                                            <br /> {Data.pickup_city}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>Drop City </strong>
                                                                            <br /> {Data.drop_city}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            <strong>Pickup Date </strong> <br />
                                                                            {formatDate(Data.date_of_journey)}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>Booking Status </strong> <br />
                                                                            <span style={{ color: Data.status_company_color }}>{Data.status_company}</span>
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Data.module == 'train' && (
                                                                    <tr>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>From Station </strong> <br />
                                                                            {Data.from_city}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>To Station </strong> <br />
                                                                            {Data.to_city}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            <strong>Pickup Date </strong> <br />
                                                                            {formatDate(Data.date_of_journey)}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>Booking Status </strong> <br />
                                                                            <span style={{ color: Data.status_company_color }}>{Data.status_company}</span>
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Data.module == 'hotel' && (
                                                                    <tr>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>Visiting City </strong> <br />
                                                                            {Data.from_city}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            <strong>Check-In Date </strong>
                                                                            <br /> {formatDate(Data.arrival_datetime)}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            <strong>Check-Out Date </strong> <br />
                                                                            {formatDate(Data.dep_datetime)}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>Booking Status </strong> <br />
                                                                            <span style={{ color: Data.status_company_color }}>{Data.status_company}</span>
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Data.module == 'flight' && (
                                                                    <tr>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>From City </strong>
                                                                            <br /> {Data.from_city}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>To City </strong>
                                                                            <br /> {Data.to_city}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            <strong>Departure Date </strong>
                                                                            <br /> {formatDate2(Data.departure_date)}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>Booking Status </strong> <br />
                                                                            <span style={{ color: Data.status_company_color }}>{Data.status_company}</span>
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                            </React.Fragment>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </>

                                            <div className="mt-4 flex items-center justify-end">
                                                <button
                                                    type="button"
                                                    className="btn btn-danger danger test2 mr-2"
                                                    onClick={() => {
                                                        handleClear();
                                                    }}
                                                >
                                                    Back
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
                <Transition appear show={Cancelpreview} as={Fragment}>
                    <Dialog as="div" open={Cancelpreview} onClose={() => {}}>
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
                            <div className="testste flex min-h-screen items-start justify-center px-4" style={{ width: '50%', margin: 'auto' }}>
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
                                            <div className="text-sm font-bold">Your Booking Details</div>
                                            <button
                                                type="button"
                                                className="text-white-dark hover:text-dark"
                                                style={{ color: 'red' }}
                                                onClick={() => {
                                                    handleClear();
                                                }}
                                            >
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-2">
                                            <h1 className="text-xs font-bold">Please select the bookings you wish to cancel.</h1>
                                            {errorMessage && (
                                                <div className="text-red-500 text-xs mt-2">
                                                    <p>{errorMessage}</p>
                                                </div>
                                            )}
                                            <table className="table-auto w-full border mt-2">
                                                <thead className="bg-blue-100">
                                                    <tr className="theme_color text-white">
                                                        <th className="mb-2 mr-2 preview text-xs">Select</th>
                                                        <th className="mb-2 mr-2 preview text-xs">Reference No</th>
                                                        <th className="mb-2 mr-2 preview text-xs">Module</th>
                                                        <th className="mb-2 mr-2 preview text-xs">Status</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {selectedBookings.map((booking) => {
                                                        const isDisabled = booking.is_approved === 1 || booking.is_rejected === 1 || booking.is_cancelled === 1;
                                                        const rowBgColor =
                                                            booking.is_approved === 1
                                                                ? 'bg-green-200' // Approved background
                                                                : booking.is_rejected === 1
                                                                ? 'bg-red-200' // Rejected background
                                                                : booking.is_cancelled === 1
                                                                ? 'bg-red-200'
                                                                : '';
                                                        const statusText =
                                                            booking.is_approved === 1 ? 'Approved' : booking.is_rejected === 1 ? 'Rejected' : booking.is_cancelled === 1 ? 'Cancelled' : 'Pending';

                                                        const statusColor =
                                                            booking.is_approved === 1 ? 'text-green-600' : booking.is_rejected === 1 || booking.is_cancelled === 1 ? 'text-red-600' : 'text-gray-600';
                                                        return (
                                                            <tr key={booking.id} className={`${rowBgColor}`}>
                                                                <td className="mb-2 mr-2 preview text-xs text-center items-center justify-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        value={booking.id}
                                                                        checked={selectedIds.includes(booking.id)}
                                                                        onChange={(e) => handleCheckboxChange(e, booking.id)}
                                                                        disabled={isDisabled}
                                                                    />
                                                                </td>
                                                                <td className="mb-2 mr-2 preview text-xs">{booking.reference_no}</td>
                                                                <td className="mb-2 mr-2 preview text-xs">{booking.module}</td>
                                                                <td className={`mb-2 mr-2 preview text-xs ${statusColor}`}>{statusText}</td>
                                                            </tr>
                                                        );
                                                    })}
                                                </tbody>
                                            </table>

                                            <div className="flex sm:flex-row flex-col  justify-start mt-4">
                                                <label htmlFor="horizontalAssessmentCode" className="mr-5">
                                                    Cancellation Reason
                                                </label>

                                                <textarea
                                                    id="horizontalAssessmentCode"
                                                    // type="text"
                                                    placeholder="Enter the cancellation reason"
                                                    value={InputValues.reason}
                                                    onChange={(e) => handleInputChange('reason', e.target.value)}
                                                    className="textarea"
                                                    style={{ width: '50%' }}
                                                    required
                                                />
                                            </div>
                                            <div className="mt-4 flex items-center justify-end">
                                                <button
                                                    onClick={() => {
                                                        Handlecancelbookings();
                                                    }}
                                                    className="btn btn-danger danger test2 mr-2"
                                                >
                                                    Cancel Bookings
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

            <div className="panel">
                <div>
                    {message && (
                        <div className={`alert alert-success ${fadeOut ? 'fade-out' : ''}`} role="alert">
                            {message}
                        </div>
                    )}
                </div>
                <div className="flex flex-col mb-5 gap-5">
                    <div className="ltr:ml-auto rtl:mr-auto grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-1">
                        <div>
                            <button className="btn btn-success test2  w-auto button_color" onClick={handleAdd}>
                                Add Trip
                            </button>
                        </div>
                    </div>
                </div>

                <Tab.Group>
                    <Tab.List className="font-bold mt-3 flex justify-center border-b border-white-light dark:border-[#191e3a]">
                        <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                    className={`relative font-bold   px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                                            ${
                                                                                selected
                                                                                    ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                                                    : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                                            }`}
                                >
                                    Active Bookings
                                    {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                </button>
                            )}
                        </Tab>
                        <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                    className={`relative font-bold   px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                                            ${
                                                                                selected
                                                                                    ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                                                    : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                                            }`}
                                >
                                    Archived Bookings
                                    {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                </button>
                            )}
                        </Tab>
                    </Tab.List>
                    <Tab.Panels>
                        <Tab.Panel>
                            <div className="">
                                {/* <div>
                                    {message && (
                                        <div className={`alert alert-success ${fadeOut ? 'fade-out' : ''}`} role="alert">
                                            {message}
                                        </div>
                                    )}
                                </div> */}
                                <div className="panel mt-6">
                                    <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                                        <div className="ltr:ml-auto rtl:mr-auto">
                                            <input
                                                type="text"
                                                className="form-input w-auto shadow search-width"
                                                placeholder="Search..."
                                                value={search}
                                                onChange={(e) => {
                                                    setSearch(e.target.value);
                                                    setPage(1);
                                                }}
                                            />
                                        </div>
                                    </div>

                                    {loading ? ( // Display loader if loading state is true
                                        <div className="loader custom-loader item-center justify-center w-full">
                                            <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                        </div>
                                    ) : (
                                        <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                            <DataTable
                                                highlightOnHover
                                                className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                                 border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                                records={MasterActiveBookingData}
                                                columns={[
                                                    {
                                                        accessor: 'master_booking_id',
                                                        title: 'Trip ID',
                                                        sortable: true,
                                                        render: (rowData) => {
                                                            const isMobileView = window.innerWidth <= 768;
                                                            if (isMobileView) {
                                                                return (
                                                                    <div className="table-row">
                                                                        <span className="label">Trip ID </span>
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer color-text">{rowData.master_booking_id}</a>
                                                                        </span>
                                                                    </div>
                                                                );
                                                            } else {
                                                                return (
                                                                    <span className="data ">
                                                                        {' '}
                                                                        <a className=" cursor-pointer color-text">{rowData.master_booking_id}</a>
                                                                    </span>
                                                                ); // or return an empty string, or a different JSX element
                                                            }
                                                        },
                                                    },
                                                    {
                                                        accessor: '',
                                                        title: 'Project Code',
                                                        sortable: true,
                                                        render: (row: RowData) => {
                                                            const isMobileView = window.innerWidth <= 768;

                                                            if (isMobileView) {
                                                                return (
                                                                    <div className="table-row">
                                                                        <span className="label">Project Code</span>
                                                                        <span className="data">{row.ass_code}</span>
                                                                    </div>
                                                                );
                                                            } else {
                                                                return row.ass_code; // or return an empty string, or a different JSX element
                                                            }
                                                        },
                                                    },
                                                    {
                                                        accessor: 'remark',
                                                        title: 'Remark	',
                                                        sortable: true,
                                                        render: (row) => {
                                                            const isMobileView = window.innerWidth <= 768;

                                                            if (isMobileView) {
                                                                return (
                                                                    <div className="table-row">
                                                                        <span className="label">Remark</span>
                                                                        <span className="data">{row.remark}</span>
                                                                    </div>
                                                                );
                                                            } else {
                                                                return row.remark; // or return an empty string, or a different JSX element
                                                            }
                                                        },
                                                    },
                                                    {
                                                        accessor: 'created',
                                                        title: 'Booking Date | Time',
                                                        sortable: true,
                                                        render: (row) => {
                                                            const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                            if (isMobileView) {
                                                                return (
                                                                    <div className="table-row">
                                                                        <span className="label">Booking Date | Time</span>
                                                                        <span className="data">{formatDate(row.created)}</span>
                                                                    </div>
                                                                );
                                                            } else {
                                                                return formatDate(row.created); // or return an empty string, or a different JSX element
                                                            }
                                                        },
                                                    },
                                                    {
                                                        accessor: 'first_journey_date',
                                                        title: 'Journey Date | Time',
                                                        sortable: true,
                                                        render: (row) => {
                                                            const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                            if (isMobileView) {
                                                                return (
                                                                    <div className="table-row">
                                                                        <span className="label">Journey Date | Time</span>
                                                                        <span className="data">{formatDate(row.first_journey_date)}</span>
                                                                    </div>
                                                                );
                                                            } else {
                                                                return formatDate(row.first_journey_date); // or return an empty string, or a different JSX element
                                                            }
                                                        },
                                                    },

                                                    {
                                                        accessor: 'all_references',
                                                        title: 'All Booking ID',
                                                        sortable: true,
                                                        render: (row) => {
                                                            const isMobileView = window.innerWidth <= 768;
                                                            const handleClick = (refNo: string) => {
                                                                const selectedBooking = row.bookings?.find((b: any) => b.reference_no === refNo);
                                                                console.log('Clicked booking:', selectedBooking);
                                                                if (selectedBooking) {
                                                                    const { id, module } = selectedBooking;
                                                                    Handledetailpages(module, id); // Send module and id
                                                                }
                                                                // Example: navigate or trigger modal
                                                                // navigate('/booking-detail', { state: { booking: selectedBooking } });
                                                            };

                                                            const renderedRefs = row.bookings?.map((b: any, index: number) => (
                                                                <span key={index} className="text-blue-600 cursor-pointer hover:underline mr-2" onClick={() => handleClick(b.reference_no)}>
                                                                    {b.reference_no}
                                                                </span>
                                                            ));

                                                            if (isMobileView) {
                                                                return (
                                                                    <div className="table-row">
                                                                        <span className="label font-semibold"> All Booking ID: </span>
                                                                        <span className="data">{renderedRefs}</span>
                                                                    </div>
                                                                );
                                                            } else {
                                                                return renderedRefs;
                                                            }
                                                        },
                                                    },
                                                    {
                                                        accessor: 'cancel_booking',
                                                        title: 'Cancel Booking',
                                                        sortable: false,
                                                        render: (rowData: any) => {
                                                            const isMobileView = window.innerWidth <= 768;

                                                            // Check condition to hide the cancel button
                                                            const shouldHideCancelButton = rowData.is_approved === 1 || rowData.is_rejected === 1 || rowData.is_cancelled === 1;

                                                            if (shouldHideCancelButton) {
                                                                return isMobileView ? (
                                                                    <div className="table-row">
                                                                        <span className="label">Cancel Booking</span>
                                                                        <span className="data">—</span>
                                                                    </div>
                                                                ) : null;
                                                            }

                                                            const handleCancelClick = () => {
                                                                const bookingsToCancel = rowData.bookings;
                                                                setSelectedMasterbooking(rowData.id);
                                                                setSelectedBookings(bookingsToCancel);
                                                                setCancelPreview(true);
                                                            };

                                                            const CancelButton = (
                                                                <button key={rowData.master_booking_id} className="btn btn-danger datatable-icon danger" onClick={handleCancelClick}>
                                                                    Cancel
                                                                </button>
                                                            );

                                                            return isMobileView ? (
                                                                <div className="table-row">
                                                                    <span className="label">Cancel Booking</span>
                                                                    <span className="data">{CancelButton}</span>
                                                                </div>
                                                            ) : (
                                                                CancelButton
                                                            );
                                                        },
                                                    },

                                                    {
                                                        accessor: 'Details',
                                                        title: 'Details',
                                                        sortable: false,
                                                        render: (rowData) => {
                                                            const isMobileView = window.innerWidth <= 768;
                                                            if (isMobileView) {
                                                                return (
                                                                    <div className="table-row">
                                                                        <span className="label">Details </span>
                                                                        <span className="data">
                                                                            <button
                                                                                key={rowData.master_booking_id}
                                                                                className="btn btn-primary button_color datatable-icon"
                                                                                onClick={() => {
                                                                                    handleDetail(rowData), setDetailpreview(true);
                                                                                }}
                                                                            >
                                                                                Details
                                                                            </button>
                                                                        </span>
                                                                    </div>
                                                                );
                                                            } else {
                                                                return (
                                                                    <button
                                                                        key={rowData.master_booking_id}
                                                                        className="btn btn-primary button_color"
                                                                        onClick={() => {
                                                                            handleDetail(rowData), setDetailpreview(true);
                                                                        }}
                                                                    >
                                                                        Details
                                                                    </button>
                                                                ); // or return an empty string, or a different JSX element
                                                            }
                                                        },
                                                    },
                                                ]}
                                                totalRecords={MasterActiveBooking.length}
                                                recordsPerPage={pageSize}
                                                page={page}
                                                onPageChange={(p) => setPage(p)}
                                                recordsPerPageOptions={PAGE_SIZES}
                                                onRecordsPerPageChange={setPageSize}
                                                sortStatus={sortStatus}
                                                onSortStatusChange={setSortStatus}
                                                minHeight={200}
                                                paginationText={({ from, to, totalRecords }) => `Showing ${from} to ${to} of ${totalRecords} entries`}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Tab.Panel>
                        <Tab.Panel>
                            <div className="panel mt-6">
                                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                                    <div className="ltr:ml-auto rtl:mr-auto">
                                        <input
                                            type="text"
                                            className="form-input w-auto shadow search-width"
                                            placeholder="Search..."
                                            value={search}
                                            onChange={(e) => {
                                                setSearch(e.target.value);
                                                setPage(1);
                                            }}
                                        />
                                    </div>
                                </div>

                                {loading ? ( // Display loader if loading state is true
                                    <div className="loader custom-loader item-center justify-center w-full">
                                        <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                    </div>
                                ) : (
                                    <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                        <DataTable
                                            highlightOnHover
                                            className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                                 border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                            records={MasterArchiveBookingData}
                                            columns={[
                                                {
                                                    accessor: 'master_booking_id',
                                                    title: 'Trip ID',
                                                    sortable: true,
                                                    render: (rowData) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Trip ID </span>
                                                                    <span className="data ">
                                                                        {' '}
                                                                        <a className=" cursor-pointer color-text">{rowData.master_booking_id}</a>
                                                                    </span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return (
                                                                <span className="data ">
                                                                    {' '}
                                                                    <a className=" cursor-pointer color-text">{rowData.master_booking_id}</a>
                                                                </span>
                                                            ); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: '',
                                                    title: 'Project Code',
                                                    sortable: true,
                                                    render: (row: RowData) => {
                                                        const isMobileView = window.innerWidth <= 768;

                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Project Code</span>
                                                                    <span className="data">{row.ass_code}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return row.ass_code; // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'remark',
                                                    title: 'Remark	',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;

                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Remark</span>
                                                                    <span className="data">{row.remark}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return row.remark; // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'created',
                                                    title: 'Booking Date | Time',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Booking Date | Time</span>
                                                                    <span className="data">{formatDate(row.created)}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return formatDate(row.created); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'first_journey_date',
                                                    title: 'Journey Date | Time',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Journey Date | Time</span>
                                                                    <span className="data">{formatDate(row.first_journey_date)}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return formatDate(row.first_journey_date); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },

                                                {
                                                    accessor: 'all_references',
                                                    title: 'All Booking ID',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        const handleClick = (refNo: string) => {
                                                            const selectedBooking = row.bookings?.find((b: any) => b.reference_no === refNo);
                                                            console.log('Clicked booking:', selectedBooking);
                                                            if (selectedBooking) {
                                                                const { id, module } = selectedBooking;
                                                                Handledetailpages(module, id); // Send module and id
                                                            }
                                                            // Example: navigate or trigger modal
                                                            // navigate('/booking-detail', { state: { booking: selectedBooking } });
                                                        };

                                                        const renderedRefs = row.bookings?.map((b: any, index: number) => (
                                                            <span key={index} className="text-blue-600 cursor-pointer hover:underline mr-2" onClick={() => handleClick(b.reference_no)}>
                                                                {b.reference_no}
                                                            </span>
                                                        ));

                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label font-semibold"> All Booking ID: </span>
                                                                    <span className="data">{renderedRefs}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return renderedRefs;
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'cancel_booking',
                                                    title: 'Cancel Booking',
                                                    sortable: false,
                                                    render: (rowData: any) => {
                                                        const isMobileView = window.innerWidth <= 768;

                                                        // Check condition to hide the cancel button
                                                        const shouldHideCancelButton = rowData.is_approved === 1 || rowData.is_rejected === 1 || rowData.is_cancelled === 1;

                                                        if (shouldHideCancelButton) {
                                                            return isMobileView ? (
                                                                <div className="table-row">
                                                                    <span className="label">Cancel Booking</span>
                                                                    <span className="data">—</span>
                                                                </div>
                                                            ) : null;
                                                        }

                                                        const handleCancelClick = () => {
                                                            const bookingsToCancel = rowData.bookings;
                                                            setSelectedMasterbooking(rowData.id);
                                                            setSelectedBookings(bookingsToCancel);
                                                            setCancelPreview(true);
                                                        };

                                                        const CancelButton = (
                                                            <button key={rowData.master_booking_id} className="btn btn-danger datatable-icon danger" onClick={handleCancelClick}>
                                                                Cancel
                                                            </button>
                                                        );

                                                        return isMobileView ? (
                                                            <div className="table-row">
                                                                <span className="label">Cancel Booking</span>
                                                                <span className="data">{CancelButton}</span>
                                                            </div>
                                                        ) : (
                                                            CancelButton
                                                        );
                                                    },
                                                },

                                                {
                                                    accessor: 'Details',
                                                    title: 'Details',
                                                    sortable: false,
                                                    render: (rowData) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Details </span>
                                                                    <span className="data">
                                                                        <button
                                                                            key={rowData.master_booking_id}
                                                                            className="btn btn-primary button_color datatable-icon"
                                                                            onClick={() => {
                                                                                handleDetail(rowData), setDetailpreview(true);
                                                                            }}
                                                                        >
                                                                            Details
                                                                        </button>
                                                                    </span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return (
                                                                <button
                                                                    key={rowData.master_booking_id}
                                                                    className="btn btn-primary button_color"
                                                                    onClick={() => {
                                                                        handleDetail(rowData), setDetailpreview(true);
                                                                    }}
                                                                >
                                                                    Details
                                                                </button>
                                                            ); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                            ]}
                                            totalRecords={MasterArchiveBooking.length}
                                            recordsPerPage={pageSize}
                                            page={page}
                                            onPageChange={(p) => setPage(p)}
                                            recordsPerPageOptions={PAGE_SIZES}
                                            onRecordsPerPageChange={setPageSize}
                                            sortStatus={sortStatus}
                                            onSortStatusChange={setSortStatus}
                                            minHeight={200}
                                            paginationText={({ from, to, totalRecords }) => `Showing ${from} to ${to} of ${totalRecords} entries`}
                                        />
                                    </div>
                                )}
                            </div>
                        </Tab.Panel>
                    </Tab.Panels>
                </Tab.Group>
            </div>
        </>
    );
};

export default MasterBooking;
