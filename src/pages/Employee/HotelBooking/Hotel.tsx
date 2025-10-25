import React, { Fragment, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { setPageTitle } from '../../../store/themeConfigSlice';
import { IRootState } from '../../../store';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Dialog, Tab, Transition } from '@headlessui/react';
import IconLoader from '../../../components/Icon/IconLoader';
import { API_BASE_URL } from '../../API';
import useAuth from '../../UseAuth';
import Swal from 'sweetalert2';
import IconX from '../../../components/Icon/IconX';
interface RowData {
    [key: string]: string;
    bookingId: string;
    spocName: string;
    city: string;
    dep_datetime: string;
    arrival_datetime: string;
    companyStatus: string;
    taxivaxiStatus: string;
    created_type: string;
}
interface InputState {
    Comment: string;
}
const Hotel: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle(' Hotel Booking'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [filteredCurrentRecords, setFilteredCurrentRecords] = useState<RowData[]>([]);
    const [filteredUpcomingRecords, setFilteredUpcomingRecords] = useState<RowData[]>([]);
    const [filteredArchivedRecords, setFilteredArchivedRecords] = useState<RowData[]>([]);
    const [filteredCancelledRecords, setFilteredCancelledRecords] = useState<RowData[]>([]);

    const [currentRecords, setCurrentRecords] = useState<RowData[]>([]);
    const [upcomingRecords, setUpcomingRecords] = useState<RowData[]>([]);
    const [archivedRecords, setArchivedRecords] = useState<RowData[]>([]);
    const [cancelledRecords, setCancelledRecords] = useState<RowData[]>([]);

    const location = useLocation();
    const [message, setMessage] = useState('');
    const [message2, setMessage2] = useState('');
    const [fadeOut, setFadeOut] = useState(false);
    const [currentData, setCurrentData] = useState<RowData[]>([]);
    const [upcomingData, setUpcomingData] = useState<RowData[]>([]);
    const [archivedData, setArchivedData] = useState<RowData[]>([]);
    const [cancelledData, setCancelledData] = useState<RowData[]>([]);
    const employee_has_employee_booking_access = localStorage.getItem('employee_has_employee_booking_access');
    const employee_admin_id = localStorage.getItem('employee_admin_id');
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'booking_date', direction: 'desc' });
    const [JourneysortStatus, setJourneySortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'arrival_datetime', direction: 'asc' });
    const [loading, setloading] = useState(true); // State to track loading
    const [loading4, setLoading4] = useState(false);

    const access_token = localStorage.getItem('employee_access_token');
    const currentRole = localStorage.getItem('currentRole');
    const is_hotel = localStorage.getItem(`${currentRole}_is_hotel`);
    const { state } = location || {};
    const selectedIndex = state?.selectedIndex ?? 0;
    const [modal3, setmodal3] = useState(false);
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body['main color']);

        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body['Hover-color']);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);
    }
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
        if (location.state && location.state.message2) {
            setMessage2(location.state.message2);

            // Start the fade-out effect after 5 seconds
            const fadeTimer = setTimeout(() => {
                setFadeOut(true);

                // Remove the message from the state after fade-out animation
                const removeMessageTimer = setTimeout(() => {
                    setMessage2('');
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
        loderData();
    }, []);
    const loderData = async () => {
        try {
            setloading(true); // Set loading state to true while fetching data

            if (access_token) {
                const type = '1';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                formData.append('type', type);

                const response = await fetch(`${API_BASE_URL}/employee/getAllEmployeeHotelBookings`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                setloading(false); // Set loading state to false when data fetching is complete
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
            setloading(false); // Ensure loading state is set to false in case of error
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

    //current
    useEffect(() => {
        // Fetch data from API
        fetchData();
    }, []);
    const fetchData = async () => {
        try {
            setloading(true);
            if (access_token) {
                //const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token

                const type = '1';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                formData.append('type', type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/employee/getAllEmployeeHotelBookings`, {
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
                const bookings = data.Bookings;

                if (Array.isArray(bookings)) {
                    setCurrentRecords(bookings);
                    setCurrentData(bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
            setloading(false);
        } catch (error) {
            // console.error('Error fetching data');
        }
    };

    const sortRecords = (data: any, sortStatus: any) => {
        if (!sortStatus.columnAccessor) return data;

        const { columnAccessor, direction } = sortStatus;

        return [...data].sort((a, b) => {
            const aVal = a[columnAccessor];
            const bVal = b[columnAccessor];

            // Handle null/undefined values
            if (aVal == null && bVal == null) return 0;
            if (aVal == null) return 1;
            if (bVal == null) return -1;

            // Handle numbers
            if (!isNaN(aVal) && !isNaN(bVal)) {
                return direction === 'asc' ? aVal - bVal : bVal - aVal;
            }

            // Handle dates
            const aDate = new Date(aVal);
            const bDate = new Date(bVal);
            if (!isNaN(aDate.getTime()) && !isNaN(bDate.getTime())) {
                return direction === 'asc' ? aDate.getTime() - bDate.getTime() : bDate.getTime() - aDate.getTime();
            }

            // Handle strings
            const aStr = aVal.toString().toLowerCase();
            const bStr = bVal.toString().toLowerCase();

            if (aStr < bStr) return direction === 'asc' ? -1 : 1;
            if (aStr > bStr) return direction === 'asc' ? 1 : -1;
            return 0;
        });
    };

    //Current
    useEffect(() => {
        const lowerSearch = search.toLowerCase();
        const filtered = currentRecords.filter((item) =>
            [item.reference_no, item.tour_type, item.created_type,item.user_name, item.city, item.status_company, item.status_tv, item.passenger_details].some((value) =>
                value?.toString().toLowerCase().includes(lowerSearch)
            )
        );
        setFilteredCurrentRecords(filtered);

        setPage(1);
    }, [search, currentRecords]);

    useEffect(() => {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        const sortedData = sortRecords(filteredCurrentRecords, sortStatus);

        setCurrentData(sortedData.slice(start, end));
    }, [filteredCurrentRecords, sortStatus, page, pageSize]);

    //Upcoming
    useEffect(() => {
        const lowerSearch = search.toLowerCase();
        const filtered = upcomingRecords.filter((item) =>
           [item.reference_no, item.tour_type, item.created_type,item.user_name, item.city, item.status_company, item.status_tv, item.passenger_details].some((value) =>
                value?.toString().toLowerCase().includes(lowerSearch)
            )
        );
        setFilteredUpcomingRecords(filtered);

        setPage(1);
    }, [search, upcomingRecords]);

    useEffect(() => {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        const sortedData = sortRecords(filteredUpcomingRecords, sortStatus);

        setUpcomingData(sortedData.slice(start, end));
    }, [filteredUpcomingRecords, sortStatus, page, pageSize]);

    //Achived
    useEffect(() => {
        const lowerSearch = search.toLowerCase();
        const filtered = archivedRecords.filter((item) =>
          [item.reference_no, item.tour_type, item.created_type,item.user_name, item.city, item.status_company, item.status_tv, item.passenger_details].some((value) =>
                value?.toString().toLowerCase().includes(lowerSearch)
            )
        );
        setFilteredArchivedRecords(filtered);

        setPage(1);
    }, [search, archivedRecords]);

    useEffect(() => {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        const sortedData = sortRecords(filteredArchivedRecords, sortStatus);

        setArchivedData(sortedData.slice(start, end));
    }, [filteredArchivedRecords, sortStatus, page, pageSize]);

    //Cancelled
    useEffect(() => {
        const lowerSearch = search.toLowerCase();
        const filtered = cancelledRecords.filter((item) =>
            [item.reference_no, item.tour_type, item.created_type,item.user_name, item.city, item.status_company, item.status_tv, item.passenger_details].some((value) =>
                value?.toString().toLowerCase().includes(lowerSearch)
            )
        );
        setFilteredCancelledRecords(filtered);

        setPage(1);
    }, [search, cancelledRecords]);

    useEffect(() => {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        const sortedData = sortRecords(filteredCancelledRecords, sortStatus);

        setCancelledData(sortedData.slice(start, end));
    }, [filteredCancelledRecords, sortStatus, page, pageSize]);

    const handleActionClick = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Employee/Hotel/view/${rowData.id}`, { state: { rowData } });
        const url = `/Employee/Hotel/view/${rowData.id}`;
        window.open(url, '_blank');
    };

    //Upcoming
    useEffect(() => {
        // Fetch data from API
        fetchData1();
    }, []);
    const fetchData1 = async () => {
        try {
            setloading(true);
            if (access_token) {
                //const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token

                const type = '2';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                formData.append('type', type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/employee/getAllEmployeeHotelBookings`, {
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
                const bookings = data.Bookings;

                if (Array.isArray(bookings)) {
                    setUpcomingRecords(bookings);
                    setUpcomingData(bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
            setloading(false);
        } catch (error) {
            //   console.error('Error fetching data');
        }
    };

    const handleActionClick1 = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Employee/Hotel/view/${rowData.id}`, { state: { rowData } });
        const url = `/Employee/Hotel/view/${rowData.id}`;
        window.open(url, '_blank');
    };

    //Archived
    useEffect(() => {
        // Fetch data from API
        fetchData2();
    }, []);
    const fetchData2 = async () => {
        try {
            setloading(true);
            if (access_token) {
                // const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token

                const type = '3';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                formData.append('type', type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/employee/getAllEmployeeHotelBookings`, {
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
                const bookings = data.Bookings;

                if (Array.isArray(bookings)) {
                    setArchivedRecords(bookings);
                    setArchivedData(bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
            setloading(false);
        } catch (error) {
            // console.error('Error fetching data');
        }
    };

    const handleActionClick2 = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Employee/Hotel/view/${rowData.id}`, { state: { rowData } });
        const url = `/Employee/Hotel/view/${rowData.id}`;
        window.open(url, '_blank');
    };
    useEffect(() => {
        // Fetch data from API
        fetchData3();
    }, []);
    const fetchData3 = async () => {
        try {
            setloading(true);
            if (access_token) {
                //const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token

                const type = '4';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                formData.append('type', type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/employee/getAllEmployeeHotelBookings`, {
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
                const bookings = data.Bookings;

                if (Array.isArray(bookings)) {
                    setCancelledRecords(bookings);
                    setCancelledData(bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
            setloading(false);
        } catch (error) {
            // console.error('Error fetching data');
        }
    };

    const handleActionClick3 = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Employee/Hotel/view/${rowData.id}`, { state: { rowData } });
        const url = `/Employee/Hotel/view/${rowData.id}`;
        window.open(url, '_blank');
    };
    const handleAdd = () => {
        // Navigate to home page with data
        navigate(`/Employee/Hotel/AddHotelBooking`);
    };
    const formatDateTime = (dateTimeStr: string) => {
        // Split the date and time parts
        const parts = dateTimeStr.split('::');

        if (parts.length < 2) {
            return ''; // Handle case where format is incorrect
        }

        // Process each part
        const formattedParts = parts.map((part) => {
            // Split the part into date and time
            const [datePart, timePart] = part.trim().split(' ');

            // Parse the date
            const date = new Date(datePart + ' ' + timePart);

            if (isNaN(date.getTime())) {
                return ''; // Handle invalid date case
            }

            // Format the date in 'DD-MMM-YYYY' format
            const formattedDate = date.toLocaleDateString('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
            });

            // Format the time in 12-hour format with AM/PM
            const formattedTime = date.toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: 'numeric',
                hour12: true,
            });

            // Return formatted date and time
            return `${formattedDate} ${formattedTime}`;
        });

        // Join the formatted parts with the original delimiter
        return formattedParts.join(' To ');
    };

    //Datatable Sorting

    const capitalizeFirstLetter = (text: string | null | undefined) => {
        if (!text) return 'NA'; // Handle null/undefined cases
        return text.charAt(0).toUpperCase() + text.slice(1);
    };

    const [InputValues, setInputValues] = useState<InputState>({
        Comment: '',
    });
    const handleInputChange = (field: string, value: any) => {
        setInputValues((prevValues) => ({ ...prevValues, [field]: value }));
    };
    const [selectedRowData1, setSelectedRowData1] = useState<RowData | null>(null);
    const handleCancelspoc = (rowData: RowData) => {
        setSelectedRowData1(rowData); // Store the rowData in state
        setmodal3(true); // Open the modal
    };
    // Function to handle cancellation request
    const handleCancel = async (rowData: RowData) => {
        const { reference_no: referenceNo } = rowData;
        if (!InputValues.Comment.trim()) {
            Swal.fire({
                // title: 'Error',
                title: 'Cancellation reason is required',
                confirmButtonColor: '#d33',
                // icon: 'error',
                customClass: 'sweet-alerts',
            });
            return; // Exit if the comment is empty
        }
        try {
            if (access_token) {
                const reference_no = rowData.reference_no;
                const id = rowData.id;

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('booking_id', id);
                formData.append('reason_cancel', InputValues.Comment);
                // console.log(formData.toString());
                // Show confirmation dialog
                const confirmation = await Swal.fire({
                    title: 'Confirm Cancellation',
                    html: `<span style="color: red;">Are you sure you want to cancel this bus booking?</span><br/><strong>Booking ID: ${reference_no}</strong>`,
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#d33',
                    // cancelButtonText:'No',
                    confirmButtonText: 'Yes, cancel it!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    setLoading4(true);
                    // Proceed with cancellation
                    const response = await fetch(`${API_BASE_URL}/employee/rejectEmployeeHotelBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();
                    setLoading4(false);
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
            setLoading4(false);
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

    // Function to render cancel button with proper status

    const handleClear = () => {
        setmodal3(false);
    };
    return (
        <div>
            {loading4 && (
                <div className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-white bg-opacity-70">
                    <div className="theme loader mb-4">
                        <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                    </div>
                    <p className="text-md theme-text font-semibold"> Cancelling your booking, please wait...</p>
                </div>
            )}
            <div className="mb-5">
                <Transition appear show={modal3} as={Fragment}>
                    <Dialog as="div" open={modal3} onClose={() => setmodal3(false)}>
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
                                                    Cancellation Reason
                                                </label>
                                                <textarea
                                                    id="horizontalAssessmentCode"
                                                    // type="text"
                                                    placeholder="Enter the cancellation reason"
                                                    value={InputValues.Comment}
                                                    onChange={(e) => handleInputChange('Comment', e.target.value)}
                                                    className="textarea"
                                                    required
                                                />
                                            </div>

                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-danger danger test2" onClick={() => handleClear()}>
                                                    Close
                                                </button>
                                                <button
                                                    type="submit"
                                                    className="btn btn-primary details-button test2 ltr:ml-4 rtl:mr-4"
                                                    onClick={() => {
                                                        if (selectedRowData1) {
                                                            handleCancel(selectedRowData1);
                                                        }
                                                    }}
                                                >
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
            {/* {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : ( */}
            <div className="panel" id="simple">
                <div>
                    {message && (
                        <div className={`alert alert-success ${fadeOut ? 'fade-out' : ''}`} role="alert">
                            {message}
                        </div>
                    )}
                    {message2 && (
                        <div className={`flex items-center p-3.5 rounded text-danger bg-danger-light dark:bg-danger-dark-light ${fadeOut ? 'fade-out' : ''}`} role="alert">
                            {message2}
                        </div>
                    )}
                    {/* The rest of your component */}
                </div>
                <div className="mb-5">
                    {is_hotel == '1' && (
                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                            <div className="ltr:ml-auto rtl:mr-auto">
                                <button className="btn btn-success test2 mr-2 w-auto button_color" onClick={handleAdd}>
                                    Add Hotel Booking
                                </button>
                            </div>
                        </div>
                    )}
                    <Tab.Group defaultIndex={selectedIndex}>
                        <Tab.List className="mt-3 flex font-bold flex-wrap gap-0.5 border-b border-white-light dark:border-[#191e3a] justify-center">
                            <Tab as={Fragment}>
                                {({ selected }) => (
                                    <button
                                        className={`relative font-bold text-xs  px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                        ${
                                                            selected
                                                                ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                                : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                        }`}
                                    >
                                        Current
                                        {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                    </button>
                                )}
                            </Tab>
                            <Tab as={Fragment}>
                                {({ selected }) => (
                                    <button
                                        className={`relative font-bold text-xs  px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                        ${
                                                            selected
                                                                ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                                : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                        }`}
                                    >
                                        Upcoming
                                        {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color    transition-all duration-300"></span>}
                                    </button>
                                )}
                            </Tab>
                            <Tab as={Fragment}>
                                {({ selected }) => (
                                    <button
                                        className={`relative font-bold text-xs  px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                        ${
                                                            selected
                                                                ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                                : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                        }`}
                                    >
                                        Archived
                                        {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color    transition-all duration-300"></span>}
                                    </button>
                                )}
                            </Tab>
                            <Tab as={Fragment}>
                                {({ selected }) => (
                                    <button
                                        className={`relative font-bold text-xs  px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                        ${
                                                            selected
                                                                ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                                : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                        }`}
                                    >
                                        Cancelled
                                        {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color    transition-all duration-300"></span>}
                                    </button>
                                )}
                            </Tab>
                        </Tab.List>
                        <Tab.Panels>
                            <Tab.Panel>
                                <div>
                                    <div className="panel ">
                                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                                            <div className="ltr:ml-auto rtl:mr-auto">
                                                <input
                                                    type="text"
                                                    className="form-input w-auto shadow search-width"
                                                    placeholder="Search..."
                                                    value={search}
                                                    onChange={(e) => setSearch(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        {loading ? ( // Display loader if loading state is true
                                            <div className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-white bg-opacity-70">
                                                <div className="theme loader mb-4">
                                                    <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                                <DataTable
                                                    highlightOnHover
                                                    className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                           border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                                    records={currentData}
                                                    columns={[
                                                        {
                                                            accessor: 'reference_no',
                                                            title: 'Booking ID',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking ID </span>
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline color-text" onClick={() => handleActionClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline color-text" onClick={() => handleActionClick(rowData)}>
                                                                                {rowData.reference_no}
                                                                            </a>
                                                                        </span>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'created_type',
                                                            title: 'Raised by',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                let value = row.created_type || 'NA';

                                                                if (typeof value === 'string') {
                                                                    const lowerValue = value.toLowerCase();
                                                                    if (lowerValue === 'taxivaxi') {
                                                                        value = 'Cotrav (offline)';
                                                                    } else if (lowerValue === 'employee') {
                                                                        value = 'Employee (online)';
                                                                    } else if (lowerValue === 'spoc') {
                                                                        value = 'Spoc (online)';
                                                                    } else {
                                                                        value = capitalizeFirstLetter(value); // fallback with formatting
                                                                    }
                                                                }

                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Raised by</span>
                                                                            <span className="data">{value}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return value;
                                                                }
                                                            },
                                                        },

                                                        {
                                                            accessor: 'user_name',
                                                            title: 'Spoc Name',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const spocname = () => {
                                                                    if (row.created_type == 'spoc' || row.created_type == 'Spoc') {
                                                                        return <span>{row.user_name}</span>;
                                                                    } else {
                                                                        return <span>{row.user_name}</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Spoc Name </span>
                                                                            <span className="data">{spocname()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return spocname(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'city',
                                                            title: 'City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">City </span>
                                                                            <span className="data">{row.city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'booking_date',
                                                            title: 'Booking Date',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking Date</span>
                                                                            <span className="data">{formatDate(row.booking_date)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.booking_date); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'arrival_datetime',
                                                            title: 'Check-In Date|Time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Check-In Date|Time</span>
                                                                            <span className="data">{formatDate(row.arrival_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.arrival_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'dep_datetime',
                                                            title: 'Check-Out Date|Time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Check-Out Date|Time</span>
                                                                            <span className="data">{formatDate(row.dep_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.dep_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'room_occupancy',
                                                            title: 'Room Occupancy',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Room Occupancy</span>
                                                                            <span className="data">{row.room_occupancy}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.room_occupancy; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'days',
                                                            title: 'No of nights',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">No of nights</span>
                                                                            <span className="data">{row.days}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.days; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },

                                                        {
                                                            accessor: 'status_company',
                                                            title: 'Client Approval Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const companystatus = () => {
                                                                    if (rowData.status_company === 'Approved') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'green' }}>Approved</span>
                                                                                <p>
                                                                                    (
                                                                                    {rowData.auth_accept_time === '0000-00-00 00:00:00' ||
                                                                                    rowData.auth_accept_time === 'NA' ||
                                                                                    rowData.auth_accept_time === null
                                                                                        ? 'NA'
                                                                                        : formatDate(rowData.auth_accept_time)}
                                                                                    )
                                                                                </p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_company === 'Cancelled | Approver') {
                                                                        return <span style={{ color: 'red' }}>Cancelled|Approver</span>;
                                                                    } else if (rowData.status_company === 'Cancelled | SPOC') {
                                                                        return <span style={{ color: 'red' }}>Cancelled | SPOC</span>;
                                                                    } else if (rowData.status_company === 'NA') {
                                                                        return <span style={{ color: 'Black' }}>NA</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Client Approval Status </span>
                                                                            <span className="data">{companystatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return companystatus(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_tv',
                                                            title: 'Vendor Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const cotravstatus = () => {
                                                                    if (rowData.status_tv === 'Assigned') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'green' }}>Assigned</span>
                                                                                <p>({formatDate(rowData.taxivaxi_assign_time)})</p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_tv === 'NA') {
                                                                        return <span style={{ color: 'Black' }}>NA</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Vendor Status </span>
                                                                            <span className="data">{cotravstatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return cotravstatus(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'details',
                                                            title: 'Details',
                                                            sortable: false,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Check Out </span>
                                                                            <span className="data">
                                                                                <button className="btn btn-primary datatable-icon details-button" onClick={() => handleActionClick(rowData)}>
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button className="btn btn-primary details-button" onClick={() => handleActionClick(rowData)}>
                                                                            Details
                                                                        </button>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                    ]}
                                                    totalRecords={filteredCurrentRecords.length}
                                                    recordsPerPage={pageSize}
                                                    page={page}
                                                    onPageChange={(p) => setPage(p)}
                                                    recordsPerPageOptions={PAGE_SIZES}
                                                    onRecordsPerPageChange={setPageSize}
                                                    sortStatus={JourneysortStatus}
                                                    onSortStatusChange={setJourneySortStatus}
                                                    minHeight={200}
                                                    paginationText={({ from, to, totalRecords }) => `Showing ${from} to ${to} of ${totalRecords} entries`}
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </Tab.Panel>
                            <Tab.Panel>
                                <div>
                                    <div className="panel">
                                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                                            <div className="ltr:ml-auto rtl:mr-auto">
                                                <input
                                                    type="text"
                                                    className="form-input w-auto shadow search-width"
                                                    placeholder="Search..."
                                                    value={search}
                                                    onChange={(e) => setSearch(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        {loading ? ( // Display loader if loading state is true
                                            <div className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-white bg-opacity-70">
                                                <div className="theme loader mb-4">
                                                    <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                                <DataTable
                                                    highlightOnHover
                                                    className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                           border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                                    records={upcomingData}
                                                    columns={[
                                                        {
                                                            accessor: 'reference_no',
                                                            title: 'Booking ID',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking ID </span>
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline color-text" onClick={() => handleActionClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline color-text" onClick={() => handleActionClick(rowData)}>
                                                                                {rowData.reference_no}
                                                                            </a>
                                                                        </span>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'created_type',
                                                            title: 'Raised by',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                let value = row.created_type || 'NA';

                                                                if (typeof value === 'string') {
                                                                    const lowerValue = value.toLowerCase();
                                                                    if (lowerValue === 'taxivaxi') {
                                                                        value = 'Cotrav (offline)';
                                                                    } else if (lowerValue === 'employee') {
                                                                        value = 'Employee (online)';
                                                                    } else if (lowerValue === 'spoc') {
                                                                        value = 'Spoc (online)';
                                                                    } else {
                                                                        value = capitalizeFirstLetter(value); // fallback with formatting
                                                                    }
                                                                }

                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Raised by</span>
                                                                            <span className="data">{value}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return value;
                                                                }
                                                            },
                                                        },

                                                        {
                                                            accessor: 'user_name',
                                                            title: 'Spoc Name',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const spocname = () => {
                                                                    if (row.created_type == 'spoc' || row.created_type == 'Spoc') {
                                                                        return <span>{row.user_name}</span>;
                                                                    } else {
                                                                        return <span>{row.user_name}</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Spoc Name </span>
                                                                            <span className="data">{spocname()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return spocname(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'city',
                                                            title: 'City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">City </span>
                                                                            <span className="data">{row.city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'booking_date',
                                                            title: 'Booking Date',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking Date</span>
                                                                            <span className="data">{formatDate(row.booking_date)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.booking_date); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'arrival_datetime',
                                                            title: 'Check-In Date|Time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Check-In Date|Time</span>
                                                                            <span className="data">{formatDate(row.arrival_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.arrival_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'dep_datetime',
                                                            title: 'Check-Out Date|Time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Check-Out Date|Time</span>
                                                                            <span className="data">{formatDate(row.dep_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.dep_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'room_occupancy',
                                                            title: 'Room Occupancy',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Room Occupancy</span>
                                                                            <span className="data">{row.room_occupancy}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.room_occupancy; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'days',
                                                            title: 'No of nights',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">No of nights</span>
                                                                            <span className="data">{row.days}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.days; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_company',
                                                            title: 'Client Approval Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const companystatus = () => {
                                                                    if (rowData.status_company === 'Approved') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'green' }}>Approved</span>
                                                                                <p>
                                                                                    (
                                                                                    {rowData.auth_accept_time === '0000-00-00 00:00:00' ||
                                                                                    rowData.auth_accept_time === 'NA' ||
                                                                                    rowData.auth_accept_time === null
                                                                                        ? 'NA'
                                                                                        : formatDate(rowData.auth_accept_time)}
                                                                                    )
                                                                                </p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_company === 'Pending for Approval') {
                                                                        return <span style={{ color: 'orange' }}>Approval | Pending</span>;
                                                                    } else if (rowData.status_company === 'Accepted') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'Blue' }}>Accepted</span>
                                                                                <p>({formatDate(rowData.taxivaxi_accept_time)})</p>
                                                                            </>
                                                                        );
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Client Approval Status </span>
                                                                            <span className="data">{companystatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return companystatus(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_tv',
                                                            title: 'Vendor Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const cotravstatus = () => {
                                                                    if (rowData.status_tv === 'Assigned') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'green' }}>Assigned</span>
                                                                                <p>({formatDate(rowData.taxivaxi_assign_time)})</p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_tv === 'Pending') {
                                                                        return <span style={{ color: 'Orange' }}>Pending</span>;
                                                                    } else if (rowData.status_tv === 'Accepted') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'Blue' }}>Accepted</span>
                                                                                <p>({formatDate(rowData.taxivaxi_accept_time)})</p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_tv === 'NA') {
                                                                        return <span style={{ color: 'Black' }}>NA</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Vendor Status </span>
                                                                            <span className="data">{cotravstatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return cotravstatus(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'cancel_booking',
                                                            title: 'Cancel Booking',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const Rejectbooking = () => {
                                                                    const id = rowData.id;
                                                                    // const Createdby = row;
                                                                    const { status_tv } = rowData;
                                                                    const { created_type } = rowData;
                                                                    if (created_type === 'spoc' || created_type === 'Spoc' || status_tv == 'Accepted' || status_tv == 'Assigned') {
                                                                        return null; // Hide the Cancel button
                                                                    }
                                                                    return (
                                                                        // // isCancelled ? (
                                                                        //   <p style={{ color: 'red' }}>
                                                                        //     Cancel
                                                                        //   </p>

                                                                        // ) : (
                                                                        <button className="btn btn-danger datatable-icon danger" onClick={() => handleCancelspoc(rowData)}>
                                                                            Cancel
                                                                        </button>
                                                                        // )
                                                                    );
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Cancel Booking</span>
                                                                            <span className="data">{Rejectbooking()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return Rejectbooking(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'details',
                                                            title: 'Details',
                                                            sortable: false,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Check Out </span>
                                                                            <span className="data">
                                                                                {' '}
                                                                                <button className="btn btn-primary datatable-icon details-button" onClick={() => handleActionClick1(rowData)}>
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button className="btn btn-primary details-button" onClick={() => handleActionClick1(rowData)}>
                                                                            Details
                                                                        </button>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                    ]}
                                                    totalRecords={filteredUpcomingRecords.length}
                                                    recordsPerPage={pageSize}
                                                    page={page}
                                                    onPageChange={(p) => setPage(p)}
                                                    recordsPerPageOptions={PAGE_SIZES}
                                                    onRecordsPerPageChange={setPageSize}
                                                    sortStatus={JourneysortStatus}
                                                    onSortStatusChange={setJourneySortStatus}
                                                    minHeight={200}
                                                    paginationText={({ from, to, totalRecords }) => `Showing ${from} to ${to} of ${totalRecords} entries`}
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </Tab.Panel>
                            <Tab.Panel>
                                <div>
                                    <div className="panel">
                                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                                            <div className="ltr:ml-auto rtl:mr-auto">
                                                <input
                                                    type="text"
                                                    className="form-input w-auto shadow search-width"
                                                    placeholder="Search..."
                                                    value={search}
                                                    onChange={(e) => setSearch(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        {loading ? ( // Display loader if loading state is true
                                            <div className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-white bg-opacity-70">
                                                <div className="theme loader mb-4">
                                                    <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                                <DataTable
                                                    highlightOnHover
                                                    className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                           border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                                    records={archivedData}
                                                    columns={[
                                                        {
                                                            accessor: 'reference_no',
                                                            title: 'Booking ID',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking ID </span>
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline color-text" onClick={() => handleActionClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline color-text" onClick={() => handleActionClick(rowData)}>
                                                                                {rowData.reference_no}
                                                                            </a>
                                                                        </span>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'created_type',
                                                            title: 'Raised by',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                let value = row.created_type || 'NA';

                                                                if (typeof value === 'string') {
                                                                    const lowerValue = value.toLowerCase();
                                                                    if (lowerValue === 'taxivaxi') {
                                                                        value = 'Cotrav (offline)';
                                                                    } else if (lowerValue === 'employee') {
                                                                        value = 'Employee (online)';
                                                                    } else if (lowerValue === 'spoc') {
                                                                        value = 'Spoc (online)';
                                                                    } else {
                                                                        value = capitalizeFirstLetter(value); // fallback with formatting
                                                                    }
                                                                }

                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Raised by</span>
                                                                            <span className="data">{value}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return value;
                                                                }
                                                            },
                                                        },

                                                        {
                                                            accessor: 'user_name',
                                                            title: 'Spoc Name',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const spocname = () => {
                                                                    if (row.created_type == 'spoc' || row.created_type == 'Spoc') {
                                                                        return <span>{row.user_name}</span>;
                                                                    } else {
                                                                        return <span>{row.user_name}</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Spoc Name </span>
                                                                            <span className="data">{spocname()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return spocname(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'city',
                                                            title: 'City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">City </span>
                                                                            <span className="data">{row.city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'booking_date',
                                                            title: 'Booking Date',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking Date</span>
                                                                            <span className="data">{formatDate(row.booking_date)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.booking_date); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'arrival_datetime',
                                                            title: 'Check-In Date|Time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Check-In Date|Time</span>
                                                                            <span className="data">{formatDate(row.arrival_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.arrival_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'dep_datetime',
                                                            title: 'Check-Out Date|Time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Check-Out Date|Time</span>
                                                                            <span className="data">{formatDate(row.dep_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.dep_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'room_occupancy',
                                                            title: 'Room Occupancy',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Room Occupancy</span>
                                                                            <span className="data">{row.room_occupancy}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.room_occupancy; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'days',
                                                            title: 'No of nights',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">No of nights</span>
                                                                            <span className="data">{row.days}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.days; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_company',
                                                            title: 'Client Approval Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const companystatus = () => {
                                                                    if (rowData.status_company === 'Approved') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'green' }}>Approved</span>
                                                                                <p>
                                                                                    (
                                                                                    {rowData.auth_accept_time === '0000-00-00 00:00:00' ||
                                                                                    rowData.auth_accept_time === 'NA' ||
                                                                                    rowData.auth_accept_time === null
                                                                                        ? 'NA'
                                                                                        : formatDate(rowData.auth_accept_time)}
                                                                                    )
                                                                                </p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_company === 'Pending for Approval') {
                                                                        return <span style={{ color: 'orange' }}>Approval Pending</span>;
                                                                    } else if (rowData.status_company === 'Cancelled | Approver') {
                                                                        return <span style={{ color: 'red' }}>Cancelled|Approver</span>;
                                                                    } else if (rowData.status_company === 'Cancelled | SPOC') {
                                                                        return <span style={{ color: 'red' }}>Cancelled | SPOC</span>;
                                                                    } else if (rowData.status_company === 'NA') {
                                                                        return <span style={{ color: 'Black' }}>NA</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Client Approval Status </span>
                                                                            <span className="data">{companystatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return companystatus(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_tv',
                                                            title: 'Vendor Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const cotravstatus = () => {
                                                                    if (rowData.status_tv === 'Assigned') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'green' }}>Assigned</span>
                                                                                <p>({formatDate(rowData.taxivaxi_assign_time)})</p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_tv === 'Pending') {
                                                                        return <span style={{ color: 'orange' }}>Pending</span>;
                                                                    } else if (rowData.status_tv === 'Accepted') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'Blue' }}>Accepted</span>
                                                                                <p>({formatDate(rowData.taxivaxi_accept_time)})</p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_tv === 'NA') {
                                                                        return <span style={{ color: 'Black' }}>NA</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Vendor Status </span>
                                                                            <span className="data">{cotravstatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return cotravstatus(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'details',
                                                            title: 'Details',
                                                            sortable: false,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Check Out </span>
                                                                            <span className="data">
                                                                                {' '}
                                                                                <button className="btn btn-primary datatable-icon details-button" onClick={() => handleActionClick2(rowData)}>
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button className="btn btn-primary details-button" onClick={() => handleActionClick2(rowData)}>
                                                                            Details
                                                                        </button>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                    ]}
                                                    totalRecords={filteredArchivedRecords.length}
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
                                <div>
                                    <div className="panel">
                                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                                            <div className="ltr:ml-auto rtl:mr-auto">
                                                <input
                                                    type="text"
                                                    className="form-input w-auto shadow search-width"
                                                    placeholder="Search..."
                                                    value={search}
                                                    onChange={(e) => setSearch(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        {loading ? ( // Display loader if loading state is true
                                            <div className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-white bg-opacity-70">
                                                <div className="theme loader mb-4">
                                                    <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                                <DataTable
                                                    highlightOnHover
                                                    className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                           border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                                    records={cancelledData}
                                                    columns={[
                                                        {
                                                            accessor: 'reference_no',
                                                            title: 'Booking ID',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking ID </span>
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline color-text" onClick={() => handleActionClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline color-text" onClick={() => handleActionClick(rowData)}>
                                                                                {rowData.reference_no}
                                                                            </a>
                                                                        </span>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'created_type',
                                                            title: 'Raised by',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                let value = row.created_type || 'NA';

                                                                if (typeof value === 'string') {
                                                                    const lowerValue = value.toLowerCase();
                                                                    if (lowerValue === 'taxivaxi') {
                                                                        value = 'Cotrav (offline)';
                                                                    } else if (lowerValue === 'employee') {
                                                                        value = 'Employee (online)';
                                                                    } else if (lowerValue === 'spoc') {
                                                                        value = 'Spoc (online)';
                                                                    } else {
                                                                        value = capitalizeFirstLetter(value); // fallback with formatting
                                                                    }
                                                                }

                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Raised by</span>
                                                                            <span className="data">{value}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return value;
                                                                }
                                                            },
                                                        },

                                                        {
                                                            accessor: 'user_name',
                                                            title: 'Spoc Name',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const spocname = () => {
                                                                    if (row.created_type == 'spoc' || row.created_type == 'Spoc') {
                                                                        return <span>{row.user_name}</span>;
                                                                    } else {
                                                                        return <span>{row.user_name}</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Spoc Name </span>
                                                                            <span className="data">{spocname()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return spocname(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'city',
                                                            title: 'City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">City </span>
                                                                            <span className="data">{row.city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'booking_date',
                                                            title: 'Booking Date',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking Date</span>
                                                                            <span className="data">{formatDate(row.booking_date)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.booking_date); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'arrival_datetime',
                                                            title: 'Check-In Date|Time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Check-In Date|Time</span>
                                                                            <span className="data">{formatDate(row.arrival_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.arrival_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'dep_datetime',
                                                            title: 'Check-Out Date|Time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Check-Out Date|Time</span>
                                                                            <span className="data">{formatDate(row.dep_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.dep_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'room_occupancy',
                                                            title: 'Room Occupancy',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Room Occupancy</span>
                                                                            <span className="data">{row.room_occupancy}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.room_occupancy; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'days',
                                                            title: 'No of nights',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">No of nights</span>
                                                                            <span className="data">{row.days}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.days; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_company',
                                                            title: 'Client Approval Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const companystatus = () => {
                                                                    if (rowData.status_company === 'Approved') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'green' }}>Approved</span>
                                                                                <p>
                                                                                    (
                                                                                    {rowData.auth_accept_time === '0000-00-00 00:00:00' ||
                                                                                    rowData.auth_accept_time === 'NA' ||
                                                                                    rowData.auth_accept_time === null
                                                                                        ? 'NA'
                                                                                        : formatDate(rowData.auth_accept_time)}
                                                                                    )
                                                                                </p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_company === 'TBA | Approved') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'red' }}>TBA | Approved</span>
                                                                                <p>
                                                                                    (
                                                                                    {rowData.auth_accept_time === '0000-00-00 00:00:00' ||
                                                                                    rowData.auth_accept_time === 'NA' ||
                                                                                    rowData.auth_accept_time === null
                                                                                        ? 'NA'
                                                                                        : formatDate(rowData.auth_accept_time)}
                                                                                    )
                                                                                </p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_company === 'Rejected | Approver') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'red' }}>Rejected|Approver</span>
                                                                                <p>({formatDate(rowData.auth_reject_time)})</p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_company === 'Cancelled | Approver') {
                                                                        return <span style={{ color: 'red' }}>Cancelled|Approver</span>;
                                                                    } else if (rowData.status_company === 'Cancelled | SPOC') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'red' }}>Cancelled | SPOC</span>
                                                                                <p>({formatDate(rowData.spoc_cancel_date)})</p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_company === 'Cancelled | Employee' || rowData.status_company == 'TBA | Cancelled | SPOC') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'red' }}>Cancelled | Employee</span>
                                                                                <p>
                                                                                    (
                                                                                    {rowData.employee_cancel_date === '0000-00-00 00:00:00' ||
                                                                                    rowData.employee_cancel_date === 'NA' ||
                                                                                    rowData.employee_cancel_date === null
                                                                                        ? 'NA'
                                                                                        : formatDate(rowData.employee_cancel_date)}
                                                                                    )
                                                                                </p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_company === 'NA') {
                                                                        return <span style={{ color: 'Black' }}>NA</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Client Approval Status </span>
                                                                            <span className="data">{companystatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return companystatus(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_tv',
                                                            title: 'Vendor Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const cotravstatus = () => {
                                                                    if (rowData.status_tv === 'Assigned') {
                                                                        return <span style={{ color: 'green' }}>Assigned</span>;
                                                                    } else if (rowData.status_tv === 'Cancelled | TaxiVaxi') {
                                                                        return <span style={{ color: 'Red' }}>Cancelled | TaxiVaxi</span>;
                                                                    } else if (rowData.status_tv === 'Rejected') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'Red' }}>Rejected</span>
                                                                                <p>({formatDate(rowData.taxivaxi_reject_time)})</p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_tv === 'Pending') {
                                                                        return <span style={{ color: 'Orange' }}>Pending</span>;
                                                                    } else if (rowData.status_tv === 'Accepted') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'Blue' }}>Accepted</span>
                                                                                <p>({formatDate(rowData.taxivaxi_accept_time)})</p>
                                                                            </>
                                                                        );
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Vendor Status </span>
                                                                            <span className="data">{cotravstatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return cotravstatus(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'details',
                                                            title: 'Details',
                                                            sortable: false,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Check Out </span>
                                                                            <span className="data">
                                                                                <button className="btn btn-primary datatable-icon details-button" onClick={() => handleActionClick3(rowData)}>
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button className="btn btn-primary details-button" onClick={() => handleActionClick3(rowData)}>
                                                                            Details
                                                                        </button>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                    ]}
                                                    totalRecords={filteredCancelledRecords.length}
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
                        </Tab.Panels>
                    </Tab.Group>
                </div>
            </div>
            {/* )} */}
        </div>
    );
};

export default Hotel;
