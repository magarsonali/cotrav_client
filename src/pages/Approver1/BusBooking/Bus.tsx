import { Tab } from '@headlessui/react';
import React, { Fragment, useEffect, useState } from 'react';
import { setPageTitle } from '../../../store/themeConfigSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { IRootState } from '../../../store';
import { formatDate } from '@fullcalendar/core';
import IconLoader from '../../../components/Icon/IconLoader';
import { API_BASE_URL } from '../../API';
import { CSVLink } from 'react-csv';
import Swal from 'sweetalert2';
import * as XLSX from 'xlsx';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '../../../components/Icon/IconX';
import useAuth from '../../UseAuth';
interface InputState {
    fromdate: string;
    todate: string;
    bookingtype: string;
    people_id: string;
    Assessment_code: string;
    Data: string;
    Comment: string;
}
interface RowData {
    [key: string]: string;
    reference_no: string;
    user_name: string;
    city: string;
    booking_date: string;
    arrival_datetime: string;
    dep_datetime: string;
    days: string;
    room_type_name: string;
    status_company: string;
    status_taxivaxi: string;
}
interface TravelPolicy {
    bus_budget: string;
    bus_eligibilty: string;
}
const Bus: React.FC = () => {
    useAuth();
    {
        const dispatch = useDispatch();
        const navigate = useNavigate();
        useEffect(() => {
            dispatch(setPageTitle('Bus Booking'));
        }, [dispatch]);

        const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

        const [page, setPage] = useState(1);
        const PAGE_SIZES = [10, 20, 30, 50, 100];
        const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
        const [policydata, setPolicyData] = useState<TravelPolicy[]>([]);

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
        const [modal1, setModal1] = useState(false);
        const [archivedRecords, setArchivedRecords] = useState<RowData[]>([]);
        const [cancelledRecords, setCancelledRecords] = useState<RowData[]>([]);
        const [spocapproRecords, setSpocapproRecords] = useState<RowData[]>([]);
        const [adminapproRecords, setAdminapproRecords] = useState<RowData[]>([]);
        const [unbilledRecords, setUnbilledRecords] = useState<RowData[]>([]);
        const [pendingRecords, setPendingRecords] = useState<RowData[]>([]);
        const [billunpaidRecords, setBillunpaidRecords] = useState<RowData[]>([]);
        const [billpaidRecords, setBillpaidRecords] = useState<RowData[]>([]);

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
        const [search, setSearch] = useState('');
        const currentRole = localStorage.getItem('currentRole');
        const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
        const defaultFont = 'Nunito, sans-serif';
        const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
        if (storedThemeColor) {
            // Parse the string into an object
            const themeColor = JSON.parse(storedThemeColor);
            document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body['main color']);
            document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body['Hover-color']);
            document.documentElement.style.setProperty('--variable--fontFamily', font_family);
        }
        const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'booking_datetime', direction: 'desc' });
        const [JourneysortStatus, setJourneySortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'date_of_journey', direction: 'asc' });
        const access_token = localStorage.getItem('approver1_access_token');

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

        //LOADER
        useEffect(() => {
            loderData();
        }, []);
        const loderData = async () => {
            try {
                setloading(true); // Set loading state to true while fetching data

                if (access_token) {
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);

                    const response = await fetch(`${API_BASE_URL}/bus/getAllAuthoneBusBookings`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    //Unassigned
                    //Assigned
                    //Archived
                    //Cancelled

                    setloading(false); // Set loading state to false when data fetching is complete
                }
            } catch (error) {
                // console.error('Error fetching data:', error);
                setloading(false); // Ensure loading state is set to false in case of error
            }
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
                    // formData.append('ass_code', InputValues.Assessment_code);

                    const response = await fetch(`${API_BASE_URL}/bus/getSpocBusBookingReport`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const responseData = await response.json();
                    // console.log(responseData);
                    return responseData.response.Bookings;
                }
            } catch (error) {
                // console.error('Error fetching data', error);
                throw error;
            }
        };

        const [buttonDisabled, setButtonDisabled] = useState(false); // State to manage button disabled state
        const handleDownloadClick = async (e: React.FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            setButtonDisabled(true); // Disable the button

            try {
                const data = await Reporting(); // Fetch data

                if (data && Array.isArray(data)) {
                    downloadExcel(data);
                } else {
                    // console.error('No data to download');
                }
            } catch (error) {
                // console.error('Error downloading data:', error);
            } finally {
                setButtonDisabled(false); // Re-enable the button once the action is complete
            }
        };

        const downloadExcel = (data: InputState[]) => {
            const worksheet = XLSX.utils.json_to_sheet(data);
            const workbook = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(workbook, worksheet, 'Report');
            XLSX.writeFile(workbook, 'Bus_Report.xlsx');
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

                    const response = await fetch(`${API_BASE_URL}/bus/getSpocBusBookingReport`, {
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
        // console.log(access_token);

        const handleDownloadClick2 = async (e: React.FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            setButtonDisabled(true); // Disable the button

            try {
                const data = await Reporting2(); // Fetch data

                if (data && Array.isArray(data)) {
                    downloadExcel(data);
                } else {
                    // console.error('No data to download');
                }
            } catch (error) {
                // console.error('Error downloading data:', error);
            } finally {
                setButtonDisabled(false); // Re-enable the button once the action is complete
            }
        };

        const downloadExcel2 = (data: any) => {
            const worksheet = XLSX.utils.json_to_sheet(data);
            const workbook = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(workbook, worksheet, 'Report');
            XLSX.writeFile(workbook, 'Bus_Report.xlsx');
        };

        //Datetable Sorting function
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

        //Unassigned

        useEffect(() => {
            // Fetch data from API
            fetchData();
        }, []);
        const fetchData = async () => {
            try {
                if (access_token) {
                    // console.log(access_token);
                    // const access_token = '6b397908e5cd5e8ae6ccc113fbfbf6c2'; // Replace this with your actual access token
                    // const booking_type = 'new'; // Replace this with your actual status

                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    // formData.append('booking_type', booking_type);

                    //console.log(JSON.stringify({ access_token, status }));
                    const response = await fetch(`${API_BASE_URL}/bus/getAllAuthoneBusBookings`, {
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
                    const data = responseData.response;
                    // const bookings = data.Bookings;
                    //Unassigned
                    const unassignedbookings = data.Bookings.filter((booking: any) => booking.booking_type === 'unassigned');
                    if (Array.isArray(unassignedbookings)) {
                        setUnassignedRecords(unassignedbookings);
                        setUnassignedRecordsData(unassignedbookings.slice(0, pageSize));
                    } else {
                        // console.error('Error: Response data is not an array');
                    }
                    //Assigned
                    const bookings = data.Bookings.filter((booking: any) => booking);
                    const assignedbookings = data.Bookings.filter((booking: any) => booking.booking_type === 'assigned');
                    setOne(bookings);
                    if (Array.isArray(assignedbookings)) {
                        setassignedRecords(assignedbookings);
                        setAssignedRecordsData(assignedbookings.slice(0, pageSize));
                    } else {
                        // console.error('Error: Response data is not an array');
                    }
                    // archived
                    const archivedbookings = data.Bookings.filter((booking: any) => booking.booking_type === 'archived');
                    if (Array.isArray(archivedbookings)) {
                        setArchivedRecords(archivedbookings);
                        setArchivedRecordsData(archivedbookings.slice(0, pageSize));
                    } else {
                        // console.error('Error: Response data is not an array');
                    }
                    //Cancelled
                    const rejectedbookings = data.Bookings.filter((booking: any) => booking.booking_type === 'rejected');

                    if (Array.isArray(rejectedbookings)) {
                        setCancelledRecords(rejectedbookings);
                        setCancelledRecordsData(rejectedbookings.slice(0, pageSize));
                    } else {
                        // console.error('Error: Response data is not an array');
                    }
                    //SpocApproval
                    const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'unbilled');

                    // console.log(pendingBookings);
                    if (Array.isArray(pendingBookings)) {
                        setSpocapproRecords(pendingBookings);
                        setSpocapproRecordsData(pendingBookings.slice(0, pageSize));
                    } else {
                        // console.error('Error: Response data is not an array');
                    }
                }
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

        //Unassigned
        useEffect(() => {
            const lowerSearch = search.toLowerCase();
            const filtered = unassignedRecords.filter((item) =>
                [
                    item.reference_no,
                    item.created_type,
                    item.user_name,
                    item.pickup_city,
                    item.drop_city,
                    item.status_taxivaxi,
                    item.sub_total,
                    item.billing_entity,
                    item.status_company,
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

        const handleActionClick1 = (rowData: RowData) => {
            // Navigate to home page with data
            // navigate(`/Approver_1/Bus/view/${rowData.id}`, { state: { rowData } });
            const url = `/Approver_1/Bus/view/${rowData.id}`;
            window.open(url, '_blank');
        };
        //Assigned
        useEffect(() => {
            const lowerSearch = search.toLowerCase();
            const filtered = assignedRecords.filter((item) =>
                [
                    item.reference_no,
                    item.created_type,
                    item.user_name,
                    item.pickup_city,
                    item.drop_city,
                    item.status_taxivaxi,
                    item.sub_total,
                    item.billing_entity,
                    item.status_company,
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
            // navigate(`/Approver_1/Bus/view/${rowData.id}`, { state: { rowData } });
            const url = `/Approver_1/Bus/view/${rowData.id}`;
            window.open(url, '_blank');
        };

        //Archived
        useEffect(() => {
            const lowerSearch = search.toLowerCase();
            const filtered = archivedRecords.filter((item) =>
                [
                    item.reference_no,
                    item.created_type,
                    item.user_name,
                    item.pickup_city,
                    item.drop_city,
                    item.status_taxivaxi,
                    item.sub_total,
                    item.billing_entity,
                    item.status_company,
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
            // navigate(`/Approver_1/Bus/view/${rowData.id}`, { state: { rowData } });
            const url = `/Approver_1/Bus/view/${rowData.id}`;
            window.open(url, '_blank');
        };

        //Cancelled
        useEffect(() => {
            const lowerSearch = search.toLowerCase();
            const filtered = cancelledRecords.filter((item) =>
                [
                    item.reference_no,
                    item.created_type,
                    item.user_name,
                    item.pickup_city,
                    item.drop_city,
                    item.status_taxivaxi,
                    item.sub_total,
                    item.billing_entity,
                    item.status_company,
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
            // navigate(`/Approver_1/Bus/view/${rowData.id}`, { state: { rowData } });
            const url = `/Approver_1/Bus/view/${rowData.id}`;
            window.open(url, '_blank');
        };

        //Spocapproval
        useEffect(() => {
            const lowerSearch = search.toLowerCase();
            const filtered = spocapproRecords.filter((item) =>
                [
                    item.reference_no,
                    item.created_type,
                    item.user_name,
                    item.pickup_city,
                    item.drop_city,
                    item.status_taxivaxi,
                    item.sub_total,
                    item.billing_entity,
                    item.status_company,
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
            // navigate(`/Approver_1/Bus/view/${rowData.id}`, { state: { rowData } });
            const url = `/Approver_1/Bus/view/${rowData.id}`;
            window.open(url, '_blank');
        };

        //ADMIN Approval
        useEffect(() => {
            // Fetch data from API
            AdminData();
        }, []);

        const AdminData = async () => {
            try {
                if (access_token) {
                    // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token

                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    // Fetch data from API

                    const response = await fetch(`${API_BASE_URL}/bus/getAllAuthoneBusBookings`, {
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
                    const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_admin_approval');

                    // console.log(pendingBookings);
                    if (Array.isArray(pendingBookings)) {
                        setAdminapproRecords(pendingBookings);
                        setAdminapproRecordsData(pendingBookings.slice(0, pageSize));
                    } else {
                        // console.error('Error: Response data is not an array');
                    }
                }
            } catch (error) {
                // console.error('Error fetching data');
            }
        };
        //admin
        useEffect(() => {
            const lowerSearch = search.toLowerCase();
            const filtered = adminapproRecords.filter((item) =>
                [
                    item.reference_no,
                    item.created_type,
                    item.user_name,
                    item.pickup_city,
                    item.drop_city,
                    item.status_taxivaxi,
                    item.sub_total,
                    item.billing_entity,
                    item.status_company,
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
            // navigate(`/Approver_1/Bus/view/${rowData.id}`, { state: { rowData } });
            const url = `/Approver_1/Bus/view/${rowData.id}`;
            window.open(url, '_blank');
        };

        //Unbilled
        useEffect(() => {
            // Fetch data from API
            clearedData();
        }, []);

        const clearedData = async () => {
            try {
                if (access_token) {
                    // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token

                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    // Fetch data from API

                    const response = await fetch(`${API_BASE_URL}/bus/getAllAuthoneBusBookings`, {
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
                    const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'cleared_for_billing');

                    // console.log(pendingBookings);
                    if (Array.isArray(pendingBookings)) {
                        setUnbilledRecords(pendingBookings);
                        setUnbilledRecordsData(pendingBookings.slice(0, pageSize));
                    } else {
                        // console.error('Error: Response data is not an array');
                    }
                }
            } catch (error) {
                // console.error('Error fetching data');
            }
        };
        //Unbilled
        useEffect(() => {
            const lowerSearch = search.toLowerCase();
            const filtered = unbilledRecords.filter((item) =>
                [
                    item.reference_no,
                    item.created_type,
                    item.user_name,
                    item.pickup_city,
                    item.drop_city,
                    item.status_taxivaxi,
                    item.sub_total,
                    item.billing_entity,
                    item.status_company,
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
            // navigate(`/Approver_1/Bus/view/${rowData.id}`, { state: { rowData } });
            const url = `/Approver_1/Bus/view/${rowData.id}`;
            window.open(url, '_blank');
        };

        //PENDING
        useEffect(() => {
            // Fetch data from API
            pendingData();
        }, []);

        const pendingData = async () => {
            try {
                if (access_token) {
                    // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token

                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    // Fetch data from API

                    const response = await fetch(`${API_BASE_URL}/bus/getAllAuthoneBusBookings `, {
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
                    const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_correction');

                    // console.log(pendingBookings);
                    if (Array.isArray(pendingBookings)) {
                        setPendingRecords(pendingBookings);
                        setPendingRecordsData(pendingBookings.slice(0, pageSize));
                    } else {
                        // console.error('Error: Response data is not an array');
                    }
                }
            } catch (error) {
                // console.error('Error fetching data');
            }
        };
        //pending
        useEffect(() => {
            const lowerSearch = search.toLowerCase();
            const filtered = pendingRecords.filter((item) =>
                [
                    item.reference_no,
                    item.created_type,
                    item.user_name,
                    item.pickup_city,
                    item.drop_city,
                    item.status_taxivaxi,
                    item.sub_total,
                    item.billing_entity,
                    item.status_company,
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
            // navigate(`/Approver_1/Bus/view/${rowData.id}`, { state: { rowData } });
            const url = `/Approver_1/Bus/view/${rowData.id}`;
            window.open(url, '_blank');
        };
        //BilledUNpaid
        useEffect(() => {
            // Fetch data from API
            unpaidData();
        }, []);

        const unpaidData = async () => {
            try {
                if (access_token) {
                    // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token

                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    // Fetch data from API

                    const response = await fetch(`${API_BASE_URL}/bus/getAllAuthoneBusBookings`, {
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
                    const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'billed');

                    // console.log(pendingBookings);
                    if (Array.isArray(pendingBookings)) {
                        setBillunpaidRecords(pendingBookings);
                        setBillunpaidRecordsData(pendingBookings.slice(0, pageSize));
                    } else {
                        // console.error('Error: Response data is not an array');
                    }
                }
            } catch (error) {
                // console.error('Error fetching data');
            }
        };
        //billunpiad
        useEffect(() => {
            const lowerSearch = search.toLowerCase();
            const filtered = billunpaidRecords.filter((item) =>
                [
                    item.reference_no,
                    item.created_type,
                    item.user_name,
                    item.pickup_city,
                    item.drop_city,
                    item.status_taxivaxi,
                    item.sub_total,
                    item.billing_entity,
                    item.status_company,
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
            // navigate(`/Approver_1/Bus/view/${rowData.id}`, { state: { rowData } });
            const url = `/Approver_1/Bus/view/${rowData.id}`;
            window.open(url, '_blank');
        };

        //Billpaid
        useEffect(() => {
            // Fetch data from API
            paidData();
        }, []);

        const paidData = async () => {
            try {
                if (access_token) {
                    // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token

                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    // Fetch data from API

                    const response = await fetch(`${API_BASE_URL}/bus/getAllAuthoneBusBookings `, {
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
                    const billedBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'paid');

                    // console.log(pendingBookings);
                    if (Array.isArray(billedBookings)) {
                        setBillpaidRecords(billedBookings);
                        setBillpaidRecordsData(billedBookings.slice(0, pageSize));
                    } else {
                        // console.error('Error: Response data is not an array');
                    }
                }
            } catch (error) {
                // console.error('Error fetching data');
            }
        };

        //Billpaid
        useEffect(() => {
            const lowerSearch = search.toLowerCase();
            const filtered = billpaidRecords.filter((item) =>
                [
                    item.reference_no,
                    item.created_type,
                    item.user_name,
                    item.pickup_city,
                    item.drop_city,
                    item.status_taxivaxi,
                    item.sub_total,
                    item.billing_entity,
                    item.status_company,
                    item.passenger_details,
                ].some((value) => value?.toString().toLowerCase().includes(lowerSearch))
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
            // navigate(`/Approver_1/Bus/view/${rowData.id}`, { state: { rowData } });
            const url = `/Approver_1/Bus/view/${rowData.id}`;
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
                    const formData = new URLSearchParams();
                    const send_sms = '1';
                    const send_email = '1';
                    formData.append('access_token', access_token);
                    formData.append('booking_id', id);
                    formData.append('send_sms', send_sms);
                    formData.append('send_email', send_email);
                    formData.append('reason_cancel', InputValues.Comment);
                    // Show confirmation dialog
                    // console.log(formData.toString());
                    const confirmation = await Swal.fire({
                        title: 'Reject Booking',
                        html: `<span style="color: red;">Are you sure you want to reject this bus booking?</span><br/><strong>Booking ID: ${reference_no}</strong>`,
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
                        const response = await fetch(`${API_BASE_URL}/bus/rejectAuthoneBusBooking`, {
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
                                // location.reload(); // Reload the page after clicking OK
                                setCancelledIds((prevIds) => [...prevIds, id]);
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
                console.log(id);
                formData.append('people_id', id);

                const response = await fetch(`${API_BASE_URL}/bus/getBusTravelPolicyByPeople`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const responseData = await response.json();
                const Data = responseData.result;
                setPolicyData(Data);
                // console.log(Data);
            } catch {}
        };

        //Accept Bookings
        const [acceptIds, setAcceptIds] = useState<string[]>([]);
        const [hiddenIds, setHiddenIds] = useState<string[]>([]);

        const handleAccept = async (rowData: RowData) => {
            try {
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

                    // Show confirmation dialog
                    const confirmation = await Swal.fire({
                        title: 'Approve Booking',
                        // text: 'Are you sure you want to approve this taxi booking?',
                        html: `<span style="color: green;">Are you sure you want to approve this bus booking?</span><br/><span style="color:blue;">Booking ID: ${reference_no}</span>`,

                        showCancelButton: true,
                        confirmButtonColor: '#008000',
                        cancelButtonColor: '#3085d6',
                        confirmButtonText: 'Yes!',
                        customClass: 'sweet-alerts',
                    });

                    if (confirmation.isConfirmed) {
                        setloading2(true);
                        // Immediately show "Accepted"
                        // setAcceptIds((prevIds) => [...prevIds, id]);

                        // Proceed with acceptance
                        const response = await fetch(`${API_BASE_URL}/bus/acceptAuthoneBusBooking`, {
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
                                // location.reload(); // Reload the page after clicking OK
                                setAcceptIds((prevIds) => [...prevIds, id]);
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
                //   console.error('Error accepting booking:', error);
                // Handle error, e.g., display a generic error message
                setloading2(false);
                Swal.fire({
                    title: 'Error',
                    text: 'An error occurred while processing your request. Please try again later.',
                    icon: 'error',
                });
            }
        };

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
                <p style={{ color: 'green' }}>Approved</p>
            ) : (
                <button
                    className="btn btn-success datatable-icon success"
                    onClick={() => {
                        handleAccept(rowData), TravelPolicy(rowData);
                    }}
                >
                    Approve
                </button>
            );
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
        const handleSelectChange = (event: { target: { value: any } }) => {
            const value = event.target.value;
            setSelectedBookingType(value);
            setInputValues((prevValues) => ({
                ...prevValues,
                bookingtype: value,
            }));
        };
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
                        //  console.log(bookingData);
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
                                                    {error && <div className="text-red-200">{error}</div>}
                                                    <div className="mt-8 flex items-center justify-end">
                                                        <button type="button" className="btn btn-danger test2" onClick={() => setModal1(false)}>
                                                            Close
                                                        </button>
                                                        <button
                                                            type="submit"
                                                            className="btn btn-primary test2 ltr:ml-4 rtl:mr-4"
                                                            disabled={buttonDisabled} // Disable button based on state
                                                        >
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
                {/* {loading ? ( // Display loader if loading state is true
        <div className="loader custom-loader item-center justify-center">
            <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
        </div>
    ) : ( */}
                <div className="panel">
                    {/* <h5 className="font-semibold text-xs dark:text-white-light">Taxi</h5> */}
                    <Tab.Group>
                        <Tab.List className="mt-3 font-bold flex flex-wrap justify-center border-b border-white-light dark:border-[#191e3a]">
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
                                        Bus Bookings
                                        {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                    </button>
                                )}
                            </Tab>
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
                                        Bus Invoices
                                        {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                    </button>
                                )}
                            </Tab>
                        </Tab.List>
                        <Tab.Panels>
                            <Tab.Panel>
                                <Tab.Group>
                                    <Tab.List className="mt-3 font-bold flex gap-1 border-b border-white-light dark:border-[#191e3a]">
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

                                                    <input type="text" className="form-input shadow search-width" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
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
                                                        // className='whitespace-nowrap responsive-table table-striped table-hover table-bordered table-compact'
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
                                                                                <span className="data ">
                                                                                    {' '}
                                                                                    <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                        {rowData.reference_no}
                                                                                    </a>
                                                                                </span>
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
                                                                accessor: 'pickup_city',
                                                                title: 'From City',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">From City</span>
                                                                                <span className="data">{row.pickup_city}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return row.pickup_city; // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'drop_city',
                                                                title: 'To City',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">To City</span>
                                                                                <span className="data">{row.drop_city}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return row.drop_city; // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'booking_datetime',
                                                                title: 'Booking Date |Time 	',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Booking Date |Time</span>
                                                                                <span className="data">{formatDate(row.booking_datetime)}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return formatDate(row.booking_datetime); // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'date_of_journey',
                                                                title: 'Journey date | Time	',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Journey Date |Time</span>
                                                                                <span className="data">{formatDate(row.date_of_journey)}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return formatDate(row.date_of_journey); // or return an empty string, or a different JSX element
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
                                                                                        {row.auth_accept_time === '0000-00-00 00:00:00' ||
                                                                                        row.auth_accept_time === 'NA' ||
                                                                                        row.auth_accept_time === null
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
                                                                                <span className="data">{ClientStatus()}</span>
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
                                                                                    <p>
                                                                                        (
                                                                                        {rowData.taxivaxi_accept_time === '0000-00-00 00:00:00' ||
                                                                                        rowData.taxivaxi_accept_time === 'NA' ||
                                                                                        rowData.taxivaxi_accept_time === null
                                                                                            ? 'NA'
                                                                                            : formatDate(rowData.taxivaxi_accept_time)}
                                                                                        )
                                                                                    </p>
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
                                                                accessor: 'Approve_booking',
                                                                title: 'Approve Booking',
                                                                sortable: false,
                                                                render: (rowData) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Approve Booking</span>
                                                                                <span className="data">{renderAcceptButton(rowData)}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return renderAcceptButton(rowData); // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'Reject_booking',
                                                                title: 'Reject Booking',
                                                                sortable: false,
                                                                render: (rowData) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    const Rejectbooking = () => {
                                                                        const id = rowData.id;
                                                                        const isCancelled = cancelledIds.includes(id);
                                                                        const { status_taxivaxi } = rowData;
                                                                        const { status_company } = rowData;
                                                                        const { journey_id } = rowData;
                                                                        if (status_taxivaxi === 'Accepted') {
                                                                            return null; // Hide the Cancel button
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
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Reject Booking</span>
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
                                                                                <span className="label">Details</span>
                                                                                <span className="data">
                                                                                    {' '}
                                                                                    <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick1(rowData)}>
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
                                                                                <span className="data ">
                                                                                    {' '}
                                                                                    <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                        {rowData.reference_no}
                                                                                    </a>
                                                                                </span>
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
                                                                accessor: 'pickup_city',
                                                                title: 'From City',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">From City </span>
                                                                                <span className="data">{row.pickup_city}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return row.pickup_city; // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'drop_city',
                                                                title: 'To City',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">To City </span>
                                                                                <span className="data">{row.drop_city}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return row.drop_city; // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'booking_datetime',
                                                                title: 'Booking Date |Time	',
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
                                                                accessor: 'date_of_journey',
                                                                title: 'Journey date | Time	',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Journey Date | Time</span>
                                                                                <span className="data">{formatDate(row.date_of_journey)}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return formatDate(row.date_of_journey); // or return an empty string, or a different JSX element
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
                                                                                    <button className="btn btn-primary details-button" onClick={() => handleActionClick(rowData)}>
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
                                                                                    <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                        {rowData.reference_no}
                                                                                    </a>
                                                                                </span>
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
                                                                accessor: 'pickup_city',
                                                                title: 'From City',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">From City</span>
                                                                                <span className="data">{row.pickup_city}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return row.pickup_city; // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'drop_city',
                                                                title: 'To City',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">To City</span>
                                                                                <span className="data">{row.drop_city}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return row.drop_city; // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'booking_datetime',
                                                                title: 'Booking Date |Time	',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Booking Date |Time </span>
                                                                                <span className="data">{formatDate(row.booking_datetime)}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return formatDate(row.booking_datetime); // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'date_of_journey',
                                                                title: 'Journey date | Time	',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Journey Date |Time </span>
                                                                                <span className="data">{formatDate(row.date_of_journey)}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return formatDate(row.date_of_journey); // or return an empty string, or a different JSX element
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
                                                                                        {row.auth_accept_time === '0000-00-00 00:00:00' ||
                                                                                        row.auth_accept_time === 'NA' ||
                                                                                        row.auth_accept_time === null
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
                                                                                <span className="label">Client Approval Status </span>
                                                                                <span className="data">{ClientStatus()}</span>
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
                                                                                    <p>
                                                                                        (
                                                                                        {rowData.taxivaxi_accept_time === '0000-00-00 00:00:00' ||
                                                                                        rowData.taxivaxi_accept_time === 'NA' ||
                                                                                        rowData.taxivaxi_accept_time === null
                                                                                            ? 'NA'
                                                                                            : formatDate(rowData.taxivaxi_accept_time)}
                                                                                        )
                                                                                    </p>
                                                                                </>
                                                                            );
                                                                        } else if (rowData.status_taxivaxi === 'Assigned') {
                                                                            return (
                                                                                <>
                                                                                    <span style={{ color: 'green' }}>{rowData.status_taxivaxi} </span>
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
                                                                                <span className="label">Vendor Status </span>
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
                                                                                <span className="label">Client Approval Status </span>
                                                                                <span className="data">
                                                                                    <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick2(rowData)}>
                                                                                        Details
                                                                                    </button>
                                                                                </span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return (
                                                                            <span>
                                                                                <button className="btn btn-primary details-button" onClick={() => handleActionClick2(rowData)}>
                                                                                    Details
                                                                                </button>
                                                                            </span>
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
                                                                                <span className="label">Booking ID:</span>

                                                                                <span className="data ">
                                                                                    {' '}
                                                                                    <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                        {rowData.reference_no}
                                                                                    </a>
                                                                                </span>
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
                                                                accessor: 'pickup_city',
                                                                title: 'From City',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">From City</span>

                                                                                <span className="data">{row.pickup_city}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return row.pickup_city; // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'drop_city',
                                                                title: 'To City',
                                                                sortable: true,
                                                                render: (rowData) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">To City</span>
                                                                                <span className="data">{rowData.drop_city}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return rowData.drop_city; // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'booking_datetime',
                                                                title: 'Booking Date |Time	',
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
                                                                accessor: 'date_of_journey',
                                                                title: 'Journey date | Time	',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Journey Date | Time </span>
                                                                                <span className="data">{formatDate(row.date_of_journey)}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return formatDate(row.date_of_journey); // or return an empty string, or a different JSX element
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
                                                                                        {row.auth_accept_time === '0000-00-00 00:00:00' ||
                                                                                        row.auth_accept_time === 'NA' ||
                                                                                        row.auth_accept_time === null
                                                                                            ? 'NA'
                                                                                            : formatDate(row.auth_accept_time)}
                                                                                        )
                                                                                    </p>
                                                                                </>
                                                                            );
                                                                        } else if (row.status_company === 'Rejected | Approver') {
                                                                            return (
                                                                                <>
                                                                                    <span style={{ color: 'red' }}>{row.status_company} </span>
                                                                                    <p>
                                                                                        (
                                                                                        {row.auth_reject_time === '0000-00-00 00:00:00' ||
                                                                                        row.auth_reject_time === 'NA' ||
                                                                                        row.auth_reject_time === null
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
                                                                                        {row.spoc_cancel_date === '0000-00-00 00:00:00' ||
                                                                                        row.spoc_cancel_date === 'NA' ||
                                                                                        row.spoc_cancel_date === null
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
                                                                                <span className="label">Client Approval Status </span>
                                                                                <span className="data">{ClientStatus()}</span>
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
                                                                                <span className="label">Vendor Status </span>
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
                                                                                <span className="label">Details </span>
                                                                                <span className="data">
                                                                                    <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick3(rowData)}>
                                                                                        Details
                                                                                    </button>
                                                                                </span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return (
                                                                            <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick3(rowData)}>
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
                                    <Tab.List className="mt-3 flex lg:gap-1 gap-0 border-b border-white-light dark:border-[#191e3a]">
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
                                                    className={`relative font-bold text-xs  px-3 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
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
                                                    <div>
                                                        <input
                                                            type="text"
                                                            className="form-input w-full shadow search-width"
                                                            placeholder="Search..."
                                                            value={search}
                                                            onChange={(e) => setSearch(e.target.value)}
                                                        />
                                                    </div>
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
                                                                                <span className="data ">
                                                                                    {' '}
                                                                                    <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                        {rowData.reference_no}
                                                                                    </a>
                                                                                </span>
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
                                                                accessor: 'pickup_city',
                                                                title: 'Pickup Location',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Pickup Location </span>
                                                                                <span className="data">{row.pickup_city}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return row.pickup_city; // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'drop_city',
                                                                title: 'Drop Location',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Drop Location</span>
                                                                                <span className="data">{row.drop_city}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return row.drop_city; // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'booking_datetime',
                                                                title: 'Booking date | Time	',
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
                                                                accessor: 'pickup_datetime_taxivaxi',
                                                                title: 'Pickup Date | Time	',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Journey Date | Time </span>
                                                                                <span className="data">{formatDate(row.date_of_journey)}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return formatDate(row.date_of_journey); // or return an empty string, or a different JSX element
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
                                                                                <span className="label">Invoice Date </span>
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
                                                                                <span className="label">Details </span>
                                                                                <span className="data">
                                                                                    <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick4(rowData)}>
                                                                                        Details
                                                                                    </button>
                                                                                </span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return (
                                                                            <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick4(rowData)}>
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
                                                                                <span className="data ">
                                                                                    {' '}
                                                                                    <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                        {rowData.reference_no}
                                                                                    </a>
                                                                                </span>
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
                                                                accessor: 'pickup_city',
                                                                title: 'Pickup Location',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Pickup Location </span>
                                                                                <span className="data">{row.pickup_city}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return row.pickup_city; // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'drop_city',
                                                                title: 'Drop Location',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Drop Location </span>
                                                                                <span className="data">{row.drop_city}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return row.drop_city; // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'booking_datetime',
                                                                title: 'Booking date | Time	',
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
                                                                accessor: 'pickup_datetime_taxivaxi',
                                                                title: 'Pickup Date | Time	',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Journey Date | Time </span>
                                                                                <span className="data">{formatDate(row.pickup_datetime_taxivaxi)}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return formatDate(row.pickup_datetime_taxivaxi); // or return an empty string, or a different JSX element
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
                                                                                <span className="label">Invoice Date </span>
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
                                                                                <span className="label">Invoice Amount </span>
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
                                                                title: 'Spoc Clearance Date | Time',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Spoc Clearance Date | Time </span>
                                                                                <span className="data">{formatDate(row.spoc_accept_time)}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return formatDate(row.spoc_accept_time); // or return an empty string, or a different JSX element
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
                                                                                    <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick5(rowData)}>
                                                                                        Details
                                                                                    </button>
                                                                                </span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return (
                                                                            <button className="btn btn-primary details-button datatable-icon" onClick={() => handleActionClick5(rowData)}>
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
                                                                                <span className="data ">
                                                                                    {' '}
                                                                                    <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                        {rowData.reference_no}
                                                                                    </a>
                                                                                </span>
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
                                                                accessor: 'pickup_city',
                                                                title: 'Pickup Location',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Pickup Location </span>
                                                                                <span className="data">{row.pickup_city}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return row.pickup_city; // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'drop_city',
                                                                title: 'Drop Location',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Drop Location </span>
                                                                                <span className="data">{row.drop_city}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return row.drop_city; // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'booking_datetime',
                                                                title: 'Booking date | Time	',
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
                                                                accessor: 'pickup_datetime_taxivaxi',
                                                                title: 'Pickup Date | Time	',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Pickup Date | Time</span>
                                                                                <span className="data">{formatDate(row.pickup_datetime_taxivaxi)}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return formatDate(row.pickup_datetime_taxivaxi); // or return an empty string, or a different JSX element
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
                                                                title: 'Spoc Clearance Date | Time',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    const displayValue = row.spoc_accept_time ? formatDate(row.spoc_accept_time) : 'NA';
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Spoc Clearance Date | Time</span>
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
                                                        className="form-input  w-full shadow search-width"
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
                                                                                <span className="data ">
                                                                                    {' '}
                                                                                    <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                        {rowData.reference_no}
                                                                                    </a>
                                                                                </span>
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
                                                                accessor: 'pickup_city',
                                                                title: 'Pickup Location',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Pickup Location</span>
                                                                                <span className="data">{row.pickup_city}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return row.pickup_city; // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'drop_city',
                                                                title: 'Drop Location',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Drop Location </span>
                                                                                <span className="data">{row.drop_city}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return row.drop_city; // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'booking_datetime',
                                                                title: 'Booking date | Time	',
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
                                                                accessor: 'pickup_datetime_taxivaxi',
                                                                title: 'Pickup Date | Time	',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Pickup Date | Time</span>
                                                                                <span className="data">{formatDate(row.pickup_datetime_taxivaxi)}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return formatDate(row.pickup_datetime_taxivaxi); // or return an empty string, or a different JSX element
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
                                                                                <span className="label">Invoice Amount </span>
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
                                                                                <span className="label">Client Comment </span>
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
                                                                                <span className="label">Correction Requested By </span>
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
                                                                                <span className="data ">
                                                                                    {' '}
                                                                                    <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                        {rowData.reference_no}
                                                                                    </a>
                                                                                </span>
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
                                                                title: 'Bill Id|Date',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Booking Date | Time</span>
                                                                                <span className="data">
                                                                                    `${row.bill_reference_no} | ${formatDate(row.bill_date)}`
                                                                                </span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return `${row.bill_reference_no} | ${formatDate(row.bill_date)}`; // or return an empty string, or a different JSX element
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
                                                                accessor: 'pickup_city',
                                                                title: 'Pickup Location',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Pickup Location </span>
                                                                                <span className="data">{row.pickup_city}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return row.pickup_city; // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'drop_city',
                                                                title: 'Drop Location',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Drop Location </span>
                                                                                <span className="data">{row.drop_city}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return row.drop_city; // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'booking_datetime',
                                                                title: 'Booking date | Time	',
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
                                                                accessor: 'pickup_datetime_taxivaxi',
                                                                title: 'Pickup Date | Time	',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Pickup Date | Time</span>
                                                                                <span className="data">{formatDate(row.pickup_datetime_taxivaxi)}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return formatDate(row.pickup_datetime_taxivaxi); // or return an empty string, or a different JSX element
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
                                                                                    <button className="btn btn-primary details-button" onClick={() => handleActionClick8(rowData)}>
                                                                                        Details
                                                                                    </button>
                                                                                </span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return (
                                                                            <button className="btn btn-primary details-button" onClick={() => handleActionClick8(rowData)}>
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
                                                                                <span className="data ">
                                                                                    {' '}
                                                                                    <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleActionClick(rowData)}>
                                                                                        {rowData.reference_no}
                                                                                    </a>
                                                                                </span>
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
                                                                                <span className="label">Booking Date | Time</span>
                                                                                <span className="data">
                                                                                    `${row.bill_reference_no} | ${formatDate(row.bill_date)}`
                                                                                </span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return `${row.bill_reference_no} | ${formatDate(row.bill_date)}`; // or return an empty string, or a different JSX element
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
                                                                accessor: 'pickup_city',
                                                                title: 'Pickup Location',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">From City </span>
                                                                                <span className="data">{row.pickup_city}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return row.pickup_city; // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'drop_city',
                                                                title: 'Drop Location',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">To City </span>
                                                                                <span className="data">{row.drop_city}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return row.drop_city; // or return an empty string, or a different JSX element
                                                                    }
                                                                },
                                                            },
                                                            {
                                                                accessor: 'booking_datetime',
                                                                title: 'Booking date | Time	',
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
                                                                accessor: 'pickup_datetime_taxivaxi',
                                                                title: 'Pickup Date | Time	',
                                                                sortable: true,
                                                                render: (row) => {
                                                                    const isMobileView = window.innerWidth <= 768;
                                                                    if (isMobileView) {
                                                                        return (
                                                                            <div className="table-row">
                                                                                <span className="label">Pickup Date | Time</span>
                                                                                <span className="data">{formatDate(row.pickup_datetime_taxivaxi)}</span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return formatDate(row.pickup_datetime_taxivaxi); // or return an empty string, or a different JSX element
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
                                                                                    <button className="btn btn-primary details-button" onClick={() => handleActionClick9(rowData)}>
                                                                                        Details
                                                                                    </button>
                                                                                </span>
                                                                            </div>
                                                                        );
                                                                    } else {
                                                                        return (
                                                                            <button className="btn btn-primary details-button" onClick={() => handleActionClick9(rowData)}>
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
                {/* )} */}
            </div>
        );
    }
};
export default Bus;
