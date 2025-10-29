import { Tab } from '@headlessui/react';
import React, { Fragment, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Await, useNavigate } from 'react-router-dom';
import { setPageTitle } from '../../../store/themeConfigSlice';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { formatDate } from '@fullcalendar/core';
import { IRootState } from '../../../store';
import IconLoader from '../../../components/Icon/IconLoader';
import { API_BASE_URL } from '../../API';
import { sortBy } from 'lodash';
import { CSVLink } from 'react-csv';
import Swal from 'sweetalert2';
import { Dialog, Transition } from '@headlessui/react';
import * as XLSX from 'xlsx';
import IconX from '../../../components/Icon/IconX';
import useAuth from '../../UseAuth';
import { BackgroundImage } from '@mantine/core';
import Employee from '../../Admin/Employee';
interface InputState {
    fromdate: string;
    todate: string;
    bookingtype: string;
    Comment: string;
}
interface RowData {
    [key: string]: string;
    bookingId: string;
    spocName: string;
    pickupDate: string;
    pickupLocation: string;
    departureLocation: string;
    companyStatus: string;
    taxivaxiStatus: string;
}
interface Assessment_code {
    id: number;
    assessment_code: string;
}
interface InputState {
    fromdate: string;
    todate: string;
    bookingtype: string;
    people_id: string;
    Assessment_code: string;
    Data: string;
}
interface Booking {
    booking_datetime: string;
    date_of_journey: string;
    // Add other properties as needed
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
    flight_option_fare_id: string;
}
interface TravelPolicy {
    flight_budget: string;
    people_name: string;
}
const Flight: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    useEffect(() => {
        dispatch(setPageTitle('Flight Booking'));
    }, [dispatch]);
    function formatDate2(date: string | Date): string {
        const options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short', year: 'numeric' };
        return new Date(date).toLocaleDateString('en-GB', options);
    }
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    //filtered
    const [filteredAssignedRecords, setFilteredAssignedRecords] = useState<RowData[]>([]);
    const [filteredUnassignedRecords, setFilteredUnassignedRecords] = useState<RowData[]>([]);
    const [filteredArchivedRecords, setFilteredArchivedRecords] = useState<RowData[]>([]);
    const [filteredCancelledRecords, setFilteredCancelledRecords] = useState<RowData[]>([]);
    const [filteredSpocapproRecords, setFilteredSpocapproRecords] = useState<RowData[]>([]);
    const [filteredAdminapproRecords, setFilteredAdminapproRecords] = useState<RowData[]>([]);
    const [filteredUnbilledRecords, setFilteredUnbilledRecords] = useState<RowData[]>([]);
    const [filteredPendingRecords, setFilteredPendingRecords] = useState<RowData[]>([]);
    const [filteredBillunpaidRecords, setFilteredBillunpaidRecords] = useState<RowData[]>([]);
    const [filteredBillpaidRecords, setFilteredBillpaidRecords] = useState<RowData[]>([]);

    const [assignedRecords, setassignedRecords] = useState<RowData[]>([]);
    const [unassignedRecords, setUnassignedRecords] = useState<RowData[]>([]);
    const [archivedRecords, setArchivedRecords] = useState<RowData[]>([]);
    const [cancelledRecords, setCancelledRecords] = useState<RowData[]>([]);
    const [spocapproRecords, setSpocapproRecords] = useState<RowData[]>([]);
    const [adminapproRecords, setAdminapproRecords] = useState<RowData[]>([]);
    const [unbilledRecords, setUnbilledRecords] = useState<RowData[]>([]);
    const [pendingRecords, setPendingRecords] = useState<RowData[]>([]);
    const [billunpaidRecords, setBillunpaidRecords] = useState<RowData[]>([]);
    const [billpaidRecords, setBillpaidRecords] = useState<RowData[]>([]);
    const [EmployeePolicy, setEmployeePolicy] = useState<any[]>([]);

    const [assignedrecordsData, setAssignedRecordsData] = useState<RowData[]>([]);
    const [unassignedrecordsData, setUnassignedRecordsData] = useState<RowData[]>([]);
    const [archivedrecordsData, setArchivedRecordsData] = useState<RowData[]>([]);
    const [cancelledrecordsData, setCancelledRecordsData] = useState<RowData[]>([]);
    const [unbilledrecordsData, setUnbilledRecordsData] = useState<RowData[]>([]);
    const [spocapprorecordsData, setSpocapproRecordsData] = useState<RowData[]>([]);
    const [adminapprorecordsData, setAdminapproRecordsData] = useState<RowData[]>([]);
    const [pendingrecordsData, setPendingRecordsData] = useState<RowData[]>([]);
    const [billunpaidrecordsData, setBillunpaidRecordsData] = useState<RowData[]>([]);
    const [billpaidrecordsData, setBillpaidRecordsData] = useState<RowData[]>([]);
    const [loading, setloading] = useState(true);
    const [loading2, setloading2] = useState(false);
    const [loading3, setloading3] = useState(false);
    const has_auth_level = localStorage.getItem('has_auth_level_after_options') ?? 0;
    const approver1_admin_id = localStorage.getItem('approver1_admin_id') || '';
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'booking_datetime', direction: 'desc' });
    const [JourneysortStatus, setJourneySortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'departure_date', direction: 'asc' });
    const access_token = localStorage.getItem('approver1_access_token') || '';
    const [modal1, setModal1] = useState(false);
    const currentRole = localStorage.getItem('currentRole');
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    if (storedThemeColor) {
        // Parse the string into an object
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body['main color']);
        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body['Hover-color']);
        // document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body["Hover-color"]);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);
    }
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

    const [InputValues, setInputValues] = useState<InputState>({
        fromdate: '',
        todate: '',
        bookingtype: '',
        people_id: '',
        Assessment_code: '',
        Data: '',
        Comment: '',
    });

    const [minDate, setMinDate] = useState<string>('');

    const handleInputChange = (field: string, value: any) => {
        setInputValues((prevValues) => ({ ...prevValues, [field]: value }));

        if (field === 'fromdate') {
            const fromDate = new Date(value);

            // Calculate min date (31 days after from date)
            const minDate = new Date(fromDate);
            minDate.setDate(fromDate.getDate() + 30);
            setMinDate(minDate.toISOString().split('T')[0]);
        }
    };

    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { value } = e.target;
        setInputValues((prevValues) => ({ ...prevValues, bookingtype: value }));
    };

    const Reporting = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('from_date', InputValues.fromdate);
                formData.append('to_date', InputValues.todate);
                formData.append('date_type', InputValues.Data);
                // formData.append('people_id', InputValues.people_id);
                formData.append('ass_code', InputValues.Assessment_code);

                const response = await fetch(`${API_BASE_URL}/flights/getSpocFlightBookingReport`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                // console.log(formData.toString());
                const responseData = await response.json();
                // console.log(responseData);
                return responseData.response.Bookings;
            }
        } catch (error) {
            // console.error('Error fetching data', error);
            throw error;
        }
    };

    const handleDownloadClick = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const data = await Reporting();
            // console.log('Fetched data:', data);
            if (data && Array.isArray(data)) {
                downloadExcel(data);
            } else {
                // console.error('No data to download');
            }
        } catch (error) {
            // console.error('Error downloading data:', error);
        }
    };

    const downloadExcel = (data: Booking[]) => {
        const worksheet = XLSX.utils.json_to_sheet(data);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Report');
        XLSX.writeFile(workbook, 'Flight_Report.xlsx');
    };
    const [invoiceStatus, setInvoiceStatus] = useState('');
    useEffect(() => {
        handleTabClick('1');
    }, []);
    const handleTabClick = (status: any) => {
        setInvoiceStatus(status);
    };

    const Reporting2 = async () => {
        try {
            if (invoiceStatus !== 'null' && access_token) {
                const is_invoice = '1';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('is_invoice', is_invoice);
                formData.append('invoice_status', invoiceStatus); // Use invoiceStatus here

                const response = await fetch(`${API_BASE_URL}/flights/getSpocFlightBookingReport`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                // console.log(formData.toString());

                const responseData = await response.json();
                // console.log(responseData);
                return responseData.response.Bookings;
            }
        } catch (error) {
            // console.error('Error fetching data', error);
            throw error;
        }
    };
    const handleDownloadClick2 = async (e: any) => {
        e.preventDefault();
        try {
            const data = await Reporting2();
            // console.log('Fetched data:', data);
            if (data && Array.isArray(data)) {
                downloadExcel2(data);
            } else {
                // console.error('No data to download');
            }
        } catch (error) {
            // console.error('Error downloading data:', error);
        }
    };

    const downloadExcel2 = (data: any) => {
        const worksheet = XLSX.utils.json_to_sheet(data);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Report');
        XLSX.writeFile(workbook, 'Flight_Report.xlsx');
    };
    const [hasSbtAccess, setHasSBTAccess] = useState('');
    useEffect(() => {
        // Fetch data from API
        fetchData();
    }, []);
    const fetchData = async () => {
        try {
            if (access_token) {
                setloading(true);
                // const access_token = '6b397908e5cd5e8ae6ccc113fbfbf6c2'; // Replace this with your actual access token
                // const booking_type = 'unassigned'; // Replace this with your actual status

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // formData.append('booking_type', booking_type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/flights/getAllAuthoneFlightBookings`, {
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
                const data2 = data.Bookings.has_auth_level_after_options;
                // console.log(data2);
                // const bookings = data.Bookings;
                const Unassignedbookings = data.Bookings.filter((booking: any) => booking.booking_type === 'unassigned');

                if (Array.isArray(Unassignedbookings)) {
                    setUnassignedRecords(Unassignedbookings);
                    setUnassignedRecordsData(Unassignedbookings.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }

                const bookings = data.Bookings.filter((booking: any) => booking);
                const assignedbookings = data.Bookings.filter((booking: any) => booking.booking_type == 'assigned');
                setOne(bookings);

                if (Array.isArray(assignedbookings)) {
                    setassignedRecords(assignedbookings);
                    setAssignedRecordsData(assignedbookings.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }
                const archivedbookings = data.Bookings.filter((booking: any) => booking.booking_type === 'archived');

                if (Array.isArray(archivedbookings)) {
                    setArchivedRecords(archivedbookings);
                    setArchivedRecordsData(archivedbookings.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }
                const rejectedbookings = data.Bookings.filter((booking: any) => booking.booking_type === 'rejected');

                if (Array.isArray(rejectedbookings)) {
                    setCancelledRecords(rejectedbookings);
                    setCancelledRecordsData(rejectedbookings.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }
                const spocunbilled = data.Bookings.filter((booking: any) => booking.booking_type === 'unbilled');

                // console.log(pendingBookings);
                if (Array.isArray(spocunbilled)) {
                    setSpocapproRecords(spocunbilled);
                    setSpocapproRecordsData(spocunbilled.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
                const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_admin_approval');

                // console.log(pendingBookings);
                if (Array.isArray(pendingBookings)) {
                    setAdminapproRecords(pendingBookings);
                    setAdminapproRecordsData(pendingBookings.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }
                const unbilled = data.Bookings.filter((booking: any) => booking.booking_type === 'cleared_for_billing');

                // console.log(pendingBookings);
                if (Array.isArray(unbilled)) {
                    setUnbilledRecords(unbilled);
                    setUnbilledRecordsData(unbilled.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }
                const Undercorreaction = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_correction');

                // console.log(pendingBookings);
                if (Array.isArray(Undercorreaction)) {
                    setPendingRecords(Undercorreaction);
                    setPendingRecordsData(Undercorreaction.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }
                const billedBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'billed');

                // console.log(pendingBookings);
                if (Array.isArray(billedBookings)) {
                    setBillunpaidRecords(billedBookings);
                    setBillunpaidRecordsData(billedBookings.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }
                const paid = data.Bookings.filter((booking: any) => booking.booking_type === 'paid');

                // console.log(pendingBookings);
                if (Array.isArray(paid)) {
                    setBillpaidRecords(paid);
                    setBillpaidRecordsData(paid.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }
                setloading(false);
            }
        } catch (error) {
            setloading(false);
            // console.error('Error fetching data');
        }
    };

    const sortData = (data: any[], column: string, direction: 'asc' | 'desc') => {
        return [...data].sort((a, b) => {
            const valueA = a[column];
            const valueB = b[column];

            if (!valueA || !valueB) return 0;

            // Check if the value is a date
            if (column.includes('date') || column.includes('datetime')) {
                return direction === 'asc' ? new Date(valueA).getTime() - new Date(valueB).getTime() : new Date(valueB).getTime() - new Date(valueA).getTime();
            }

            // Check if the value is a number
            if (!isNaN(Number(valueA)) && !isNaN(Number(valueB))) {
                return direction === 'asc' ? Number(valueA) - Number(valueB) : Number(valueB) - Number(valueA);
            }

            // Default: String sorting (case-insensitive)
            return direction === 'asc' ? valueA.toString().localeCompare(valueB.toString()) : valueB.toString().localeCompare(valueA.toString());
        });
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

    //Unassigned
    useEffect(() => {
        const lowerSearch = search.toLowerCase();
        const filtered = unassignedRecords.filter((item) =>
            [
                item.reference_no,
                item.user_name,
                item.created_type,
                item.from_city,
                item.to_city,
                item.status_company,
                item.status_taxivaxi,
                item.sub_total,
                item.billing_entity,
                item.passenger_details,
            ].some((value) => value?.toString().toLowerCase().includes(lowerSearch))
        );
        setFilteredUnassignedRecords(filtered);

        setPage(1);
    }, [search, unassignedRecords]);

    useEffect(() => {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        const sortedData = sortRecords(filteredUnassignedRecords, sortStatus);

        setUnassignedRecordsData(sortedData.slice(start, end));
    }, [filteredUnassignedRecords, sortStatus, page, pageSize]);

    //Assigned
    useEffect(() => {
        const lowerSearch = search.toLowerCase();
        const filtered = assignedRecords.filter((item) =>
            [
                item.reference_no,
                item.user_name,
                item.created_type,
                item.from_city,
                item.to_city,
                item.status_company,
                item.status_taxivaxi,
                item.sub_total,
                item.billing_entity,
                item.passenger_details,
            ].some((value) => value?.toString().toLowerCase().includes(lowerSearch))
        );
        setFilteredAssignedRecords(filtered);

        setPage(1);
    }, [search, assignedRecords]);

    useEffect(() => {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        const sortedData = sortRecords(filteredAssignedRecords, sortStatus);

        setAssignedRecordsData(sortedData.slice(start, end));
    }, [filteredAssignedRecords, sortStatus, page, pageSize]);

    const handleActionClick = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Approver_1/Flight/view/${rowData.id}`, { state: { rowData } });
        const url = `/Approver_1/Flight/view/${rowData.id}`;
        window.open(url, '_blank');
    };

    //Archived
    useEffect(() => {
        const lowerSearch = search.toLowerCase();
        const filtered = archivedRecords.filter((item) =>
            [
                item.reference_no,
                item.user_name,
                item.created_type,
                item.from_city,
                item.to_city,
                item.status_company,
                item.status_taxivaxi,
                item.sub_total,
                item.billing_entity,
                item.passenger_details,
            ].some((value) => value?.toString().toLowerCase().includes(lowerSearch))
        );
        setFilteredArchivedRecords(filtered);

        setPage(1);
    }, [search, archivedRecords]);

    useEffect(() => {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        const sortedData = sortRecords(filteredArchivedRecords, sortStatus);

        setArchivedRecordsData(sortedData.slice(start, end));
    }, [filteredArchivedRecords, sortStatus, page, pageSize]);

    const handleActionClick2 = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Approver_1/Flight/view/${rowData.id}`, { state: { rowData } });
        const url = `/Approver_1/Flight/view/${rowData.id}`;
        window.open(url, '_blank');
    };

    //Cancelled
    useEffect(() => {
        const lowerSearch = search.toLowerCase();
        const filtered = cancelledRecords.filter((item) =>
            [
                item.reference_no,
                item.user_name,
                item.created_type,
                item.from_city,
                item.to_city,
                item.status_company,
                item.status_taxivaxi,
                item.sub_total,
                item.billing_entity,
                item.passenger_details,
            ].some((value) => value?.toString().toLowerCase().includes(lowerSearch))
        );
        setFilteredCancelledRecords(filtered);

        setPage(1);
    }, [search, cancelledRecords]);

    useEffect(() => {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        const sortedData = sortRecords(filteredCancelledRecords, sortStatus);

        setCancelledRecordsData(sortedData.slice(start, end));
    }, [filteredCancelledRecords, sortStatus, page, pageSize]);

    const handleActionClick3 = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Approver_1/Flight/view/${rowData.id}`, { state: { rowData } });
        const url = `/Approver_1/Flight/view/${rowData.id}`;
        window.open(url, '_blank');
    };

    //Spocapproval
    useEffect(() => {
        const lowerSearch = search.toLowerCase();
        const filtered = spocapproRecords.filter((item) =>
            [
                item.reference_no,
                item.user_name,
                item.created_type,
                item.from_city,
                item.to_city,
                item.status_company,
                item.status_taxivaxi,
                item.sub_total,
                item.billing_entity,
                item.passenger_details,
            ].some((value) => value?.toString().toLowerCase().includes(lowerSearch))
        );
        setFilteredSpocapproRecords(filtered);

        setPage(1);
    }, [search, spocapproRecords]);

    useEffect(() => {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        const sortedData = sortRecords(filteredSpocapproRecords, sortStatus);

        setSpocapproRecordsData(sortedData.slice(start, end));
    }, [filteredSpocapproRecords, sortStatus, page, pageSize]);

    const handleActionClick4 = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Approver_1/Flight/view/${rowData.id}`, { state: { rowData } });
        const url = `/Approver_1/Flight/view/${rowData.id}`;
        window.open(url, '_blank');
    };

    //admin
    useEffect(() => {
        const lowerSearch = search.toLowerCase();
        const filtered = adminapproRecords.filter((item) =>
            [
                item.reference_no,
                item.user_name,
                item.created_type,
                item.from_city,
                item.to_city,
                item.status_company,
                item.status_taxivaxi,
                item.sub_total,
                item.billing_entity,
                item.passenger_details,
            ].some((value) => value?.toString().toLowerCase().includes(lowerSearch))
        );
        setFilteredAdminapproRecords(filtered);

        setPage(1);
    }, [search, adminapproRecords]);

    useEffect(() => {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        const sortedData = sortRecords(filteredAdminapproRecords, sortStatus);

        setAdminapproRecordsData(sortedData.slice(start, end));
    }, [filteredAdminapproRecords, sortStatus, page, pageSize]);

    const handleActionClick5 = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Approver_1/Flight/view/${rowData.id}`, { state: { rowData } });
        const url = `/Approver_1/Flight/view/${rowData.id}`;
        window.open(url, '_blank');
    };

    //Unbilled
    useEffect(() => {
        const lowerSearch = search.toLowerCase();
        const filtered = unbilledRecords.filter((item) =>
            [
                item.reference_no,
                item.user_name,
                item.created_type,
                item.from_city,
                item.to_city,
                item.status_company,
                item.status_taxivaxi,
                item.sub_total,
                item.billing_entity,
                item.passenger_details,
            ].some((value) => value?.toString().toLowerCase().includes(lowerSearch))
        );
        setFilteredUnbilledRecords(filtered);

        setPage(1);
    }, [search, unbilledRecords]);

    useEffect(() => {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        const sortedData = sortRecords(filteredUnbilledRecords, sortStatus);

        setUnbilledRecordsData(sortedData.slice(start, end));
    }, [filteredUnbilledRecords, sortStatus, page, pageSize]);

    const handleActionClick6 = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Approver_1/Flight/view/${rowData.id}`, { state: { rowData } });
        const url = `/Approver_1/Flight/view/${rowData.id}`;
        window.open(url, '_blank');
    };

    //pending
    useEffect(() => {
        const lowerSearch = search.toLowerCase();
        const filtered = pendingRecords.filter((item) =>
            [
                item.reference_no,
                item.user_name,
                item.created_type,
                item.from_city,
                item.to_city,
                item.status_company,
                item.status_taxivaxi,
                item.sub_total,
                item.billing_entity,
                item.passenger_details,
            ].some((value) => value?.toString().toLowerCase().includes(lowerSearch))
        );
        setFilteredPendingRecords(filtered);

        setPage(1);
    }, [search, pendingRecords]);

    useEffect(() => {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        const sortedData = sortRecords(filteredPendingRecords, sortStatus);

        setPendingRecordsData(sortedData.slice(start, end));
    }, [filteredPendingRecords, sortStatus, page, pageSize]);

    const handleActionClick7 = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Approver_1/Flight/view/${rowData.id}`, { state: { rowData } });
        const url = `/Approver_1/Flight/view/${rowData.id}`;
        window.open(url, '_blank');
    };

    //billunpiad
    useEffect(() => {
        const lowerSearch = search.toLowerCase();
        const filtered = billunpaidRecords.filter((item) =>
            [
                item.reference_no,
                item.user_name,
                item.created_type,
                item.from_city,
                item.to_city,
                item.status_company,
                item.status_taxivaxi,
                item.sub_total,
                item.billing_entity,
                item.passenger_details,
            ].some((value) => value?.toString().toLowerCase().includes(lowerSearch))
        );
        setFilteredBillunpaidRecords(filtered);

        setPage(1);
    }, [search, billunpaidRecords]);

    useEffect(() => {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        const sortedData = sortRecords(filteredBillunpaidRecords, sortStatus);

        setBillunpaidRecordsData(sortedData.slice(start, end));
    }, [filteredBillunpaidRecords, sortStatus, page, pageSize]);

    const handleActionClick8 = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Approver_1/Flight/view/${rowData.id}`, { state: { rowData } });
        const url = `/Approver_1/Flight/view/${rowData.id}`;
        window.open(url, '_blank');
    };

    //Billpaid
    useEffect(() => {
        const lowerSearch = search.toLowerCase();
        const filtered = billpaidRecords.filter((item) =>
            [item.reference_no, item.user_name, item.created_type, item.city, item.status, item.sub_total, item.status_company, item.status_taxivaxi, item.passenger_details].some((value) =>
                value?.toString().toLowerCase().includes(lowerSearch)
            )
        );
        setFilteredBillpaidRecords(filtered);

        setPage(1);
    }, [search, billpaidRecords]);

    useEffect(() => {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        const sortedData = sortRecords(filteredBillpaidRecords, sortStatus);

        setBillpaidRecordsData(sortedData.slice(start, end));
    }, [filteredBillpaidRecords, sortStatus, page, pageSize]);

    const handleActionClick9 = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Approver_1/Flight/view/${rowData.id}`, { state: { rowData } });
        const url = `/Approver_1/Flight/view/${rowData.id}`;
        window.open(url, '_blank');
    };
    const [modal5, setModal5] = useState(false);
    const [selectedRowData, setSelectedRowData] = useState<RowData | null>(null);
    const handleReject = (rowData: RowData) => {
        setSelectedRowData(rowData); // Store the rowData in state
        setModal5(true); // Open the modal
    };
    //canncel Booking
    const [cancelledIds, setCancelledIds] = useState<string[]>([]);

    const Reject = async (rowData: any) => {
        const { reference_no: referenceNo } = rowData;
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
                const reference_no = rowData.reference_no;
                const id = rowData.id;
                const send_sms = '1';
                const send_email = '1';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('booking_id', id);
                formData.append('send_sms', send_sms);
                formData.append('send_email', send_email);
                formData.append('reason_cancel', InputValues.Comment);
                // console.log(formData.toString());
                // Show confirmation dialog
                const confirmation = await Swal.fire({
                    title: 'Reject Booking',
                    html: `<span style="color: red;">Are you sure you want to reject this flight booking?</span><br/><strong>Booking ID: ${reference_no}</strong>`,
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes, Reject it!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    setloading3(true);
                    // Proceed with cancellation
                    const response = await fetch(`${API_BASE_URL}/flights/rejectAuthoneFlightBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();
                    setloading3(false);
                    // console.log(data);
                    if (response.ok && data.success == '1') {
                        setModal5(false);
                        setInputValues({
                            fromdate: '',
                            todate: '',
                            bookingtype: '',
                            people_id: '',
                            Assessment_code: '',
                            Data: '',
                            Comment: '',
                        });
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
                        }).then(() => {
                            setCancelledIds((prevIds) => [...prevIds, id]);
                            // location.reload(); // Reload the page after clicking OK
                        });
                        // Update UI to reflect cancellation
                        // setCancelledIds((prevIds) => [...prevIds, id]);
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

    //Travel Policy
    const TravelPolicy = async (rowData: RowData) => {
        try {
            const formData = new URLSearchParams();
            const id = rowData.id;
            // console.log(id);
            formData.append('booking_id', id);
            // console.log(formData.toString())
            const response = await fetch(`${API_BASE_URL}/policies/getFlightAllBudgetPolicyByBooking`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
            });

            const responseData = await response.json();
            const Data = responseData.response.Policies;
            // console.log(Data);
            setEmployeePolicy(Data);
            // handleAccept(rowData, Data)
        } catch {}
    };

    //Accept Bookings
    const [acceptIds, setAcceptIds] = useState<string[]>([]);
    const [hiddenIds, setHiddenIds] = useState<string[]>([]);

    // Function to handle acceptance request
    const handleAccept = async (rowData: RowData) => {
        try {
            // console.log(Data)
            if (access_token) {
                const reference_no = rowData.reference_no;
                const id = rowData.id;

                const formData = new URLSearchParams();
                const send_sms = '1';
                const send_email = '1';
                formData.append('access_token', access_token);
                formData.append('booking_id', id);
                formData.append('send_sms', send_sms);
                formData.append('send_email', send_email);
                // console.log(formData.toString());
                // Show confirmation dialog
                //    const rasied_by = rowData.created_type;
                //     const Travelpolicy = rasied_by == "Employee" ?
                //     `
                //     <span style="color: green;">Are you sure you want to approve this flight booking?</span><br/><span style="color:blue;">Booking ID: ${reference_no}</span>

                //     <table style="width:100%; border-collapse: collapse; border: 1px solid #ccc;margin-top:2px;">
                //             <thead>
                //             <tr style="background-color: #f2f2f2;">
                //                 <th style="border: 1px solid #ddd; padding: 2px;">Sr No.</th>
                //                 <th style="border: 1px solid #ddd; padding: 2px;">Name</th>
                //                 <th style="border: 1px solid #ddd; padding: 2px;">Budget</th>
                //                 <th style="border: 1px solid #ddd; padding: 2px;">Class Allowed</th>
                //                 <th style="border: 1px solid #ddd; padding: 2px;">Flight Type</th>
                //             </tr>
                //             </thead>
                //             <tbody>
                //             ${Data
                //                 .map(
                //                 (item:any ,index :any) => `
                //                 <tr style="color:black;">
                //                 <td style="border: 1px solid #ddd; padding: 2px;font-size :10px;">${index+1}</td>
                //                 <td style="border: 1px solid #ddd; padding: 2px;font-size :10px;">${item.people_name}</td>
                //                 <td style="border: 1px solid #ddd; padding: 2px;font-size :10px;">${item.flight_budget}</td>
                //                 <td style="border: 1px solid #ddd; padding: 2px;font-size :10px;">${item.class_name}</td>
                //                 <td style="border: 1px solid #ddd; padding: 2px;font-size :10px;">${item.flight_trip_type}</td>
                //                 </tr>
                //             `
                //                 )
                //                 .join("")}
                //             </tbody>
                //     </table>
                //     `:` <span style="color: green;">Are you sure you want to approve this flight booking?</span><br/><span style="color:blue;">Booking ID: ${reference_no}</span>`;
                const confirmation = await Swal.fire({
                    title: 'Approve Booking',
                    // text: 'Are you sure you want to approve this taxi booking?',
                    html: `<span style="color: green;">Are you sure you want to approve this flight booking?</span><br/><span style="color:blue;">Booking ID: ${reference_no}</span>`,
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                    // width: "450px",
                });

                if (confirmation.isConfirmed) {
                    setloading2(true);
                    // Immediately show "Accepted"
                    // setAcceptIds((prevIds) => [...prevIds, id]);

                    // Proceed with acceptance
                    const response = await fetch(`${API_BASE_URL}/flights/acceptAuthoneFlightBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });
                    const data = await response.json();
                    setloading2(false);
                    if (response.ok && data.success == '1') {
                        // Display success message
                        Swal.fire({
                            title: 'Booking Approved',
                            html: `<span style="color: green;">The booking has been successfully approved</span><br/><span style="color:blue;">Booking ID: ${reference_no}</span>`,

                            icon: 'success',
                            customClass: 'sweet-alerts',
                        }).then(() => {
                            setAcceptIds((prevIds) => [...prevIds, id]);
                            // location.reload(); // Reload the page after clicking OK
                        });

                        // Set a timeout to transition from "Accepted" to hidden after 2 seconds
                        setTimeout(() => {
                            setAcceptIds((prevIds) => prevIds.filter((acceptId) => acceptId !== id));
                            setHiddenIds((prevIds) => {
                                const newHiddenIds = [...prevIds, id];
                                localStorage.setItem('hiddenIds', JSON.stringify(newHiddenIds));
                                return newHiddenIds;
                            });
                        }, 1800000);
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
            setloading2(false);
            //   console.error('Error accepting booking:', error);
            // Handle error, e.g., display a generic error message
            Swal.fire({
                title: 'Error',
                text: 'An error occurred while processing your request. Please try again later.',
                icon: 'error',
            });
        }
    };

    // const Approve = (rowData:RowData)=>{
    //     setPolicyData([]);
    //     TravelPolicy(rowData);
    //     if(policydata.length>0){
    //         handleAccept(rowData);
    //     }
    // }
    // Function to render accept button with proper status
    const renderAcceptButton = (rowData: RowData) => {
        const id = rowData.id;
        const isAccepted = acceptIds.includes(id);
        const isHidden = hiddenIds.includes(id);
        const isApproved = rowData.status_company === 'Approved';
        const isJourney = rowData.journey_id;
        if (isJourney !== '0') {
            return (
                <div className="text-green-500" style={{ fontSize: '11px' }}>
                    Approve from Trip Bookings
                </div>
            );
        }
        if (isHidden || isApproved) {
            return null; // Render nothing if ID is in hiddenIds or status_company is 'approved'
        }

        return isAccepted ? (
            <p style={{ color: 'blue' }}>Approved</p>
        ) : (
            <button
                className="btn btn-success datatable-icon success"
                onClick={() => {
                    handleAccept(rowData);
                }}
            >
                Approve
            </button>
        );
    };
    const renderActionButton = (rowData: any) => {
        if (rowData.is_flight_options_available === '1') {
            return (
                <button
                    className="btn btn-success"
                    onClick={() => {
                        handleDetailsButtonClick(rowData);
                    }}
                >
                    Approve
                </button>
            );
        }
        //  else if (rowData.is_approved === '1') {
        //     return (
        //         <button
        //             className="btn btn-primary details-button"
        //             onClick={() => {
        //                 handleDetailsButtonClick(rowData);
        //             }}
        //         >
        //             Reselect Flight Details
        //         </button>
        //     );
        // }
        else {
            return null;
        }
    };
    // Store selected fare per flight
    // const [selectedFare, setSelectedFare] = useState<Record<string, number>>({});

    const [modal6, setModal6] = useState(false);
    const [flightOptions, setFlightOptions] = useState<FlightOption[]>([]);

    const handleDetailsButtonClick = async (rowData: any) => {
        try {
            if (access_token) {
                const booking_id = rowData.id;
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
        // Retrieve hidden IDs from local storage on initial load
        const storedHiddenIds = localStorage.getItem('hiddenIds');
        if (storedHiddenIds) {
            setHiddenIds(JSON.parse(storedHiddenIds));
        }
    }, []);
    //DOWNLOAD BOOKING DETAILS
    const [fromDate, setFromDate] = useState([]);
    const [toDate, setToDate] = useState([]);
    const [selectedBookingType, setSelectedBookingType] = useState([]);
    const [one, setOne] = useState([]);

    const [DownloadData, setDownloadData] = useState([]);
    const [error, setError] = useState('');
    const Download = () => {
        //    console.log(one);
        let bookingData: any = [];

        if (InputValues.bookingtype === 'BookingDate') {
            let fromDate = new Date(InputValues.fromdate);
            let toDate = new Date(InputValues.todate);
            if (fromDate >= toDate) {
                setError('SELECT THE DATES PROPERLY');
                // console.log(error);
            } else {
                setError('');
                // console.log(InputValues.bookingtype);
                // console.log(one);
                let filteredBookings = one.filter((booking: { booking_datetime: string }) => {
                    let bookingDate = new Date(booking.booking_datetime);
                    return bookingDate >= fromDate && bookingDate <= toDate;
                });

                filteredBookings.forEach((booking) => {
                    // console.log(booking);
                    bookingData.push(booking);
                    // console.log(bookingData);
                });
                setDownloadData(bookingData);
            }
        }
        if (InputValues.bookingtype === 'ServiceDate') {
            let fromDate = new Date(InputValues.fromdate);
            let toDate = new Date(InputValues.todate);
            // console.log(InputValues.bookingtype);
            if (fromDate >= toDate) {
                setError('SELECT THE DATES PROPERLY');
            } else {
                let filteredBookings = one.filter((booking: { date_of_journey: string }) => {
                    let serviceDate = new Date(booking.date_of_journey);
                    return serviceDate >= fromDate && serviceDate <= toDate;
                });

                filteredBookings.forEach((booking) => {
                    // console.log(booking);
                    bookingData.push(booking);
                    // setArchivedData(booking);
                });
                setDownloadData(bookingData);
            }
        }
        // console.log(DownloadData);
    };
    const handleClear = () => {
        setModal5(false);
        setModal6(false);
        setSelectedFlights([]);
        setSelectedFare({});
        setInputValues({
            fromdate: '',
            todate: '',
            bookingtype: '',
            people_id: '',
            Assessment_code: '',
            Data: '',
            Comment: '',
        });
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

    const capitalizeFirstLetter = (text: string | null | undefined) => {
        if (!text) return 'NA'; // Handle null/undefined cases
        return text.charAt(0).toUpperCase() + text.slice(1);
    };
    const replaceBrTag = (text: any) => {
        if (!text) return ''; // Return empty string if text is null or undefined
        return String(text).replace(/,/g, '<br/>');
    };

    return (
        <div>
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
            <div className="mb-5">
                <Transition appear show={modal5} as={Fragment}>
                    <Dialog as="div" open={modal5} onClose={() => setModal5(true)}>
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
                                                    placeholder="Enter rejection reason"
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
                                                <button type="submit" className="btn btn-primary test2 ltr:ml-4 rtl:mr-4" onClick={() => Reject(selectedRowData)}>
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
                            <div className="flex min-h-screen items-start justify-center px-4">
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
                                            <div className="text-lg font-bold">Download Report</div>
                                            <button type="button" className="text-white-dark hover:text-dark" onClick={() => setModal1(false)}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-5">
                                            <form className="space-y-2 center" onSubmit={handleDownloadClick}>
                                                <div className="flex sm:flex-row flex-col center">
                                                    <label htmlFor="horizontalAssessmentCode" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Form Date
                                                    </label>
                                                    <input
                                                        id="horizontalAssessmentCode"
                                                        type="date"
                                                        value={InputValues.fromdate}
                                                        onChange={(e) => handleInputChange('fromdate', e.target.value)}
                                                        className="form-input"
                                                        required
                                                    />
                                                </div>
                                                <div className="flex sm:flex-row flex-col center">
                                                    <label htmlFor="horizontalAssessmentCode" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        To Date
                                                    </label>
                                                    <input
                                                        id="horizontalCode_desc"
                                                        type="date"
                                                        className="form-input"
                                                        value={InputValues.todate}
                                                        onChange={(e) => handleInputChange('todate', e.target.value)}
                                                        min={minDate}
                                                        required
                                                    />
                                                </div>
                                                <div className="flex sm:flex-row flex-col center">
                                                    <label htmlFor="horizontalAssessmentCode" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Select Date
                                                    </label>
                                                    <select
                                                        id="ctnSelect1"
                                                        className="form-select text-white-dark"
                                                        value={InputValues.Data}
                                                        onChange={(e) => handleInputChange('Data', e.target.value)}
                                                        required
                                                    >
                                                        <option value="">--Select By--</option>
                                                        <option value="booking_date">Booking Date</option>
                                                        <option value="service_date">Service Date</option>
                                                    </select>
                                                </div>

                                                {/* <div className="flex  flex-col center">
                                                    <select
                                                        id="ctnSelect1"
                                                        className="form-select text-white-dark"
                                                        value={InputValues.Assessment_code}
                                                        onChange={(e) => handleInputChange('Assessment_code', e.target.value)}
                                                    >
                                                        <option value="">--Select Assessment--</option>
                                                        {assessment.length > 0 &&
                                                            assessment.map((Assessment_code) => (
                                                                <option key={Assessment_code.id} value={Assessment_code.assessment_code}>
                                                                    {Assessment_code.assessment_code}
                                                                </option>
                                                            ))}
                                                    </select>
                                                </div> */}
                                                {error && <div className="text-red-500">{error}</div>}
                                                <div className="mt-8 flex items-center justify-end">
                                                    <button type="button" className="btn btn-danger test2" onClick={() => setModal1(false)}>
                                                        Close
                                                    </button>
                                                    <button type="submit" className="btn btn-primary test2 ltr:ml-4 rtl:mr-4">
                                                        Download Report
                                                    </button>
                                                </div>
                                            </form>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>

            <div className="panel">
                {/* <h5 className="font-semibold text-xs dark:text-white-light">Taxi</h5> */}
                <Tab.Group>
                    <Tab.List className="mt-3 flex font-bold flex-wrap justify-center border-b border-white-light dark:border-[#191e3a]">
                        <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                    className={`relative font-bold px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                        ${
                                                            selected
                                                                ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                                : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                        }`}
                                >
                                    Flight Bookings
                                    {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                </button>
                            )}
                        </Tab>
                        <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                    className={`relative font-bold  px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                        ${
                                                            selected
                                                                ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                                : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                        }`}
                                >
                                    Flight Invoices
                                    {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                </button>
                            )}
                        </Tab>
                    </Tab.List>
                    <Tab.Panels>
                        <Tab.Panel>
                            <Tab.Group>
                                <Tab.List className="mt-3 font-bold  flex gap-1 border-b border-white-light dark:border-[#191e3a]">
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
                                                Active Bookings: Unassigned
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
                                                Active Bookings: Assigned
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
                                                {' '}
                                                Archived Bookings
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
                                                Cancelled / Rejected Bookings
                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                            </button>
                                        )}
                                    </Tab>
                                </Tab.List>
                                <Tab.Panels>
                                    <Tab.Panel>
                                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                            <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                                                {/* <div>
                                                        <button className="btn btn-success test2 mr-2" onClick={() => setModal1(true)}>
                                                            Download&nbsp;Booking&nbsp;Report
                                                        </button>
                                                    </div> */}

                                                <input
                                                    type="text"
                                                    className="form-input w-full shadow search-width"
                                                    placeholder="Search..."
                                                    value={search}
                                                    onChange={(e) => setSearch(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        {loading ? (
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
                                                    records={unassignedrecordsData}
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
                                                                            return{' '}
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                            ;
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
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
                                                                        return <span>NA</span>;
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
                                                            accessor: 'passenger_details',
                                                            title: 'Passenger Names',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const passengerDetails = replaceBrTag(row.passenger_details);
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Passenger Names </span>
                                                                            <span className="data" dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <span dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'from_city',
                                                            title: 'From City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">From City </span>
                                                                            <span className="data">{row.from_city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.from_city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'to_city',
                                                            title: 'To City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">To City </span>
                                                                            <span className="data">{row.to_city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.to_city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'booking_datetime',
                                                            title: 'Booking Date|Time	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking Date | Time</span>
                                                                            <span className="data">{formatDate(row.booking_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.booking_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'departure_date',
                                                            title: 'Journey Date 	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Journey Date </span>
                                                                            <span className="data">{formatDate2(row.departure_date)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate2(row.departure_date); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_company',
                                                            title: 'Client Approval Status',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const ClientStatus = () => {
                                                                    if (row.status_company === 'Approved') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'green' }}>Approved </span>
                                                                                <p>
                                                                                    (
                                                                                    {row.auth_accept_time === '0000-00-00 00:00:00' || row.auth_accept_time === 'NA' || row.auth_accept_time === null
                                                                                        ? 'NA'
                                                                                        : formatDate(row.auth_accept_time)}
                                                                                    )
                                                                                </p>
                                                                            </>
                                                                        );
                                                                    } else {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'orange' }}>{row.status_company} </span>
                                                                            </>
                                                                        );
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Client Approval Status</span>
                                                                            <span className="data ">{ClientStatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <span>{ClientStatus()}</span>; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_taxivaxi',
                                                            title: 'Vendor Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const CotravStatus = () => {
                                                                    if (rowData.status_taxivaxi == 'Accepted') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'blue' }}>{rowData.status_taxivaxi} </span>
                                                                                <p>({formatDate(rowData.taxivaxi_accept_time)})</p>
                                                                            </>
                                                                        );
                                                                    } else {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'orange' }}>{rowData.status_taxivaxi} </span>
                                                                            </>
                                                                        );
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Vendor Status</span>
                                                                            <span className="data">{CotravStatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <span>{CotravStatus()}</span>; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },

                                                        {
                                                            accessor: 'sbt_details',
                                                            title: 'Approve Booking',
                                                            sortable: false,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;

                                                                if (has_auth_level === '1') {
                                                                    return isMobileView ? (
                                                                        <div className="table-row">
                                                                            <span className="label">Approve Booking</span>
                                                                            <span className="data">{renderActionButton(rowData)}</span>
                                                                        </div>
                                                                    ) : (
                                                                        renderActionButton(rowData)
                                                                    );
                                                                } else {
                                                                    return isMobileView ? (
                                                                        <div className="table-row">
                                                                            <span className="label">Approve Booking</span>
                                                                            <span className="data">{renderAcceptButton(rowData)}</span>
                                                                        </div>
                                                                    ) : (
                                                                        renderAcceptButton(rowData)
                                                                    );
                                                                }
                                                            },
                                                        },
                                                        // {
                                                        //     accessor: 'Approve_booking',
                                                        //     title: 'Approve Booking',
                                                        //     sortable: false,
                                                        //     render: (rowData) => {
                                                        //         const isMobileView = window.innerWidth <= 768;
                                                        //         if (isMobileView) {
                                                        //             return (
                                                        //                 <div className="table-row">
                                                        //                     <span className="label">Approve Booking</span>
                                                        //                     <span className="data">{renderAcceptButton(rowData)}</span>
                                                        //                 </div>
                                                        //             );
                                                        //         } else {
                                                        //             return renderAcceptButton(rowData); // or return an empty string, or a different JSX element
                                                        //         }
                                                        //     },
                                                        // },

                                                        {
                                                            accessor: 'Reject_booking',
                                                            title: 'Reject Booking',
                                                            sortable: false,
                                                            render: (rowData) => {
                                                                const Rejectbooking = () => {
                                                                    // Fetch approver1_admin_id from localStorage within the function
                                                                    const approver1_admin_id = localStorage.getItem('approver1_admin_id') || ''; // Ensure it is a string
                                                                    const id = rowData.id;
                                                                    const isCancelled = cancelledIds.includes(id);
                                                                    const { status_taxivaxi } = rowData;
                                                                    const { journey_id } = rowData;
                                                                    // Ensure the Reject button is hidden based on the conditions
                                                                    if (status_taxivaxi === 'Accepted' || approver1_admin_id == '1') {
                                                                        return null; // Hide the Reject button
                                                                    }
                                                                    if (journey_id !== '0') {
                                                                        return (
                                                                            <div className="text-red-500" style={{ fontSize: '11px' }}>
                                                                                Reject from Trip Bookings
                                                                            </div>
                                                                        );
                                                                    }
                                                                    return isCancelled ? (
                                                                        <p style={{ color: 'red' }}>Rejected</p>
                                                                    ) : (
                                                                        <button className="btn btn-danger datatable-icon danger" onClick={() => handleReject(rowData)}>
                                                                            Reject
                                                                        </button>
                                                                    );
                                                                };

                                                                return Rejectbooking();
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
                                                                            <span className="label">Details</span>
                                                                            <span className="data">
                                                                                {' '}
                                                                                <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick(rowData)}>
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
                                                    totalRecords={filteredUnassignedRecords.length}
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
                                    </Tab.Panel>
                                    <Tab.Panel>
                                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                            <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                                                {/* <div>
                                                        <button className="btn btn-success test2 mr-2" onClick={() => setModal1(true)}>
                                                            Download&nbsp;Booking&nbsp;Report
                                                        </button>
                                                    </div> */}

                                                <input
                                                    type="text"
                                                    className="form-input w-full shadow search-width"
                                                    placeholder="Search..."
                                                    value={search}
                                                    onChange={(e) => setSearch(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        {loading ? (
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
                                                    records={assignedrecordsData}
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
                                                                            return{' '}
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                            ;
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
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
                                                                        return <span>NA</span>;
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
                                                            accessor: 'passenger_details',
                                                            title: 'Passenger Names',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const passengerDetails = replaceBrTag(row.passenger_details);
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Passenger Names </span>
                                                                            <span className="data" dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <span dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'from_city',
                                                            title: 'From City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">From City </span>
                                                                            <span className="data">{row.from_city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.from_city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'to_city',
                                                            title: 'To City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">To City </span>
                                                                            <span className="data">{row.to_city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.to_city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'booking_datetime',
                                                            title: 'Booking Date|Time	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking Date | Time</span>
                                                                            <span className="data">{formatDate(row.booking_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.booking_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'departure_date',
                                                            title: 'Journey Date 	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Journey Date </span>
                                                                            <span className="data">{formatDate2(row.departure_date)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate2(row.departure_date); // or return an empty string, or a different JSX element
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
                                                                            <span className="label">Details</span>
                                                                            <span className="data">
                                                                                {' '}
                                                                                <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick(rowData)}>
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
                                                    totalRecords={filteredAssignedRecords.length}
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
                                    </Tab.Panel>
                                    <Tab.Panel>
                                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                            <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                                                {/* <div>
                                                        <button className="btn btn-success test2 mr-2" onClick={() => setModal1(true)}>
                                                            Download&nbsp;Booking&nbsp;Report
                                                        </button>
                                                    </div> */}

                                                <input
                                                    type="text"
                                                    className="form-input w-full shadow search-width"
                                                    placeholder="Search..."
                                                    value={search}
                                                    onChange={(e) => setSearch(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        {loading ? (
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
                                                                            return{' '}
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                            ;
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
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
                                                                        return <span>NA</span>;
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
                                                            accessor: 'passenger_details',
                                                            title: 'Passenger Names',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const passengerDetails = replaceBrTag(row.passenger_details);
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Passenger Names </span>
                                                                            <span className="data" dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <span dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'from_city',
                                                            title: 'From City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">From City </span>
                                                                            <span className="data">{row.from_city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.from_city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'to_city',
                                                            title: 'To City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">To City </span>
                                                                            <span className="data">{row.to_city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.to_city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'booking_datetime',
                                                            title: 'Booking Date|Time	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking Date | Time</span>
                                                                            <span className="data">{formatDate(row.booking_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.booking_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'departure_date',
                                                            title: 'Journey Date 	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Journey Date </span>
                                                                            <span className="data">{formatDate2(row.departure_date)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate2(row.departure_date); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_company',
                                                            title: 'Client Approval Status',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const ClientStatus = () => {
                                                                    if (row.status_company === 'Approved') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'green' }}>Approved </span>
                                                                                <p>({formatDate(row.auth_accept_time)})</p>
                                                                            </>
                                                                        );
                                                                    } else {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'orange' }}>{row.status_company} </span>
                                                                            </>
                                                                        );
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Client Approval Status</span>
                                                                            <span className="data ">{ClientStatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <span>{ClientStatus()}</span>; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_taxivaxi',
                                                            title: 'Vendor Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const CotravStatus = () => {
                                                                    if (rowData.status_taxivaxi == 'Accepted') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'blue' }}>{rowData.status_taxivaxi} </span>
                                                                                <p>({formatDate(rowData.taxivaxi_accept_time)})</p>
                                                                            </>
                                                                        );
                                                                    } else if (rowData.status_taxivaxi === 'Assigned') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'green' }}>{rowData.status_taxivaxi} </span>
                                                                                <p>({formatDate(rowData.taxivaxi_assign_time)})</p>
                                                                            </>
                                                                        );
                                                                    } else {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'orange' }}>{rowData.status_taxivaxi} </span>
                                                                            </>
                                                                        );
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Vendor Status</span>
                                                                            <span className="data">{CotravStatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <span>{CotravStatus()}</span>; // or return an empty string, or a different JSX element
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
                                                                            <span className="label">Details</span>
                                                                            <span className="data">
                                                                                {' '}
                                                                                <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick2(rowData)}>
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
                                    </Tab.Panel>
                                    <Tab.Panel>
                                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                            <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                                                {/* <div>
                                                        <button className="btn btn-success test2 mr-2" onClick={() => setModal1(true)}>
                                                            Download&nbsp;Booking&nbsp;Report
                                                        </button>
                                                    </div> */}

                                                <input
                                                    type="text"
                                                    className="form-input w-full shadow search-width"
                                                    placeholder="Search..."
                                                    value={search}
                                                    onChange={(e) => setSearch(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        {loading ? (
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
                                                                            return{' '}
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                            ;
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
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
                                                                        return <span>NA</span>;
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
                                                            accessor: 'passenger_details',
                                                            title: 'Passenger Names',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const passengerDetails = replaceBrTag(row.passenger_details);
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Passenger Names </span>
                                                                            <span className="data" dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <span dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'from_city',
                                                            title: 'From City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">From City </span>
                                                                            <span className="data">{row.from_city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.from_city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'to_city',
                                                            title: 'To City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">To City </span>
                                                                            <span className="data">{row.to_city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.to_city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'booking_datetime',
                                                            title: 'Booking Date|Time	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking Date | Time</span>
                                                                            <span className="data">{formatDate(row.booking_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.booking_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'departure_date',
                                                            title: 'Journey Date 	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Journey Date </span>
                                                                            <span className="data">{formatDate2(row.departure_date)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate2(row.departure_date); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_company',
                                                            title: 'Client Approval Status',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const ClientStatus = () => {
                                                                    if (row.status_company === 'Approved') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'green' }}>Approved </span>
                                                                                <p>({formatDate(row.auth_accept_time)})</p>
                                                                            </>
                                                                        );
                                                                    } else if (row.status_company === 'Rejected | Approver') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'red' }}>{row.status_company} </span>
                                                                                <p>
                                                                                    (
                                                                                    {row.auth_reject_time === '0000-00-00 00:00:00' || row.auth_reject_time === 'NA' || row.auth_reject_time === null
                                                                                        ? 'NA'
                                                                                        : formatDate(row.auth_reject_time)}
                                                                                    )
                                                                                </p>
                                                                            </>
                                                                        );
                                                                    } else if (row.status_company === 'Cancelled | SPOC') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'red' }}>{row.status_company} </span>
                                                                                <p>
                                                                                    (
                                                                                    {row.spoc_cancel_date === '0000-00-00 00:00:00' || row.spoc_cancel_date === 'NA' || row.spoc_cancel_date === null
                                                                                        ? 'NA'
                                                                                        : formatDate(row.spoc_cancel_date)}
                                                                                    )
                                                                                </p>
                                                                            </>
                                                                        );
                                                                    } else if (row.status_company === 'Cancelled | Employee') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'red' }}>{row.status_company} </span>
                                                                                <p>
                                                                                    (
                                                                                    {row.employee_cancel_date === '0000-00-00 00:00:00' ||
                                                                                    row.employee_cancel_date === 'NA' ||
                                                                                    row.employee_cancel_date === null
                                                                                        ? 'NA'
                                                                                        : formatDate(row.employee_cancel_date)}
                                                                                    )
                                                                                </p>
                                                                            </>
                                                                        );
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Client Approval Status</span>
                                                                            <span className="data ">{ClientStatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <span>{ClientStatus()}</span>; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'status_taxivaxi',
                                                            title: 'Vendor Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const CotravStatus = () => {
                                                                    if (rowData.status_taxivaxi == 'Rejected') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'red' }}>{rowData.status_taxivaxi} </span>
                                                                                <p>({formatDate(rowData.taxivaxi_reject_time)})</p>
                                                                            </>
                                                                        );
                                                                    } else {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'orange' }}>{rowData.status_taxivaxi} </span>
                                                                            </>
                                                                        );
                                                                    }
                                                                };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Vendor Status</span>
                                                                            <span className="data">{CotravStatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <span>{CotravStatus()}</span>; // or return an empty string, or a different JSX element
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
                                                                            <span className="label">Details</span>
                                                                            <span className="data">
                                                                                {' '}
                                                                                <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick3(rowData)}>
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
                                    </Tab.Panel>
                                </Tab.Panels>
                            </Tab.Group>
                        </Tab.Panel>
                        <Tab.Panel>
                            <Tab.Group>
                                <Tab.List className="mt-3 font-bold flex lg:gap-1 gap-0 border-b border-white-light dark:border-[#191e3a]">
                                    <Tab as={Fragment}>
                                        {({ selected }) => (
                                            <button
                                                className={`relative font-bold text-xs  px-2 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                        ${
                                                            selected
                                                                ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                                : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                        }`}
                                                onClick={() => handleTabClick('1')}
                                            >
                                                Unbilled | Pending SPOC Approval
                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                            </button>
                                        )}
                                    </Tab>
                                    <Tab as={Fragment}>
                                        {({ selected }) => (
                                            <button
                                                className={`relative font-bold text-xs  px-2 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                        ${
                                                            selected
                                                                ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                                : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                        }`}
                                                onClick={() => handleTabClick('2')}
                                            >
                                                Unbilled | Pending Admin Approval
                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                            </button>
                                        )}
                                    </Tab>
                                    <Tab as={Fragment}>
                                        {({ selected }) => (
                                            <button
                                                className={`relative font-bold text-xs  px-2 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                        ${
                                                            selected
                                                                ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                                : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                        }`}
                                                onClick={() => handleTabClick('6')}
                                            >
                                                Unbilled | Cleared For Billing
                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                            </button>
                                        )}
                                    </Tab>
                                    <Tab as={Fragment}>
                                        {({ selected }) => (
                                            <button
                                                className={`relative font-bold text-xs  px-2 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                        ${
                                                            selected
                                                                ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                                : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                        }`}
                                                onClick={() => handleTabClick('3')}
                                            >
                                                Pending | Under Correction / Comments
                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                            </button>
                                        )}
                                    </Tab>
                                    <Tab as={Fragment}>
                                        {({ selected }) => (
                                            <button
                                                className={`relative font-bold text-xs  px-2 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                        ${
                                                            selected
                                                                ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                                : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                        }`}
                                                onClick={() => handleTabClick('4')}
                                            >
                                                Billed | Unpaid
                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                            </button>
                                        )}
                                    </Tab>
                                    <Tab as={Fragment}>
                                        {({ selected }) => (
                                            <button
                                                className={`relative font-bold text-xs  px-2 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                        ${
                                                            selected
                                                                ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                                : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                        }`}
                                                onClick={() => handleTabClick('5')}
                                            >
                                                Billed | Paid
                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                            </button>
                                        )}
                                    </Tab>
                                </Tab.List>
                                <Tab.Panels>
                                    <Tab.Panel>
                                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                            <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                                                {/* <div>
                                                        <button className="btn btn-success test2 mr-2" onClick={handleDownloadClick2}>
                                                            Download&nbsp;Booking&nbsp;Report
                                                        </button>
                                                    </div> */}

                                                <input
                                                    type="text"
                                                    className="form-input w-full shadow search-width"
                                                    placeholder="Search..."
                                                    value={search}
                                                    onChange={(e) => setSearch(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        {loading ? (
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
                                                    records={spocapprorecordsData}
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
                                                                            return{' '}
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                            ;
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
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
                                                                        return <span>NA</span>;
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
                                                            accessor: 'passenger_details',
                                                            title: 'Passenger Names',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const passengerDetails = replaceBrTag(row.passenger_details);
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Passenger Names </span>
                                                                            <span className="data" dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <span dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'from_city',
                                                            title: 'From City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">From City </span>
                                                                            <span className="data">{row.from_city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.from_city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'to_city',
                                                            title: 'To City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">To City </span>
                                                                            <span className="data">{row.to_city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.to_city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'booking_datetime',
                                                            title: 'Booking Date|Time	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking Date | Time</span>
                                                                            <span className="data">{formatDate(row.booking_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.booking_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'departure_date',
                                                            title: 'Journey Date 	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Journey Date </span>
                                                                            <span className="data">{formatDate2(row.departure_date)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate2(row.departure_date); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'invoice_created',
                                                            title: 'Invoice Date',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Invoice Date</span>
                                                                            <span className="data">{formatDate(row.invoice_created)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.invoice_created); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'sub_total',
                                                            title: 'Invoice Amount',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Invoice Amount</span>
                                                                            <span className="data">{row.sub_total}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <p className="align-right">{row.sub_total}</p>; // or return an empty string, or a different JSX element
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
                                                                            <span className="label">Details</span>
                                                                            <span className="data">
                                                                                {' '}
                                                                                <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick4(rowData)}>
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button className="btn btn-primary details-button" onClick={() => handleActionClick4(rowData)}>
                                                                            Details
                                                                        </button>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                    ]}
                                                    totalRecords={filteredSpocapproRecords.length}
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
                                    </Tab.Panel>
                                    <Tab.Panel>
                                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                            <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                                                {/* <div>
                                                        <button className="btn btn-success test2 mr-2" onClick={handleDownloadClick2}>
                                                            Download&nbsp;Booking&nbsp;Report
                                                        </button>
                                                    </div> */}

                                                <input
                                                    type="text"
                                                    className="form-input w-full shadow search-width"
                                                    placeholder="Search..."
                                                    value={search}
                                                    onChange={(e) => setSearch(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        {loading ? (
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
                                                    records={adminapprorecordsData}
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
                                                                            return{' '}
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                            ;
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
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
                                                                        return <span>NA</span>;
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
                                                            accessor: 'passenger_details',
                                                            title: 'Passenger Names',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const passengerDetails = replaceBrTag(row.passenger_details);
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Passenger Names </span>
                                                                            <span className="data" dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <span dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'from_city',
                                                            title: 'From City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">From City </span>
                                                                            <span className="data">{row.from_city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.from_city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'to_city',
                                                            title: 'To City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">To City </span>
                                                                            <span className="data">{row.to_city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.to_city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'booking_datetime',
                                                            title: 'Booking Date|Time	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking Date | Time</span>
                                                                            <span className="data">{formatDate(row.booking_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.booking_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'departure_date',
                                                            title: 'Journey Date 	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Journey Date </span>
                                                                            <span className="data">{formatDate2(row.departure_date)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate2(row.departure_date); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'invoice_created',
                                                            title: 'Invoice Date',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Invoice Date</span>
                                                                            <span className="data">{formatDate(row.invoice_created)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.invoice_created); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'sub_total',
                                                            title: 'Invoice Amount',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Invoice Amount</span>
                                                                            <span className="data">{row.sub_total}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <p className="align-right">{row.sub_total}</p>; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'spoc_accept_time',
                                                            title: 'SPOC Clearance Date | Time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">SPOC Clearance Date | Time</span>
                                                                            <span className="data">{formatDate(row.spoc_accept_time)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.spoc_accept_time); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        // { accessor: 'invoice_date', title: 'Approve', sortable: true, render: (row) => {
                                                        //     const isMobileView = window.innerWidth <= 768;
                                                        //     if (isMobileView) {
                                                        //       return (
                                                        //         <div className="table-row">
                                                        //           <span className="label">Approve</span>
                                                        //           <span className="data">{formatDate(row.invoice_date)}</span>
                                                        //         </div>
                                                        //       );
                                                        //     } else {
                                                        //       return formatDate(row.invoice_date); // or return an empty string, or a different JSX element
                                                        //     }
                                                        //   },},
                                                        {
                                                            accessor: 'spoc_comment',
                                                            title: 'Comment',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Commente</span>
                                                                            <span className="data">{row.spoc_comment}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.spoc_comment; // or return an empty string, or a different JSX element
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
                                                                            <span className="label">Details</span>
                                                                            <span className="data">
                                                                                {' '}
                                                                                <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick5(rowData)}>
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button className="btn btn-primary details-button" onClick={() => handleActionClick5(rowData)}>
                                                                            Details
                                                                        </button>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                    ]}
                                                    totalRecords={filteredAdminapproRecords.length}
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
                                    </Tab.Panel>
                                    <Tab.Panel>
                                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                            <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                                                {/* <div>
                                                        <button className="btn btn-success test2 mr-2" onClick={handleDownloadClick2}>
                                                            Download&nbsp;Booking&nbsp;Report
                                                        </button>
                                                    </div> */}

                                                <input
                                                    type="text"
                                                    className="form-input w-full shadow search-width"
                                                    placeholder="Search..."
                                                    value={search}
                                                    onChange={(e) => setSearch(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        {loading ? (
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
                                                    records={unbilledrecordsData}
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
                                                                            return{' '}
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                            ;
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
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
                                                                        return <span>NA</span>;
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
                                                            accessor: 'passenger_details',
                                                            title: 'Passenger Names',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const passengerDetails = replaceBrTag(row.passenger_details);
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Passenger Names </span>
                                                                            <span className="data" dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <span dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'from_city',
                                                            title: 'From City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">From City </span>
                                                                            <span className="data">{row.from_city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.from_city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'to_city',
                                                            title: 'To City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">To City </span>
                                                                            <span className="data">{row.to_city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.to_city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'booking_datetime',
                                                            title: 'Booking Date|Time	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking Date | Time</span>
                                                                            <span className="data">{formatDate(row.booking_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.booking_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'departure_date',
                                                            title: 'Journey Date 	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Journey Date </span>
                                                                            <span className="data">{formatDate2(row.departure_date)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate2(row.departure_date); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'invoice_created',
                                                            title: 'Invoice Date',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Invoice Date</span>
                                                                            <span className="data">{formatDate(row.invoice_created)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.invoice_created); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'sub_total',
                                                            title: 'Invoice Amount',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Invoice Amount</span>
                                                                            <span className="data">{row.sub_total}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <p className="align-right">{row.sub_total}</p>; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'spoc_accept_time',
                                                            title: 'SPOC Clearance Date | Time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const displayValue = row.spoc_accept_time ? formatDate(row.spoc_accept_time) : 'NA';
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">SPOC Clearance Date | Time</span>
                                                                            <span className="data">{displayValue}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return displayValue; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'admin_accept_time',
                                                            title: 'Admin Clearance Date | Time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const displayValue = row.admin_accept_time ? formatDate(row.admin_accept_time) : 'NA';
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Admin Clearance Date | Time</span>
                                                                            <span className="data">{displayValue}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return displayValue; // or return an empty string, or a different JSX element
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
                                                                            <span className="label">Details </span>
                                                                            <span className="data">
                                                                                <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick6(rowData)}>
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick6(rowData)}>
                                                                            Details
                                                                        </button>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                    ]}
                                                    totalRecords={filteredUnbilledRecords.length}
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
                                    </Tab.Panel>
                                    <Tab.Panel>
                                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                            <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                                                {/* <div>
                                                        <button className="btn btn-success test2 mr-2" onClick={handleDownloadClick2}>
                                                            Download&nbsp;Booking&nbsp;Report
                                                        </button>
                                                    </div> */}

                                                <input
                                                    type="text"
                                                    className="form-input w-full shadow search-width"
                                                    placeholder="Search..."
                                                    value={search}
                                                    onChange={(e) => setSearch(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        {loading ? (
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
                                                    records={pendingrecordsData}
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
                                                                            return{' '}
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                            ;
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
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
                                                                        return <span>NA</span>;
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
                                                            accessor: 'passenger_details',
                                                            title: 'Passenger Names',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const passengerDetails = replaceBrTag(row.passenger_details);
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Passenger Names </span>
                                                                            <span className="data" dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <span dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'from_city',
                                                            title: 'From City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">From City </span>
                                                                            <span className="data">{row.from_city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.from_city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'to_city',
                                                            title: 'To City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">To City </span>
                                                                            <span className="data">{row.to_city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.to_city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'booking_datetime',
                                                            title: 'Booking Date|Time	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking Date | Time</span>
                                                                            <span className="data">{formatDate(row.booking_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.booking_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'departure_date',
                                                            title: 'Journey Date 	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Journey Date </span>
                                                                            <span className="data">{formatDate2(row.departure_date)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate2(row.departure_date); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'invoice_created',
                                                            title: 'Invoice Date',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Invoice Date</span>
                                                                            <span className="data">{formatDate(row.invoice_created)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.invoice_created); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'sub_total',
                                                            title: 'Invoice Amount',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Invoice Amount</span>
                                                                            <span className="data">{row.sub_total}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <p className="align-right">{row.sub_total}</p>; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'comment_client',
                                                            title: 'Client Comment',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Client Comment</span>
                                                                            <span className="data">{row.comment_client}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.comment_client; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'rejected_by',
                                                            title: 'Correction Requested By',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Correction Requested By</span>
                                                                            <span className="data">{row.rejected_by}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.rejected_by; // or return an empty string, or a different JSX element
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
                                                                            <span className="label">Details </span>
                                                                            <span className="data">
                                                                                {' '}
                                                                                <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick7(rowData)}>
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick7(rowData)}>
                                                                            Details
                                                                        </button>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                    ]}
                                                    totalRecords={filteredPendingRecords.length}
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
                                    </Tab.Panel>
                                    <Tab.Panel>
                                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                            <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                                                {/* <div>
                                                        <button className="btn btn-success test2 mr-2" onClick={handleDownloadClick2}>
                                                            Download&nbsp;Booking&nbsp;Report
                                                        </button>
                                                    </div> */}

                                                <input
                                                    type="text"
                                                    className="form-input w-full shadow search-width"
                                                    placeholder="Search..."
                                                    value={search}
                                                    onChange={(e) => setSearch(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        {loading ? (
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
                                                    records={billunpaidrecordsData}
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
                                                                            return{' '}
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                            ;
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                {rowData.reference_no}
                                                                            </a>
                                                                        </span>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'bill_reference_no | bill_date',
                                                            title: 'Bill ID | Date',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Bill ID | Date</span>
                                                                            <span className="data">
                                                                                {row.bill_reference_no} | {row.bill_date}
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return `${row.bill_reference_no} | ${row.bill_date}`; // or return an empty string, or a different JSX element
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

                                                        // render: (rowData) => `${rowData.bill_reference_no} | ${rowData.bill_date}` },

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
                                                                        return <span>NA</span>;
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
                                                            accessor: 'passenger_details',
                                                            title: 'Passenger Names',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const passengerDetails = replaceBrTag(row.passenger_details);
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Passenger Names </span>
                                                                            <span className="data" dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <span dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'from_city',
                                                            title: 'From City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">From City </span>
                                                                            <span className="data">{row.from_city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.from_city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'to_city',
                                                            title: 'To City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">To City </span>
                                                                            <span className="data">{row.to_city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.to_city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'booking_datetime',
                                                            title: 'Booking Date|Time	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking Date | Time</span>
                                                                            <span className="data">{formatDate(row.booking_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.booking_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'departure_date',
                                                            title: 'Journey Date 	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Journey Date </span>
                                                                            <span className="data">{formatDate2(row.departure_date)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate2(row.departure_date); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },

                                                        {
                                                            accessor: 'sub_total',
                                                            title: 'Invoice Amount',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Invoice Amount</span>
                                                                            <span className="data">{row.sub_total}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <p className="align-right">{row.sub_total}</p>; // or return an empty string, or a different JSX element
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
                                                                            <span className="label">Details </span>
                                                                            <span className="data">
                                                                                <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick8(rowData)}>
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick8(rowData)}>
                                                                            Details
                                                                        </button>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                    ]}
                                                    totalRecords={filteredBillunpaidRecords.length}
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
                                    </Tab.Panel>
                                    <Tab.Panel>
                                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                            <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                                                {/* <div>
                                                        <button className="btn btn-success test2 mr-2" onClick={handleDownloadClick2}>
                                                            Download&nbsp;Booking&nbsp;Report
                                                        </button>
                                                    </div> */}

                                                <input
                                                    type="text"
                                                    className="form-input w-full shadow search-width"
                                                    placeholder="Search..."
                                                    value={search}
                                                    onChange={(e) => setSearch(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        {loading ? (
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
                                                    records={billpaidrecordsData}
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
                                                                            return{' '}
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                            ;
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                {rowData.reference_no}
                                                                            </a>
                                                                        </span>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'bill_reference_no | bill_date',
                                                            title: 'Bill ID | Date',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Bill ID | Date</span>
                                                                            <span className="data">
                                                                                {row.bill_reference_no} | {row.bill_date}
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return `${row.bill_reference_no} | ${row.bill_date}`; // or return an empty string, or a different JSX element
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

                                                        // render: (rowData) => `${rowData.bill_reference_no} | ${rowData.bill_date}` },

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
                                                                        return <span>NA</span>;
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
                                                            accessor: 'passenger_details',
                                                            title: 'Passenger Names',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const passengerDetails = replaceBrTag(row.passenger_details);
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Passenger Names </span>
                                                                            <span className="data" dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <span dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'from_city',
                                                            title: 'From City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">From City </span>
                                                                            <span className="data">{row.from_city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.from_city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'to_city',
                                                            title: 'To City',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">To City </span>
                                                                            <span className="data">{row.to_city}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.to_city; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'booking_datetime',
                                                            title: 'Booking Date|Time	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking Date | Time</span>
                                                                            <span className="data">{formatDate(row.booking_datetime)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.booking_datetime); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'departure_date',
                                                            title: 'Journey Date 	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Journey Date </span>
                                                                            <span className="data">{formatDate2(row.departure_date)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate2(row.departure_date); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },

                                                        {
                                                            accessor: 'sub_total',
                                                            title: 'Invoice Amount',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Invoice Amount</span>
                                                                            <span className="data">{row.sub_total}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <p className="align-right">{row.sub_total}</p>; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        {
                                                            accessor: 'payment_date',
                                                            title: 'Payment Date',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Payment Date</span>
                                                                            <span className="data">{formatDate(row.payment_date)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.payment_date); // or return an empty string, or a different JSX element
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
                                                                            <span className="label">Details </span>
                                                                            <span className="data">
                                                                                <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick9(rowData)}>
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick9(rowData)}>
                                                                            Details
                                                                        </button>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                    ]}
                                                    totalRecords={filteredBillpaidRecords.length}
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
                                    </Tab.Panel>
                                </Tab.Panels>
                            </Tab.Group>
                        </Tab.Panel>
                    </Tab.Panels>
                </Tab.Group>
            </div>
        </div>
    );
};

export default Flight;
