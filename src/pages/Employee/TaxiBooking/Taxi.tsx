import React, { useEffect, useState } from 'react';
import { Dialog, Tab, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import IconCode from '../../../components/Icon/IconCode';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { setPageTitle } from '../../../store/themeConfigSlice';
import { IRootState } from '../../../store';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import IconLoader from '../../../components/Icon/IconLoader';
import { API_BASE_URL } from '../../API';
import useAuth from '../../UseAuth';
import IconPlus from '../../../components/Icon/IconPlus';
import { FaStar } from 'react-icons/fa';
import IconX from '../../../components/Icon/IconX';
import Swal from 'sweetalert2';
interface SpocDetails {
    spoc_name: string;
}

interface RowData {
    [key: string]: any;
    spoc_details: SpocDetails;
}
interface InputState {
    Comment: string;
}
interface RowData {
    // [key: string]: string;
    bookingId: string;
    spocName: string;
    pickupDate: string;
    pickupLocation: string;
    departureLocation: string;
    companyStatus: string;
    taxivaxiStatus: string;
    status_tv: string;
    approved_date: string;
    assigned_date: string;
    status_company: string;
    booking_id: string;
    pickup_location: string;
    pickup_datetime: string;
    created_type: string;
    reference_no: string;
    drop_location: string;
    booking_date: string;
    tour_type: string;
    spoc_cancel_time: string;
    taxivaxi_accept_time: string;
    taxivaxi_reject_time: string;
    taxivaxi_assign_time: string;
    auth_reject_time: string;
    auth_accept_time: string;
}

const Taxi: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle(' Taxi Booking'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState<RowData[]>([]);
    const [archivedRecords, setArchivedRecords] = useState<RowData[]>([]);
    const [upcomingRecords, setUpcomingRecords] = useState<RowData[]>([]);
    const [cancelledRecords, setCancelledRecords] = useState<RowData[]>([]);
    const [modal1, setModal1] = useState(false);
    const [initialrecordsData, setInitialRecordsData] = useState<RowData[]>([]);
    const [archivedrecordsData, setArchivedRecordsData] = useState<RowData[]>([]);
    const [upcomingrecordsData, setUpcomingRecordsData] = useState<RowData[]>([]);
    const [cancelledrecordsData, setCancelledRecordsData] = useState<RowData[]>([]);
    const [search, setSearch] = useState('');
    const location = useLocation();
    const [message, setMessage] = useState('');
    const [message2, setMessage2] = useState('');
    const [fadeOut, setFadeOut] = useState(false);
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'booking_date', direction: 'desc' });
    const [JourneysortStatus, setJourneySortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'pickup_datetime', direction: 'asc' });
    const access_token = localStorage.getItem('employee_access_token');
    const employee_has_employee_booking_access = localStorage.getItem('employee_has_employee_booking_access');
    const employee_admin_id = localStorage.getItem('employee_admin_id');
    const currentRole = localStorage.getItem('currentRole');
    const is_local = localStorage.getItem(`${currentRole}_is_local`);
    const is_radio = localStorage.getItem(`${currentRole}_is_radio`);
    const is_outstation = localStorage.getItem(`${currentRole}_is_outstation`);
    const [loading, setloading] = useState(true);
    const { state } = location || {};
    const selectedIndex = state?.selectedIndex ?? 0;
    const [modal3, setmodal3] = useState(false);
    const [loading4, setLoading4] = useState(false);

    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body['main color']);
        document.documentElement.style.setProperty('--variable--bosy-text1', themeColor.Body['textColor']);
        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body['Hover-color']);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);
    }
    // const API_URL='http://demo.taxivaxi.com/mapi/v2_1';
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
                const type = 'cab';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                formData.append('type', type);

                const response = await fetch(`${API_BASE_URL}/employee/getAllEmployeeBookings`, {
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

    //Current
    useEffect(() => {
        // Fetch data from API
        fetchData();
    }, []);
    const fetchData = async () => {
        try {
            setloading(true);
            if (access_token) {
                // const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token
                const status = 'current'; // Replace this with your actual status
                const type = 'cab';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('status', status);
                formData.append('type', type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/employee/getAllEmployeeBookings`, {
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
                const currentbookings = data.Bookings;

                if (Array.isArray(currentbookings)) {
                    setInitialRecords(currentbookings);
                    setInitialRecordsData(currentbookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
        } catch (error) {
            // console.error('Error fetching data');
        }
    };

    //Upcoming
    useEffect(() => {
        // Fetch data from API
        fetchData2();
    }, []);
    const fetchData2 = async () => {
        try {
            setloading(true);
            if (access_token) {
                const status = 'upcoming';
                const type = 'cab';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('status', status);
                formData.append('type', type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/employee/getAllEmployeeBookings`, {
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
                const upcomingbookings = data.Bookings;

                if (Array.isArray(upcomingbookings)) {
                    setUpcomingRecords(upcomingbookings);
                    setUpcomingRecordsData(upcomingbookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
        } catch (error) {
            // console.error('Error fetching data');
        }
    };

    //Archived
    useEffect(() => {
        // Fetch data from API
        fetchData3();
    }, []);
    const fetchData3 = async () => {
        try {
            setloading(true);
            if (access_token) {
                //  const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token
                const status = 'completed'; // Replace this with your actual status
                const type = 'cab';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('status', status);
                formData.append('type', type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/employee/getAllEmployeeBookings`, {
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
                const completedbookings = data.Bookings;

                if (Array.isArray(completedbookings)) {
                    setArchivedRecords(completedbookings);
                    setArchivedRecordsData(completedbookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
        } catch (error) {
            // console.error('Error fetching data');
        }
    };

    //Cancelled
    useEffect(() => {
        // Fetch data from API
        fetchData4();
    }, []);
    const fetchData4 = async () => {
        try {
            setloading(true);
            if (access_token) {
                //const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token
                const status = 'cancelled'; // Replace this with your actual status
                const type = 'cab';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('status', status);
                formData.append('type', type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/employee/getAllEmployeeBookings`, {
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
                const cancelledbookings = data.Bookings;
                // console.log(responseData);

                if (Array.isArray(cancelledbookings)) {
                    setCancelledRecords(cancelledbookings);
                    setCancelledRecordsData(cancelledbookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
        } catch (error) {
            // console.error('Error fetching data');
        }
    };

    // Datatable Sorting

    //current

    const parseDate = (dateStr: string | undefined | null): number => {
        if (!dateStr || typeof dateStr !== 'string') return 0; // Ensure the input is a valid string

        const parts = dateStr.split(' - '); // Ensure proper splitting
        if (parts.length !== 2) return 0; // Validate if both date and time parts exist

        const [datePart, timePart] = parts;

        return new Date(`${datePart} ${timePart}`).getTime() || 0; // Ensure valid date conversion
    };
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...initialRecords].sort((a, b) => parseDate(b.pickup_datetime) - parseDate(a.pickup_datetime));
        setInitialRecordsData(sortedData.slice(0, pageSize));
    }, [initialRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...initialRecords].sort((a, b) =>
            JourneysortStatus.direction === 'asc'
                ? parseDate(a[JourneysortStatus.columnAccessor]) - parseDate(b[JourneysortStatus.columnAccessor])
                : parseDate(b[JourneysortStatus.columnAccessor]) - parseDate(a[JourneysortStatus.columnAccessor])
        );

        setInitialRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, initialRecords, JourneysortStatus]);

    useEffect(() => {
        const filteredData = initialRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            JourneysortStatus.direction === 'asc'
                ? parseDate(a[JourneysortStatus.columnAccessor]) - parseDate(b[JourneysortStatus.columnAccessor])
                : parseDate(b[JourneysortStatus.columnAccessor]) - parseDate(a[JourneysortStatus.columnAccessor])
        );

        setInitialRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, initialRecords, JourneysortStatus]);

    //Upcoming
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...upcomingRecords].sort((a, b) => parseDate(b.pickup_datetime) - parseDate(a.pickup_datettime));
        setUpcomingRecordsData(sortedData.slice(0, pageSize));
    }, [upcomingRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...upcomingRecords].sort((a, b) =>
            JourneysortStatus.direction === 'asc'
                ? parseDate(a[JourneysortStatus.columnAccessor]) - parseDate(b[JourneysortStatus.columnAccessor])
                : parseDate(b[JourneysortStatus.columnAccessor]) - parseDate(a[JourneysortStatus.columnAccessor])
        );

        setUpcomingRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, upcomingRecords, JourneysortStatus]);

    useEffect(() => {
        const filteredData = upcomingRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            JourneysortStatus.direction === 'asc'
                ? parseDate(a[JourneysortStatus.columnAccessor]) - parseDate(b[JourneysortStatus.columnAccessor])
                : parseDate(b[JourneysortStatus.columnAccessor]) - parseDate(a[JourneysortStatus.columnAccessor])
        );

        setUpcomingRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, upcomingRecords, JourneysortStatus]);

    //Archived
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...archivedRecords].sort((a, b) => parseDate(b.booking_date) - parseDate(a.booking_date));
        setArchivedRecordsData(sortedData.slice(0, pageSize));
    }, [archivedRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...archivedRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? parseDate(a[sortStatus.columnAccessor]) - parseDate(b[sortStatus.columnAccessor])
                : parseDate(b[sortStatus.columnAccessor]) - parseDate(a[sortStatus.columnAccessor])
        );

        setArchivedRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, archivedRecords, sortStatus]);

    useEffect(() => {
        const filteredData = archivedRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? parseDate(a[sortStatus.columnAccessor]) - parseDate(b[sortStatus.columnAccessor])
                : parseDate(b[sortStatus.columnAccessor]) - parseDate(a[sortStatus.columnAccessor])
        );

        setArchivedRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, archivedRecords, sortStatus]);

    //Cancelled
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...cancelledRecords].sort((a, b) => parseDate(b.booking_date) - parseDate(a.booking_date));
        setCancelledRecordsData(sortedData.slice(0, pageSize));
    }, [cancelledRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...cancelledRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? parseDate(a[sortStatus.columnAccessor]) - parseDate(b[sortStatus.columnAccessor])
                : parseDate(b[sortStatus.columnAccessor]) - parseDate(a[sortStatus.columnAccessor])
        );

        setCancelledRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, cancelledRecords, sortStatus]);

    useEffect(() => {
        const filteredData = cancelledRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? parseDate(a[sortStatus.columnAccessor]) - parseDate(b[sortStatus.columnAccessor])
                : parseDate(b[sortStatus.columnAccessor]) - parseDate(a[sortStatus.columnAccessor])
        );

        setCancelledRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, cancelledRecords, sortStatus]);

    const handleActionClick = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Employee/Taxi/view/${rowData.booking_id}`, { state: { rowData } });
        const url = `/Employee/Taxi/view/${rowData.id}`;
        window.open(url, '_blank');
    };

    const handleActionClick1 = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Employee/Taxi/view/${rowData.booking_id}`, { state: { rowData } });
        const url = `/Employee/Taxi/view/${rowData.id}`;
        window.open(url, '_blank');
    };
    const handleActionClick2 = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Employee/Taxi/view/${rowData.booking_id}`, { state: { rowData } });
        const url = `/Employee/Taxi/view/${rowData.id}`;
        window.open(url, '_blank');
    };
    const handleActionClick3 = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Employee/Taxi/view/${rowData.booking_id}`, { state: { rowData } });
        const url = `/Employee/Taxi/view/${rowData.id}`;
        window.open(url, '_blank');
    };
    const handleAdd = () => {
        // Navigate to home page with data
        navigate(`/Employee/Taxi/AddTaxiBooking`);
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
    const [rating, setRating] = useState(0); // Track selected rating

    const handleRatingChange = (value: number) => {
        setRating(value); // Update rating state
    };
    const [selectedIssueType, setSelectedIssueType] = useState('');

    // Function to handle issue type change
    const handleIssueTypeChange = (e: any) => {
        setSelectedIssueType(e.target.value); // Update the selected issue type
    };
    const capitalizeFirstLetter = (text: string | null | undefined) => {
        if (!text) return 'NA'; // Handle null/undefined cases
        return text.charAt(0).toUpperCase() + text.slice(1);
    };
    const formatDateTime = (str: any) => {
        return str.replace(/-/g, '|');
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
        const { reference_no: referenceNo } = rowData;
        try {
            if (access_token) {
                const reference_no = rowData.reference_no;
                const id = rowData.booking_id;
                // console.log(id);
                // console.log(reference_no);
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
                    const response = await fetch(`${API_BASE_URL}/employee/rejectEmployeeTaxiBooking`, {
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

                    {/* The rest of your component */}
                </div>
                <div className="mb-5">
                    {(is_local == '1' || is_outstation == '1' || is_radio == '1') && (
                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                            <div className="ltr:ml-auto rtl:mr-auto">
                                <button className="btn btn-success test2 mr-2 w-auto button_color" onClick={handleAdd}>
                                    Add Taxi Booking
                                </button>
                            </div>
                        </div>
                    )}
                    <Tab.Group defaultIndex={selectedIndex}>
                        <Tab.List className="font-bold mt-3 flex flex-wrap gap-0.5 border-b border-white-light dark:border-[#191e3a] justify-center">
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
                                        Archived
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
                                        Cancelled
                                        {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                    </button>
                                )}
                            </Tab>
                        </Tab.List>
                        <Tab.Panels>
                            <Tab.Panel key="current">
                                <div>
                                    {/* <div className="panel mt-6"> */}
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
                                                    records={initialrecordsData}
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
                                                            accessor: 'tour_type',
                                                            title: 'Usage Type	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const Tourtype = () => {
                                                                    if (row.tour_type === 'Local') {
                                                                        return (
                                                                            <span>
                                                                                {row.tour_type} <br />
                                                                                <>({row.rate_name})</>
                                                                            </span>
                                                                        );
                                                                    } else {
                                                                        return row.tour_type;
                                                                    }
                                                                }; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Usage Type</span>
                                                                            <span className="data">{Tourtype()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return Tourtype(); // or return an empty string, or a different JSX element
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
                                                            accessor: 'spoc_details.spoc_name',
                                                            title: 'Spoc Name',
                                                            sortable: true,
                                                            render: (row: RowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const spocName = row.spoc_details?.spoc_name || 'Unknown';
                                                                const spocname = () => {
                                                                    if (row.created_type == 'spoc' || row.created_type == 'Spoc') {
                                                                        return <span>{spocName}</span>;
                                                                    } else {
                                                                        return <span>{spocName}</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Spoc Name</span>
                                                                            <span className="data">{spocname()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return spocname(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'booking_date',
                                                            title: 'Booking Date|Time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking Date|Time </span>
                                                                            <span className="data">{formatDateTime(row.booking_date)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDateTime(row.booking_date); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'pickup_datetime',
                                                            title: 'Pickup Date|Time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Pickup Date|Time </span>
                                                                            <span className="data">{formatDateTime(row.pickup_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDateTime(row.pickup_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'pickup_location',
                                                            title: 'Pickup Location',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Pickup Location </span>
                                                                            <span className="data">{row.pickup_location}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.pickup_location; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'drop_location',
                                                            title: 'Drop Location',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Drop Location </span>
                                                                            <span className="data">{row.drop_location || 'NA'}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.drop_location || 'NA'; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_company',
                                                            title: 'Client Approval Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const companyStatus = () => {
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
                                                                    } else if (rowData.status_company === 'Rejected | Approver') {
                                                                        return <span style={{ color: 'red' }}>Rejected | Approver</span>;
                                                                    } else if (rowData.status_company === 'Cancelled | SPOC') {
                                                                        return <span style={{ color: 'red' }}>Cancelled | SPOC</span>;
                                                                    } else if (rowData.status_company === 'NA') {
                                                                        return <span style={{ color: 'orange' }}>Pending</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Client Approval Status </span>
                                                                            <span className="data">{companyStatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return companyStatus(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_tv',
                                                            title: 'Vendor Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const cotravStatus = () => {
                                                                    if (rowData.status_tv === 'Assigned') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'green' }}>Assigned</span>
                                                                                <p>
                                                                                    (
                                                                                    {rowData.taxivaxi_assign_time === '0000-00-00 00:00:00' ||
                                                                                    rowData.taxivaxi_assign_time === 'NA' ||
                                                                                    rowData.taxivaxi_assign_time === null
                                                                                        ? 'NA'
                                                                                        : formatDate(rowData.taxivaxi_assign_time)}
                                                                                    )
                                                                                </p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_tv === 'NA') {
                                                                        return <span style={{ color: 'orange' }}>Pending</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Vendor Status </span>
                                                                            <span className="data">{cotravStatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return cotravStatus(); // or return an empty string, or a different JSX element
                                                                }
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
                                                                            <span className="label">Detail </span>
                                                                            <span className="data">
                                                                                <button
                                                                                    key={rowData.booking_id}
                                                                                    className="btn btn-primary button_color datatable-icon"
                                                                                    onClick={() => handleActionClick(rowData)}
                                                                                >
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button key={rowData.booking_id} className="btn btn-primary button_color" onClick={() => handleActionClick(rowData)}>
                                                                            Details
                                                                        </button>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                    ]}
                                                    totalRecords={initialRecords.length}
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
                            <Tab.Panel key="upcoming">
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
                                                    records={upcomingrecordsData}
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
                                                            accessor: 'tour_type',
                                                            title: 'Usage Type	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const Tourtype = () => {
                                                                    if (row.tour_type === 'Local') {
                                                                        return (
                                                                            <span>
                                                                                {row.tour_type} <br />
                                                                                <>({row.rate_name})</>
                                                                            </span>
                                                                        );
                                                                    } else {
                                                                        return row.tour_type;
                                                                    }
                                                                }; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Usage Type</span>
                                                                            <span className="data">{Tourtype()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return Tourtype(); // or return an empty string, or a different JSX element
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
                                                            accessor: 'spoc_details.spoc_name',
                                                            title: 'Spoc Name',
                                                            sortable: true,
                                                            render: (row: RowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const spocName = row.spoc_details?.spoc_name || 'Unknown';
                                                                const spocname = () => {
                                                                    if (row.created_type == 'spoc' || row.created_type == 'Spoc') {
                                                                        return <span>{spocName}</span>;
                                                                    } else {
                                                                        return <span>{spocName}</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Spoc Name</span>
                                                                            <span className="data">{spocname()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return spocname(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'booking_date',
                                                            title: 'Booking Date|Time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking Date|Time </span>
                                                                            <span className="data">{formatDateTime(row.booking_date)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDateTime(row.booking_date); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },

                                                        {
                                                            accessor: 'pickup_datetime',
                                                            title: 'Pickup Date|Time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Pickup Date|Time </span>
                                                                            <span className="data">{formatDateTime(row.pickup_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDateTime(row.pickup_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'pickup_location',
                                                            title: 'Pickup Location',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Pickup Location </span>
                                                                            <span className="data">{row.pickup_location}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.pickup_location; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'drop_location',
                                                            title: 'Drop Location',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Drop Location </span>
                                                                            <span className="data">{row.drop_location || 'NA'}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.drop_location || 'NA'; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_company',
                                                            title: 'Client Approval Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const companyStatus = () => {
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
                                                                    } else if (rowData.status_company === 'Approval Pending') {
                                                                        return <span style={{ color: 'orange' }}>Approval | Pending</span>;
                                                                    } else if (rowData.status_company === 'NA') {
                                                                        return <span style={{ color: 'black' }}>NA</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Client Approval Status </span>
                                                                            <span className="data">{companyStatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return companyStatus(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_tv',
                                                            title: 'Vendor Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const cotravStatus = () => {
                                                                    if (rowData.status_tv === 'Assigned') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'green' }}>Assigned</span>
                                                                                <p>
                                                                                    (
                                                                                    {rowData.auth_accept_time === '0000-00-00 00:00:00' ||
                                                                                    rowData.taxivaxi_assign_time === 'NA' ||
                                                                                    rowData.taxivaxi_assign_time === null
                                                                                        ? 'NA'
                                                                                        : formatDate(rowData.taxivaxi_assign_time)}
                                                                                    )
                                                                                </p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_tv === 'Pending') {
                                                                        return <span style={{ color: 'Orange' }}>Pending</span>;
                                                                    } else if (rowData.status_tv === 'Accepted') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'blue' }}>Accepted</span>
                                                                                <p>
                                                                                    (
                                                                                    {rowData.taxivaxi_accept_time === '0000-00-00 00:00:00' ||
                                                                                    rowData.auth_accept_time === 'NA' ||
                                                                                    rowData.taxivaxi_accept_time === null
                                                                                        ? 'NA'
                                                                                        : formatDate(rowData.taxivaxi_accept_time)}
                                                                                    )
                                                                                </p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_tv === 'NA') {
                                                                        return <span style={{ color: 'orange' }}>Pending</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Vendor Status </span>
                                                                            <span className="data">{cotravStatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return cotravStatus(); // or return an empty string, or a different JSX element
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
                                                                    const id = rowData.booking_id;
                                                                    // const Createdby = row;
                                                                    const { created_type } = rowData;
                                                                    const { status_tv } = rowData;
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
                                                                            <span className="label">Detail </span>
                                                                            <span className="data">
                                                                                {' '}
                                                                                <button
                                                                                    key={rowData.booking_id}
                                                                                    className="btn btn-primary button_color datatable-icon"
                                                                                    onClick={() => handleActionClick1(rowData)}
                                                                                >
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button key={rowData.booking_id} className="btn btn-primary button_color" onClick={() => handleActionClick1(rowData)}>
                                                                            Details
                                                                        </button>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                    ]}
                                                    totalRecords={upcomingRecords.length}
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
                                    </div>{' '}
                                </div>
                            </Tab.Panel>
                            <Tab.Panel key="archived">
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
                                                    records={archivedrecordsData}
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
                                                            accessor: 'tour_type',
                                                            title: 'Usage Type	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                const Tourtype = () => {
                                                                    if (row.tour_type === 'Local') {
                                                                        return (
                                                                            <span>
                                                                                {row.tour_type} <br />
                                                                                <>({row.rate_name})</>
                                                                            </span>
                                                                        );
                                                                    } else {
                                                                        return row.tour_type;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Usage Type</span>
                                                                            <span className="data">{Tourtype()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return Tourtype(); // or return an empty string, or a different JSX element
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
                                                            accessor: 'spoc_details.spoc_name',
                                                            title: 'Spoc Name',
                                                            sortable: true,
                                                            render: (row: RowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const spocName = row.spoc_details?.spoc_name || 'Unknown';
                                                                const spocname = () => {
                                                                    if (row.created_type == 'spoc' || row.created_type == 'Spoc') {
                                                                        return <span>{spocName}</span>;
                                                                    } else {
                                                                        return <span>{spocName}</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Spoc Name</span>
                                                                            <span className="data">{spocname()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return spocname(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'booking_date',
                                                            title: 'Booking Date|Time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking Date|Time </span>
                                                                            <span className="data">{formatDateTime(row.booking_date)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDateTime(row.booking_date); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'pickup_datetime',
                                                            title: 'Pickup Date|Time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Pickup Date|Time </span>
                                                                            <span className="data">{formatDateTime(row.pickup_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDateTime(row.pickup_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'pickup_location',
                                                            title: 'Pickup Location',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Pickup Location </span>
                                                                            <span className="data">{row.pickup_location}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.pickup_location; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'drop_location',
                                                            title: 'Drop Location',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Drop Location </span>
                                                                            <span className="data">{row.drop_location || 'NA'}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.drop_location || 'NA'; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_company',
                                                            title: 'Client Approval Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const companyStatus = () => {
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
                                                                    } else if (rowData.status_company === 'Approval Pending') {
                                                                        return <span style={{ color: 'orange' }}>Approval Pending</span>;
                                                                    } else if (rowData.status_company === 'Cancelled | Approver') {
                                                                        return <span style={{ color: 'red' }}>Cancelled|Approver</span>;
                                                                    } else if (rowData.status_company === 'Cancelled | SPOC') {
                                                                        return <span style={{ color: 'red' }}>Cancelled | SPOC</span>;
                                                                    } else if (rowData.status_company === 'NA') {
                                                                        return <span style={{ color: 'orange' }}>pending</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Client Approval Status </span>
                                                                            <span className="data">{companyStatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return companyStatus(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_tv',
                                                            title: 'Vendor Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const cotravStatus = () => {
                                                                    if (rowData.status_tv === 'Assigned') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'green' }}>Assigned</span>
                                                                                <p>
                                                                                    (
                                                                                    {rowData.auth_accept_time === '0000-00-00 00:00:00' ||
                                                                                    rowData.taxivaxi_assign_time === 'NA' ||
                                                                                    rowData.taxivaxi_assign_time === null
                                                                                        ? 'NA'
                                                                                        : formatDate(rowData.taxivaxi_assign_time)}
                                                                                    )
                                                                                </p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_tv === 'Accepted') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'blue' }}>Accepted</span>
                                                                                <p>
                                                                                    (
                                                                                    {rowData.taxivaxi_assign_time === '0000-00-00 00:00:00' ||
                                                                                    rowData.taxivaxi_accept_time === 'NA' ||
                                                                                    rowData.taxivaxi_accept_time === null
                                                                                        ? 'NA'
                                                                                        : formatDate(rowData.taxivaxi_accept_time)}
                                                                                    )
                                                                                </p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_tv === 'Pending') {
                                                                        return <span style={{ color: 'orange' }}>Pending</span>;
                                                                    } else if (rowData.status_tv === 'NA') {
                                                                        return <span style={{ color: 'orange' }}>Pending</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Vendor Status </span>
                                                                            <span className="data">{cotravStatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return cotravStatus(); // or return an empty string, or a different JSX element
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
                                                                            <span className="label">Detail </span>
                                                                            <span className="data">
                                                                                <button
                                                                                    key={rowData.booking_id}
                                                                                    className="btn btn-primary button_color datatable-icon"
                                                                                    onClick={() => handleActionClick2(rowData)}
                                                                                >
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button key={rowData.booking_id} className="btn btn-primary button_color" onClick={() => handleActionClick2(rowData)}>
                                                                            Details
                                                                        </button>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                    ]}
                                                    totalRecords={archivedRecords.length}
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
                            <Tab.Panel key="cancelled">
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
                                                    records={cancelledrecordsData}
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
                                                            accessor: 'tour_type',
                                                            title: 'Usage Type	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const Tourtype = () => {
                                                                    if (row.tour_type === 'Local') {
                                                                        return (
                                                                            <span>
                                                                                {row.tour_type} <br />
                                                                                <>({row.rate_name})</>
                                                                            </span>
                                                                        );
                                                                    } else {
                                                                        return row.tour_type;
                                                                    }
                                                                }; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Usage Type</span>
                                                                            <span className="data">{Tourtype()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return Tourtype(); // or return an empty string, or a different JSX element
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
                                                            accessor: 'spoc_details.spoc_name',
                                                            title: 'Spoc Name',
                                                            sortable: true,
                                                            render: (row: RowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const spocName = row.spoc_details?.spoc_name || 'Unknown';
                                                                const spocname = () => {
                                                                    if (row.created_type == 'spoc' || row.created_type == 'Spoc') {
                                                                        return <span>{spocName}</span>;
                                                                    } else {
                                                                        return <span>{spocName}</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Spoc Name</span>
                                                                            <span className="data">{spocname()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return spocname(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'booking_date',
                                                            title: 'Booking Date|Time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking Date|Time </span>
                                                                            <span className="data">{formatDateTime(row.booking_date)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDateTime(row.booking_date); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'pickup_datetime',
                                                            title: 'Pickup Date|Time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Pickup Date|Time </span>
                                                                            <span className="data">{formatDateTime(row.pickup_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDateTime(row.pickup_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'pickup_location',
                                                            title: 'Pickup Location',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Pickup Location </span>
                                                                            <span className="data">{row.pickup_location}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.pickup_location; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'drop_location',
                                                            title: 'Drop Location',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Drop Location </span>
                                                                            <span className="data">{row.drop_location || 'NA'}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.drop_location || 'NA'; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_company',
                                                            title: 'Client Approval Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const companyStatus = () => {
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
                                                                    } else if (rowData.status_company === 'Rejected | Approver') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'red' }}>Rejected | Approver</span>
                                                                                <p>
                                                                                    (
                                                                                    {rowData.auth_accept_time === '0000-00-00 00:00:00' ||
                                                                                    rowData.auth_reject_time === 'NA' ||
                                                                                    rowData.auth_reject_time === null
                                                                                        ? 'NA'
                                                                                        : formatDate(rowData.auth_accept_time)}
                                                                                    )
                                                                                </p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_company === 'Cancelled | SPOC') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'red' }}>Cancelled | Spoc</span>
                                                                                <p>
                                                                                    (
                                                                                    {rowData.spoc_cancel_time === '0000-00-00 00:00:00' ||
                                                                                    rowData.spoc_cancel_time === 'NA' ||
                                                                                    rowData.spoc_cancel_time === null
                                                                                        ? 'NA'
                                                                                        : formatDate(rowData.spoc_cancel_time)}
                                                                                    )
                                                                                </p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_company === 'Cancelled | Employee') {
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
                                                                        return <span style={{ color: 'black' }}>NA</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Client Approval Status </span>
                                                                            <span className="data">{companyStatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return companyStatus(); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_tv',
                                                            title: 'Vendor Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const cotravStatus = () => {
                                                                    if (rowData.status_tv === 'Assigned') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'green' }}>Assigned</span>
                                                                                <p>
                                                                                    (
                                                                                    {rowData.taxivaxi_assign_time === '0000-00-00 00:00:00' ||
                                                                                    rowData.taxivaxi_assign_time === 'NA' ||
                                                                                    rowData.taxivaxi_assign_time === null
                                                                                        ? 'NA'
                                                                                        : formatDate(rowData.taxivaxi_assign_time)}
                                                                                    )
                                                                                </p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_tv === 'Rejected') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'Red' }}>Rejected</span>
                                                                                <p>
                                                                                    (
                                                                                    {rowData.taxivaxi_reject_time === '0000-00-00 00:00:00' ||
                                                                                    rowData.taxivaxi_reject_time === 'NA' ||
                                                                                    rowData.taxivaxi_reject_time === null
                                                                                        ? 'NA'
                                                                                        : formatDate(rowData.taxivaxi_reject_time)}
                                                                                    )
                                                                                </p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_tv === 'NA') {
                                                                        return <span style={{ color: 'orange' }}>Pending</span>;
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Vendor Status </span>
                                                                            <span className="data">{cotravStatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return cotravStatus(); // or return an empty string, or a different JSX element
                                                                }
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
                                                                            <span className="label">Detail </span>
                                                                            <span className="data">
                                                                                <button
                                                                                    key={rowData.booking_id}
                                                                                    className="btn btn-primary button_color datatable-icon"
                                                                                    onClick={() => handleActionClick3(rowData)}
                                                                                >
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button key={rowData.booking_id} className="btn btn-primary button_color" onClick={() => handleActionClick3(rowData)}>
                                                                            Details
                                                                        </button>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                    ]}
                                                    totalRecords={cancelledRecords.length}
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
            <div className="mb-5">
                <Transition appear show={modal1} as={Fragment}>
                    <Dialog as="div" open={modal1} onClose={() => {}}>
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
                                    enter="ease-out duration-330"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                            <div className="text-sm font-bold">Add FeedBack</div>
                                            <button type="button" className="text-white-dark hover:text-dark" onClick={() => setModal1(false)}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="button-container flex flex-row gap-3 mb-2 px-3 py-2 flex-wrap">
                                            {/* Issue Type Dropdown */}
                                            <div className="flex flex-row items-center w-full gap-4">
                                                <label htmlFor="issueTypeSelect" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    Issue Type
                                                </label>
                                                <select
                                                    id="issueTypeSelect"
                                                    className="form-select text-white-dark"
                                                    value={selectedIssueType}
                                                    onChange={handleIssueTypeChange} // Handle dropdown change
                                                >
                                                    <option value="">--Select One--</option>
                                                    <option value="Refuse To Switch On AC">Refused To Switch On AC</option>
                                                    <option value="Cab Quality">Uncleaned / Unhygienic car interiors</option>
                                                    <option value="Driver Quality">Impolite and Rude Driver</option>
                                                    <option value="Delayed Pickup">Delayed Pickup</option>
                                                    <option value="Unsafe Driving">Unsafe Driving</option>
                                                    <option value="Deined Digital Payment">Denied Digital Payment</option>
                                                    <option value="Others">Others</option>
                                                </select>
                                            </div>
                                            {selectedIssueType === 'Others' && (
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="commentInput" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Comment
                                                    </label>
                                                    <input
                                                        id="commentInput"
                                                        type="text"
                                                        placeholder="Enter Your Comment"
                                                        className="form-input"
                                                        // Add necessary handlers like onChange if needed
                                                    />
                                                </div>
                                            )}
                                            <div className="flex flex-row items-center w-full gap-4">
                                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    Rating
                                                </label>
                                                {[1, 2, 3, 4, 5].map((starValue) => (
                                                    <FaStar
                                                        key={starValue}
                                                        size={24}
                                                        className="cursor-pointer"
                                                        color={starValue <= rating ? '#FFD700' : '#C0C0C0'} // Gold for selected, Silver for unselected
                                                        onClick={() => handleRatingChange(starValue)} // Update rating on click
                                                    />
                                                ))}
                                            </div>

                                            <div className="ltr:ml-auto rtl:mr-auto">
                                                <button type="button" className="btn btn-primary mt-2">
                                                    Submit Feedback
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

            {/* )} */}
        </div>
    );
};

export default Taxi;
