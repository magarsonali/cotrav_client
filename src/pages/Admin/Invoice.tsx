import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useMemo, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../store';
import { setPageTitle } from '../../store/themeConfigSlice';
import IconBell from '../../components/Icon/IconBell';
import { useNavigate } from 'react-router-dom';
import { Tab } from '@headlessui/react';
import IconLoader from '../../components/Icon/IconLoader';
import { API_BASE_URL } from '../API';
import { Dialog, Transition } from '@headlessui/react';
import * as XLSX from 'xlsx';
import IconX from '../../components/Icon/IconX';
import useAuth from '../UseAuth';
import Swal from 'sweetalert2';
import Flatpickr from 'react-flatpickr';
import { format } from 'date-fns'; // Import date-fns to handle date formatting
import 'flatpickr/dist/flatpickr.css';
import { Popover, Rating, Text } from '@mantine/core';
import { FaStar } from 'react-icons/fa';
import Select from 'react-select';
import Bus from '../Approver2/BusBookings/Bus';
interface RowData {
    [key: string]: string;
    reference_no: string;
    user_name: string;
    no_of_seats: string;
    from_city: string;
    to_city: string;
    booking_datetime: string;
    status_company: string;
    status_tv: string;
    booking_type: string;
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
    Comment: string;
    reference_no4: string;
    admin_approver_reason: string;
    // pickup_location2: string;
    // pickup_datetime2: string;
    spoc_name4: string;
    prn_no3: string;
    people_id1: string;
    spoc_id: string;
    spoc_id1: string;
    city3: string;
    date4: string;
    reason_cancel: string;
    AssCode: string;
    fromdate1: string;
    todate1: string;
    Data1: string;
}

interface VisibleButtons {
    [key: string]: boolean;
}
type Feedback = {
    name: string;
    rating: number;
};
interface RatingWithFeedbackProps {
    value: number;
    feedbacks: Feedback[];
}
type SelectedData = {
    rowData: RowData;
    type: string;
};

const Invoice: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Invoice'));
    }, [dispatch]);

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const startMonth = 3;

    const months = useMemo(() => {
        const list = [];
        for (let m = startMonth; m < currentMonth; m++) {
            list.push({ name: monthNames[m], index: m });
        }
        return list;
    }, [currentMonth]);

    const defaultMonthIndex = months.length - 1;

    const [flightMonthIndex, setFlightMonthIndex] = useState(defaultMonthIndex);
    const [taxiMonthIndex, setTaxiMonthIndex] = useState(defaultMonthIndex);
    const [trainMonthIndex, setTrainMonthIndex] = useState(defaultMonthIndex);
    const [busMonthIndex, setBusMonthIndex] = useState(defaultMonthIndex);
    const [hotelMonthIndex, setHotelMonthIndex] = useState(defaultMonthIndex);
    const [selectedTabIndex, setSelectedTabIndex] = useState(0);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    //Flight
    const [filghtPendingRecords, setfilghtPendingRecords] = useState<RowData[]>([]);
    const [flightClearedRecords, setFightClearedRecords] = useState<RowData[]>([]);
    const [flightCorreactionRecords, setflightCorreactionRecords] = useState<RowData[]>([]);

    const [filghtPendingRecordsData, setfilghtPendingRecordsData] = useState<RowData[]>([]);
    const [flightClearedRecordsData, setFightClearedRecordsData] = useState<RowData[]>([]);
    const [flightCorreactionRecordsData, setflightCorreactionRecordsData] = useState<RowData[]>([]);
    //Taxi
    const [taxiPendingRecords, settaxiPendingRecords] = useState<RowData[]>([]);
    const [taxiClearedRecords, setTaxiClearedRecords] = useState<RowData[]>([]);
    const [taxiCorreactionRecords, settaxiCorreactionRecords] = useState<RowData[]>([]);

    const [taxiPendingRecordsData, settaxiPendingRecordsData] = useState<RowData[]>([]);
    const [taxiClearedRecordsData, settaxiClearedRecordsData] = useState<RowData[]>([]);
    const [taxiCorreactionRecordsData, settaxiCorreactionRecordsData] = useState<RowData[]>([]);
    //Train
    const [trainPendingRecords, setTrainPendingRecords] = useState<RowData[]>([]);
    const [trainClearedRecords, setTrainClearedRecords] = useState<RowData[]>([]);
    const [trainCorreactionRecords, settrainCorreactionRecords] = useState<RowData[]>([]);

    const [trainPendingRecordsData, setTrainPendingRecordsData] = useState<RowData[]>([]);
    const [trainClearedRecordsData, setTrainClearedRecordsData] = useState<RowData[]>([]);
    const [trainCorreactionRecordsData, setTrainCorreactionRecordsData] = useState<RowData[]>([]);
    //Bus
    const [busPendingRecords, setbusPendingRecords] = useState<RowData[]>([]);
    const [busClearedRecords, setbusClearedRecords] = useState<RowData[]>([]);
    const [busCorreactionRecords, setbusCorreactionRecords] = useState<RowData[]>([]);

    const [busPendingRecordsData, setbusPendingRecordsData] = useState<RowData[]>([]);
    const [busClearedRecordsData, setbusClearedRecordsData] = useState<RowData[]>([]);
    const [busCorreactionRecordsData, setbusCorreactionRecordsData] = useState<RowData[]>([]);
    //Hotel
    const [hotelPendingRecords, sethotelPendingRecords] = useState<RowData[]>([]);
    const [hotelClearedRecords, sethotelClearedRecords] = useState<RowData[]>([]);
    const [hotelCorreactionRecords, sethotelCorreactionRecords] = useState<RowData[]>([]);

    const [hotelPendingRecordsData, sethotelPendingRecordsData] = useState<RowData[]>([]);
    const [hotelClearedRecordsData, sethotelClearedRecordsData] = useState<RowData[]>([]);
    const [hotelCorreactionRecordsData, sethotelCorreactionRecordsData] = useState<RowData[]>([]);

    const access_token = localStorage.getItem('admin_access_token');
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'booking_datetime', direction: 'desc' });
    const [JourneysortStatus, setJourneySortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'departure_date', direction: 'asc' });
    const [loading, setLoading] = useState(true); // State to track loading
    const [assessment, setAssessment] = useState<Assessment_code[]>([]);
    const admin_id = localStorage.getItem('admin_admin_id');

    const currentRole = localStorage.getItem('currentRole');
    const has_admin_approve = localStorage.getItem(`${currentRole}_has_admin_approve`) || '';
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body['main color']);
        document.documentElement.style.setProperty('--variable--body--text2', themeColor.Body['textColor2']);
        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body['Hover-color']);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);
    }
    useEffect(() => {
        if (months.length > 0) {
            const selectedMonth = months[defaultMonthIndex]; // ← index = 5
            callFlightApiWithMonthYear(selectedMonth.index, currentDate.getFullYear());
        }
    }, [months]);

    const callFlightApiWithMonthYear = async (month: number, year: number) => {
        const formattedMonth = String(month + 1).padStart(2, '0'); // month + 1 to get 1-based month
        const formattedYear = year.toString();
        // console.log(formattedMonth);

        if (access_token) {
            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
            formData.append('month', formattedMonth);
            formData.append('year', formattedYear);

            try {
                setLoading(true);

                const response = await fetch(`${API_BASE_URL}/flights/getAllAdminInvoiceFlightBookings`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const responseData = await response.json();
                const data = responseData.response;

                if (responseData.success === '1' && Array.isArray(data.Bookings)) {
                    const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_admin_approval');
                    setfilghtPendingRecords(pendingBookings);
                    setfilghtPendingRecordsData(pendingBookings.slice(0, pageSize));
                } else {
                    setfilghtPendingRecords([]); // Reset state when no data found
                    setfilghtPendingRecordsData([]);
                }

                if (responseData.success === '1' && Array.isArray(data.Bookings)) {
                    const clearBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'cleared_for_billing');
                    setFightClearedRecords(clearBookings);
                    setFightClearedRecordsData(clearBookings.slice(0, pageSize));
                } else {
                    setFightClearedRecords([]); // Reset state when no data found
                    setFightClearedRecordsData([]);
                }
                if (responseData.success === '1' && Array.isArray(data.Bookings)) {
                    const Bookings = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_correction');
                    setflightCorreactionRecords(Bookings);
                    setflightCorreactionRecordsData(Bookings.slice(0, pageSize));
                } else {
                    setflightCorreactionRecords([]); // Reset state when no data found
                    setflightCorreactionRecordsData([]);
                }

                setLoading(false);
            } catch (error) {
                setLoading(false);
                // console.error('Error fetching data:', error);
            }
        }
    };

    useEffect(() => {
        if (months.length > 0) {
            const selectedMonth = months[defaultMonthIndex]; // ← index = 5
            callTaxiApiWithMonthYear(selectedMonth.index, currentDate.getFullYear());
        }
    }, [months]);

    const callTaxiApiWithMonthYear = async (month: number, year: number) => {
        try {
            setLoading(true); // Set loading state to true while fetching data
            const formattedMonth = String(month + 1).padStart(2, '0'); // month + 1 to get 1-based month
            const formattedYear = year.toString();
            // console.log(formattedMonth);

            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('month', formattedMonth);
                formData.append('year', formattedYear);

                const response = await fetch(`${API_BASE_URL}/taxis/getAllAdminInvoiceTaxiBookings`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const responseData = await response.json();
                const data = responseData.response;

                if (responseData.success === '1' && Array.isArray(data.Bookings)) {
                    const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_admin_approval');
                    settaxiPendingRecords(pendingBookings);
                    settaxiPendingRecordsData(pendingBookings.slice(0, pageSize));
                } else {
                    settaxiPendingRecords([]); // Reset state when no data found
                    settaxiPendingRecordsData([]);
                    console.warn('No pending bookings found or invalid response:', responseData.error);
                }

                if (responseData.success === '1' && Array.isArray(data.Bookings)) {
                    const clearBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'cleared_for_billing');
                    setTaxiClearedRecords(clearBookings);
                    settaxiClearedRecordsData(clearBookings.slice(0, pageSize));
                } else {
                    setTaxiClearedRecords([]); // Reset state when no data found
                    settaxiClearedRecordsData([]);
                    console.warn('No cleared bookings found or invalid response:', responseData.error);
                }

                if (responseData.success === '1' && Array.isArray(data.Bookings)) {
                    const correctionBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_correction');
                    settaxiCorreactionRecords(correctionBookings);
                    settaxiCorreactionRecordsData(correctionBookings.slice(0, pageSize));
                } else {
                    settaxiCorreactionRecords([]); // Reset state when no data found
                    settaxiCorreactionRecordsData([]);
                    console.warn('No cleared bookings found or invalid response:', responseData.error);
                }

                setLoading(false); // Set loading state to false when data fetching is complete
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
            setLoading(false); // Ensure loading state is set to false in case of error
        }
    };
    useEffect(() => {
        if (months.length > 0) {
            const selectedMonth = months[defaultMonthIndex]; // ← index = 5
            callTrainApiWithMonthYear(selectedMonth.index, currentDate.getFullYear());
        }
    }, [months]);

    const callTrainApiWithMonthYear = async (month: number, year: number) => {
        try {
            setLoading(true); // Set loading state to true while fetching data

            const formattedMonth = String(month + 1).padStart(2, '0'); // month + 1 to get 1-based month
            const formattedYear = year.toString();

            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('month', formattedMonth);
                formData.append('year', formattedYear);

                const response = await fetch(`${API_BASE_URL}/trains/getAllAdminInvoiceTrainBookings`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const responseData = await response.json();
                const data = responseData.response;

                if (responseData.success === '1' && Array.isArray(data.Bookings)) {
                    const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_admin_approval');
                    setTrainPendingRecords(pendingBookings);
                    setTrainPendingRecordsData(pendingBookings.slice(0, pageSize));
                } else {
                    setTrainPendingRecords([]); // Reset state when no data found
                    setTrainPendingRecordsData([]);
                    console.warn('No cleared bookings found or invalid response:', responseData.error);
                }

                if (responseData.success === '1' && Array.isArray(data.Bookings)) {
                    const clearedBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'cleared_for_billing');
                    setTrainClearedRecords(clearedBookings);
                    setTrainClearedRecordsData(clearedBookings.slice(0, pageSize));
                } else {
                    setTrainClearedRecords([]); // Reset state when no data found
                    setTrainClearedRecordsData([]);
                }

                if (responseData.success === '1' && Array.isArray(data.Bookings)) {
                    const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_correction');
                    settrainCorreactionRecords(pendingBookings);
                    setTrainCorreactionRecordsData(pendingBookings.slice(0, pageSize));
                } else {
                    settrainCorreactionRecords([]); // Reset state when no data found
                    setTrainCorreactionRecordsData([]);
                }

                setLoading(false); // Set loading state to false when data fetching is complete
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
            setLoading(false); // Ensure loading state is set to false in case of error
        }
    };
    useEffect(() => {
        if (months.length > 0) {
            const selectedMonth = months[defaultMonthIndex]; // ← index = 5
            callBusApiWithMonthYear(selectedMonth.index, currentDate.getFullYear());
        }
    }, [months]);

    const callBusApiWithMonthYear = async (month: number, year: number) => {
        try {
            setLoading(true); // Set loading state to true while fetching data

            const formattedMonth = String(month + 1).padStart(2, '0'); // month + 1 to get 1-based month
            const formattedYear = year.toString();

            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('month', formattedMonth);
                formData.append('year', formattedYear);

                const response = await fetch(`${API_BASE_URL}/bus/getAllAdminInvoiceBusBookings`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const responseData = await response.json();
                const data = responseData.response;

                if (responseData.success === '1' && Array.isArray(data.Bookings)) {
                    const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_admin_approval');
                    setbusPendingRecords(pendingBookings);
                    setbusPendingRecordsData(pendingBookings.slice(0, pageSize));
                } else {
                    setbusPendingRecords([]); // Reset state when no data found
                    setbusPendingRecordsData([]);
                }

                if (responseData.success === '1' && Array.isArray(data.Bookings)) {
                    const clearBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'cleared_for_billing');
                    setbusClearedRecords(clearBookings);
                    setbusClearedRecordsData(clearBookings.slice(0, pageSize));
                } else {
                    setbusClearedRecords([]); // Reset state when no data found
                    setbusClearedRecordsData([]);
                }

                if (responseData.success === '1' && Array.isArray(data.Bookings)) {
                    const Bookings = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_correction');
                    setbusCorreactionRecords(Bookings);
                    setbusCorreactionRecordsData(Bookings.slice(0, pageSize));
                } else {
                    setbusCorreactionRecords([]); // Reset state when no data found
                    setbusCorreactionRecordsData([]);
                }

                setLoading(false); // Set loading state to false when data fetching is complete
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
            setLoading(false); // Ensure loading state is set to false in case of error
        }
    };
    useEffect(() => {
        if (months.length > 0) {
            const selectedMonth = months[defaultMonthIndex]; // ← index = 5
            callHotelApiWithMonthYear(selectedMonth.index, currentDate.getFullYear());
        }
    }, [months]);

    const callHotelApiWithMonthYear = async (month: number, year: number) => {
        try {
            setLoading(true); // Set loading state to true while fetching data

            const formattedMonth = String(month + 1).padStart(2, '0'); // month + 1 to get 1-based month
            const formattedYear = year.toString();

            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('month', formattedMonth);
                formData.append('year', formattedYear);

                const response = await fetch(`${API_BASE_URL}/hotels/getAllAdminInvoiceHotelBookings`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const responseData = await response.json();
                const data = responseData.response;
                if (responseData.success === '1' && Array.isArray(data.Bookings)) {
                    const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_admin_approval');
                    sethotelPendingRecords(pendingBookings);
                    sethotelPendingRecordsData(pendingBookings.slice(0, pageSize));
                } else {
                    sethotelPendingRecords([]); // Reset state when no data found
                    sethotelPendingRecordsData([]);
                    console.warn('No cleared bookings found or invalid response:', responseData.error);
                }

                if (responseData.success === '1' && Array.isArray(data.Bookings)) {
                    const clearBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'cleared_for_billing');
                    sethotelClearedRecords(clearBookings);
                    sethotelClearedRecordsData(clearBookings.slice(0, pageSize));
                } else {
                    sethotelClearedRecords([]); // Reset state when no data found
                    sethotelClearedRecordsData([]);
                    console.warn('No cleared bookings found or invalid response:', responseData.error);
                }

                if (responseData.success === '1' && Array.isArray(data.Bookings)) {
                    const Bookings = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_correction');
                    sethotelCorreactionRecords(Bookings);
                    sethotelCorreactionRecordsData(Bookings.slice(0, pageSize));
                } else {
                    sethotelCorreactionRecords([]); // Reset state when no data found
                    sethotelCorreactionRecordsData([]);
                    // console.warn('No cleared bookings found or invalid response:', responseData.error);
                }

                setLoading(false); // Set loading state to false when data fetching is complete
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
            setLoading(false); // Ensure loading state is set to false in case of error
        }
    };
    const [InputValues, setInputValues] = useState<InputState>({
        fromdate: '',
        todate: '',
        bookingtype: '',
        people_id: '',
        Assessment_code: '',
        Data: '',
        Comment: '',
        reference_no4: '',
        admin_approver_reason: '',
        // pickup_location2: string;
        // pickup_datetime2: string;
        spoc_name4: '',
        prn_no3: '',
        city3: '',
        date4: '',
        reason_cancel: '',
        AssCode: '',
        fromdate1: '',
        todate1: '',
        Data1: '',
        people_id1: '',
        spoc_id: '',
        spoc_id1: '',
    });
    const [visibleButtons, setVisibleButtons] = useState<VisibleButtons>({});

    const handleAccept = async (rowData: RowData, type: string) => {
        const { reference_no: referenceNo, invoice_id: invoiceId } = rowData;
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('invoice_id', invoiceId);

                const confirmation = await Swal.fire({
                    title: 'Approve Booking',
                    // text: 'Are you sure you want to approve this taxi booking?',
                    html: `<span style="color: green;">Are you sure you want to approve this ${type} invoice?</span><br/><span style="color:blue;">Booking ID: ${referenceNo}</span>`,
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (!confirmation.isConfirmed) return;

                let endpoint = '';
                if (type === 'flight') {
                    endpoint = `${API_BASE_URL}/flights/adminClearFlightInvoice`;
                } else if (type === 'taxi') {
                    endpoint = `${API_BASE_URL}/taxi/adminClearInvoice`;
                } else if (type === 'train') {
                    endpoint = `${API_BASE_URL}/trains/adminClearTrainInvoice`;
                } else if (type === 'bus') {
                    endpoint = `${API_BASE_URL}/bus/adminClearBusInvoice`;
                } else if (type === 'hotel') {
                    endpoint = `${API_BASE_URL}/hotels/adminClearHotelInvoice`;
                } else {
                    Swal.fire('Error!', 'Invalid booking type.', 'error');
                    return;
                }

                const response = await fetch(endpoint, {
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
                        html: `<span style="color: green;">The booking has been successfully accepted</span><br/><span style="color:blue;">Booking ID: ${referenceNo}</span>`,
                        icon: 'success',
                        customClass: 'sweet-alerts',
                    });

                    // Mark as approved in UI
                    setVisibleButtons((prevState) => ({
                        ...prevState,
                        [referenceNo]: true,
                    }));

                    // Optionally, update comments or other UI elements
                } else {
                    Swal.fire('Error!', 'There was an error approving the booking.', 'error');
                }
            }
        } catch (error) {
            // console.error('Error fetching additional data:', error);
        }
    };
    const handleInputChange = (field: string, value: any) => {
        setInputValues((prevValues) => ({ ...prevValues, [field]: value }));
    };
    const [modal5, setModal5] = useState(false);
    const [selectedRowData, setSelectedRowData] = useState<SelectedData | null>(null);
    const handleReject = (rowData: RowData, type: string) => {
        setSelectedRowData({ rowData, type });
        setModal5(true); // Open the modal
    };

    const Reject = async () => {
        if (!selectedRowData) return;

        const { rowData, type } = selectedRowData;
        const { reference_no: referenceNo, invoice_id: invoiceId } = rowData;
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                const rejected_by = 'Admin';
                formData.append('access_token', access_token);
                formData.append('invoice_id', invoiceId);
                formData.append('rejected_by', rejected_by);
                formData.append('comment', InputValues.Comment);
                // console.log(formData.toString());
                const confirmation = await Swal.fire({
                    title: 'Reject Booking',
                    html: `<span style="color: red;">Are you sure you want to reject this ${type} invoice?</span><br/><strong>Booking ID: ${referenceNo}</strong>`,
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (!confirmation.isConfirmed) return;

                let endpoint = '';
                if (type === 'flight') {
                    endpoint = `${API_BASE_URL}/flights/adminCommentFlightInvoice`;
                } else if (type === 'taxi') {
                    endpoint = `${API_BASE_URL}/taxi/adminCommentInvoice`;
                } else if (type === 'train') {
                    endpoint = `${API_BASE_URL}/trains/adminCommentTrainInvoice`;
                } else if (type === 'bus') {
                    endpoint = `${API_BASE_URL}/bus/adminCommentBusInvoice`;
                } else if (type === 'hotel') {
                    endpoint = `${API_BASE_URL}/hotels/adminCommentHotelInvoice`;
                } else {
                    Swal.fire('Error!', 'Invalid booking type.', 'error');
                    return;
                }

                const response = await fetch(endpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const data = await response.json();

                if (response.ok && data.success === '1') {
                    Swal.fire({
                        title: 'Booking Rejected',
                        html: `<span style="color: red;">The booking has been successfully rejected</span><br/><strong>Booking ID: ${referenceNo}</strong>`,
                        iconHtml: '<i class="fa fa-check" style="font-size: 2rem; color: red;"></i>',
                        customClass: {
                            popup: 'sweet-alerts',
                            icon: 'no-circle',
                        },
                        didOpen: () => {
                            const iconElement = document.querySelector('.swal2-icon.no-circle') as HTMLElement;
                            if (iconElement) {
                                iconElement.style.borderColor = 'red';
                            }
                        },
                    }).then((result) => {
                        if (result.isConfirmed) {
                            window.location.reload();
                        }
                    });
                    setModal5(false);
                    const message = data.response.Message;
                } else {
                    const errorMessage = data.error;
                    alert(errorMessage);
                }
            }
        } catch (error) {
            // console.error('Error during rejection process:', error);
        }
    };
    const handleClear = async () => {
        setModal5(false);
        setInputValues({
            fromdate: '',
            todate: '',
            bookingtype: '',
            people_id: '',
            Assessment_code: '',
            Data: '',
            Comment: '',
            reference_no4: '',
            admin_approver_reason: '',
            // pickup_location2: string;
            // pickup_datetime2: string;
            spoc_name4: '',
            prn_no3: '',
            city3: '',
            date4: '',
            reason_cancel: '',
            AssCode: '',
            fromdate1: '',
            todate1: '',
            Data1: '',
            people_id1: '',
            spoc_id: '',
            spoc_id1: '',
        });
    };
    // Flight pending
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...filghtPendingRecords].sort((a, b) => new Date(b.booking_datetime).getTime() - new Date(a.booking_datetime).getTime());
        setfilghtPendingRecordsData(sortedData.slice(0, pageSize));
    }, [filghtPendingRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...filghtPendingRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setfilghtPendingRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, filghtPendingRecords, sortStatus]);

    useEffect(() => {
        const filteredData = filghtPendingRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setfilghtPendingRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, filghtPendingRecords, sortStatus]);

    // Flight clared for billing
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...flightClearedRecords].sort((a, b) => new Date(b.booking_datetime).getTime() - new Date(a.booking_datetime).getTime());
        setFightClearedRecordsData(sortedData.slice(0, pageSize));
    }, [flightClearedRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...flightClearedRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setFightClearedRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, flightClearedRecords, sortStatus]);

    useEffect(() => {
        const filteredData = flightClearedRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setFightClearedRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, flightClearedRecords, sortStatus]);

    //Flight correaction
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...flightCorreactionRecords].sort((a, b) => new Date(b.booking_datetime).getTime() - new Date(a.booking_datetime).getTime());
        setflightCorreactionRecordsData(sortedData.slice(0, pageSize));
    }, [flightCorreactionRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...flightCorreactionRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setflightCorreactionRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, flightCorreactionRecords, sortStatus]);

    useEffect(() => {
        const filteredData = flightCorreactionRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setflightCorreactionRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, flightCorreactionRecords, sortStatus]);

    //Taxi pending
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...taxiPendingRecords].sort((a, b) => new Date(b.booking_date).getTime() - new Date(a.booking_date).getTime());
        settaxiPendingRecordsData(sortedData.slice(0, pageSize));
    }, [taxiPendingRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...taxiPendingRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        settaxiPendingRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, taxiPendingRecords, sortStatus]);

    useEffect(() => {
        const filteredData = taxiPendingRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        settaxiPendingRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, taxiPendingRecords, sortStatus]);

    // Taxi clared for billing
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...taxiClearedRecords].sort((a, b) => new Date(b.booking_date).getTime() - new Date(a.booking_date).getTime());
        settaxiClearedRecordsData(sortedData.slice(0, pageSize));
    }, [taxiClearedRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...taxiClearedRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        settaxiClearedRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, taxiClearedRecords, sortStatus]);

    useEffect(() => {
        const filteredData = taxiClearedRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        settaxiClearedRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, taxiClearedRecords, sortStatus]);

    // Taxi correaction
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...taxiCorreactionRecords].sort((a, b) => new Date(b.booking_date).getTime() - new Date(a.booking_date).getTime());
        settaxiCorreactionRecordsData(sortedData.slice(0, pageSize));
    }, [taxiCorreactionRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...taxiCorreactionRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        settaxiCorreactionRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, taxiCorreactionRecords, sortStatus]);

    useEffect(() => {
        const filteredData = taxiCorreactionRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        settaxiCorreactionRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, taxiCorreactionRecords, sortStatus]);
    //Train pending
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...trainPendingRecords].sort((a, b) => new Date(b.booking_datetime).getTime() - new Date(a.booking_datetime).getTime());
        setTrainPendingRecordsData(sortedData.slice(0, pageSize));
    }, [trainPendingRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...trainPendingRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setTrainPendingRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, trainPendingRecords, sortStatus]);

    useEffect(() => {
        const filteredData = trainPendingRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setTrainPendingRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, trainPendingRecords, sortStatus]);

    //Train clared for billing
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...trainClearedRecords].sort((a, b) => new Date(b.booking_datetime).getTime() - new Date(a.booking_datetime).getTime());
        setTrainClearedRecordsData(sortedData.slice(0, pageSize));
    }, [trainClearedRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...trainClearedRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setTrainClearedRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, trainClearedRecords, sortStatus]);

    useEffect(() => {
        const filteredData = trainClearedRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setTrainClearedRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, trainClearedRecords, sortStatus]);

    //Train correaction
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...trainCorreactionRecords].sort((a, b) => new Date(b.booking_datetime).getTime() - new Date(a.booking_datetime).getTime());
        setTrainCorreactionRecordsData(sortedData.slice(0, pageSize));
    }, [trainCorreactionRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...trainCorreactionRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setTrainCorreactionRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, trainCorreactionRecords, sortStatus]);

    useEffect(() => {
        const filteredData = trainCorreactionRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setTrainCorreactionRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, trainCorreactionRecords, sortStatus]);

    //Bus Pending

    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...busPendingRecords].sort((a, b) => new Date(b.booking_datetime).getTime() - new Date(a.booking_datetime).getTime());
        setbusPendingRecordsData(sortedData.slice(0, pageSize));
    }, [busPendingRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...busPendingRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setbusPendingRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, busPendingRecords, sortStatus]);

    useEffect(() => {
        const filteredData = busPendingRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setbusPendingRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, busPendingRecords, sortStatus]);

    //clared for billing
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...busClearedRecords].sort((a, b) => new Date(b.booking_datetime).getTime() - new Date(a.booking_datetime).getTime());
        setbusClearedRecordsData(sortedData.slice(0, pageSize));
    }, [busClearedRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...busClearedRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setbusClearedRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, busClearedRecords, sortStatus]);

    useEffect(() => {
        const filteredData = busClearedRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setbusClearedRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, busClearedRecords, sortStatus]);

    //correaction
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...busCorreactionRecords].sort((a, b) => new Date(b.booking_datetime).getTime() - new Date(a.booking_datetime).getTime());
        setbusCorreactionRecordsData(sortedData.slice(0, pageSize));
    }, [busCorreactionRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...busCorreactionRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setbusCorreactionRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, busCorreactionRecords, sortStatus]);

    useEffect(() => {
        const filteredData = busCorreactionRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setbusCorreactionRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, busCorreactionRecords, sortStatus]);

    //Hotel Pending
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...hotelPendingRecords].sort((a, b) => new Date(b.booking_datetime).getTime() - new Date(a.booking_datetime).getTime());
        sethotelPendingRecordsData(sortedData.slice(0, pageSize));
    }, [hotelPendingRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...hotelPendingRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        sethotelPendingRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, hotelPendingRecords, sortStatus]);

    useEffect(() => {
        const filteredData = hotelPendingRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        sethotelPendingRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, hotelPendingRecords, sortStatus]);

    //clared for billing
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...hotelClearedRecords].sort((a, b) => new Date(b.booking_datetime).getTime() - new Date(a.booking_datetime).getTime());
        sethotelClearedRecordsData(sortedData.slice(0, pageSize));
    }, [hotelClearedRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...hotelClearedRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        sethotelClearedRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, hotelClearedRecords, sortStatus]);

    useEffect(() => {
        const filteredData = hotelClearedRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        sethotelClearedRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, hotelClearedRecords, sortStatus]);

    //correaction
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...hotelCorreactionRecords].sort((a, b) => new Date(b.booking_datetime).getTime() - new Date(a.booking_datetime).getTime());
        sethotelCorreactionRecordsData(sortedData.slice(0, pageSize));
    }, [hotelCorreactionRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...hotelCorreactionRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        sethotelCorreactionRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, hotelCorreactionRecords, sortStatus]);

    useEffect(() => {
        const filteredData = hotelCorreactionRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        sethotelCorreactionRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, hotelCorreactionRecords, sortStatus]);

    //Navigate to the Detail Page
    //Flight
    const handleFlightClick = (rowData: RowData) => {
        navigate(`/Admin/Flight/view/${rowData.id}`, { state: { rowData } });
    };
    const handleFlightDetailClick = (rowData: RowData, index: number, id: any) => {
        navigate(`/Admin/Flight/view/${rowData.id}`, { state: { rowData, index, id } });
    };
    //Taxi
    const handleTaxiClick = (rowData: RowData) => {
        navigate(`/Admin/Taxi/view/${rowData.id}`, { state: { rowData } });
    };
    const handleTaxiDetailClick = (rowData: RowData, index: number, id: any) => {
        navigate(`/Admin/Taxiview/${rowData.id}`, { state: { rowData, index, id } });
    };
    //Train
    const handleTrainClick = (rowData: RowData) => {
        navigate(`/Admin/Train/view/${rowData.id}`, { state: { rowData } });
    };
    const handleTrainDetailClick = (rowData: RowData, index: number, id: any) => {
        navigate(`/Admin/Train/view/${rowData.id}`, { state: { rowData, index, id } });
    };

    //Bus
    const handleBusClick = (rowData: RowData) => {
        navigate(`/Admin/Bus/view/${rowData.id}`, { state: { rowData } });
    };
    const handleBusDetailClick = (rowData: RowData, index: number, id: any) => {
        navigate(`/Admin/Bus/view/${rowData.id}`, { state: { rowData, index, id } });
    };
    //Hotel
    const handleHotelClick = (rowData: RowData) => {
        navigate(`/Admin/Hotel/view/${rowData.id}`, { state: { rowData } });
    };
    const handleHotelDetailClick = (rowData: RowData, index: number, id: any) => {
        navigate(`/Admin/Hotel/view/${rowData.id}`, { state: { rowData, index, id } });
    };

    const capitalizeFirstLetter = (text: string | null | undefined) => {
        if (!text) return 'NA'; // Handle null/undefined cases
        return text.charAt(0).toUpperCase() + text.slice(1);
    };

    const replaceBrTag = (text: any) => {
        if (!text) return ''; // Return empty string if text is null or undefined
        return String(text).replace(/,/g, '<br/>');
    };
    function formatDate2(date: string | Date): string {
        const options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short', year: 'numeric' };
        return new Date(date).toLocaleDateString('en-GB', options);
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
    const parseFeedback = (feedbackString: string): Feedback[] => {
        if (!feedbackString) return [];
        return feedbackString
            .split(',')
            .map((entry) => {
                const match = entry.match(/(.*) \((\d+)\)/);
                return match ? { name: match[1].trim(), rating: parseInt(match[2]) } : null;
            })
            .filter(Boolean) as Feedback[];
    };
    const RatingWithFeedback: React.FC<RatingWithFeedbackProps> = ({ value, feedbacks }) => {
        const [opened, setOpened] = useState(false);

        return (
            <Popover opened={opened} onClose={() => setOpened(false)} position="left" withArrow shadow="md">
                <Popover.Target>
                    <div className="cursor-pointer" onMouseEnter={() => setOpened(true)} onMouseLeave={() => setOpened(false)}>
                        <Rating fractions={2} value={value} readOnly size="xs" />
                    </div>
                </Popover.Target>
                <Popover.Dropdown>
                    {feedbacks.length > 0 ? (
                        feedbacks.map((feedback, index) => (
                            <Text key={index} size="xs">
                                <div className="inline-block">
                                    {capitalizeFirstLetter(feedback.name)} &nbsp;:&nbsp;
                                    <FaStar color="#FFD700" />
                                    &nbsp;{feedback.rating}
                                </div>
                            </Text>
                        ))
                    ) : (
                        <Text size="sm">No feedback available</Text>
                    )}
                </Popover.Dropdown>
            </Popover>
        );
    };

    return (
        <div>
            <div className="panel">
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
                                                <div className="text-sm font-bold">Comment</div>
                                                <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={handleClear}>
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
                                                    <button type="button" className="btn btn-danger danger test2" onClick={handleClear}>
                                                        Close
                                                    </button>
                                                    <button type="submit" className="btn btn-primary  details-button test2 ltr:ml-4 rtl:mr-4" onClick={() => Reject()}>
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
                <Tab.Group>
                    <Tab.List className="mt-2 flex flex-wrap gap-1 justify-center border-b border-white-light dark:border-[#191e3a]">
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
                                    Taxi Bookings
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
                                    Train Bookings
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
                                    Bus Bookings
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
                                    Hotel Bookings
                                    {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                </button>
                            )}
                        </Tab>
                    </Tab.List>
                    <Tab.List className="mt-2 flex flex-wrap gap-1 justify-center border-b border-white-light dark:border-[#191e3a]"></Tab.List>

                    <Tab.Panels>
                        <Tab.Panel>
                            {/* Month tabs */}
                            <Tab.Group
                                selectedIndex={flightMonthIndex}
                                onChange={(index) => {
                                    setFlightMonthIndex(index);
                                    const selectedMonth = months[index];
                                    callFlightApiWithMonthYear(selectedMonth.index, currentDate.getFullYear());
                                }}
                            >
                                <Tab.List className="mt-3 flex gap-1 border-b border-white-light dark:border-[#191e3a]">
                                    {months.map((month: any) => (
                                        <Tab as={Fragment} key={month.index}>
                                            {({ selected }) => (
                                                <button
                                                    className={`relative font-bold text-xs px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                    ${
                                        selected
                                            ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                            : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                    }`}
                                                >
                                                    {month.name}
                                                    {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                                </button>
                                            )}
                                        </Tab>
                                    ))}
                                </Tab.List>

                                <Tab.Panels>
                                    {months.map((month: any) => (
                                        <Tab.Panel key={month.index}>
                                            {/* Status tabs - same for all months */}
                                            <Tab.Group>
                                                <Tab.List className="mt-3 flex gap-1 border-b border-white-light dark:border-[#191e3a]">
                                                    <Tab as={Fragment}>
                                                        {({ selected }) => (
                                                            <button
                                                                className={`relative font-bold text-xs px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                ${
                                                    selected
                                                        ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                        : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                }`}
                                                            >
                                                                Pending For Admin Approval
                                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                                            </button>
                                                        )}
                                                    </Tab>
                                                    <Tab as={Fragment}>
                                                        {({ selected }) => (
                                                            <button
                                                                className={`relative font-bold text-xs px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                ${
                                                    selected
                                                        ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                        : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                }`}
                                                            >
                                                                Approved For Billing
                                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                                            </button>
                                                        )}
                                                    </Tab>
                                                    <Tab as={Fragment}>
                                                        {({ selected }) => (
                                                            <button
                                                                className={`relative font-bold text-xs px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                ${
                                                    selected
                                                        ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                        : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                }`}
                                                            >
                                                                Comments raised/Correction
                                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                                            </button>
                                                        )}
                                                    </Tab>
                                                </Tab.List>

                                                <Tab.Panels>
                                                    <Tab.Panel>
                                                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                                            <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                                                                {/* <form onSubmit={handleDownloadClick2}>
                                                                                                          <button
                                                                                                              type="submit"
                                                                                                              className="btn btn-success button_color test2 ltr:ml-4 rtl:mr-4 "
                                                                                                              disabled={buttonDisabled} // Disable button based on state
                                                                                                          >
                                                                                                              Download&nbsp;Invoice&nbsp;Report
                                                                                                          </button>
                                                                                                      </form> */}

                                                                <input
                                                                    type="text"
                                                                    className="form-input shadow search-width"
                                                                    placeholder="Search..."
                                                                    value={search}
                                                                    onChange={(e) => setSearch(e.target.value)}
                                                                />
                                                            </div>
                                                        </div>
                                                        {loading ? (
                                                            <div className="loader custom-loader item-center justify-center">
                                                                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                                            </div>
                                                        ) : (
                                                            <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                                                <DataTable
                                                                    highlightOnHover
                                                                    className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                                                                                 border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                                                    records={filghtPendingRecordsData}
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
                                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleFlightClick(rowData)}>
                                                                                                    {rowData.reference_no}
                                                                                                </a>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <span className="data ">
                                                                                            {' '}
                                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleFlightClick(rowData)}>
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
                                                                        // {
                                                                        //     accessor: 'ass_code',
                                                                        //     title: 'Assessment Code',
                                                                        //     sortable: true,
                                                                        //     render: (row) => {
                                                                        //         const isMobileView = window.innerWidth <= 768;
                                                                        //         if (isMobileView) {
                                                                        //             return (
                                                                        //                 <div className="table-row">
                                                                        //                     <span className="label">Assessment Code</span>
                                                                        //                     <span className="data">{row.ass_code}</span>
                                                                        //                 </div>
                                                                        //             );
                                                                        //         } else {
                                                                        //             return row.ass_code; // or return an empty string, or a different JSX element
                                                                        //         }
                                                                        //     },
                                                                        // },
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
                                                                            title: 'Pickup Location',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Pickup Location </span>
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
                                                                            title: 'Drop Location',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Drop Location </span>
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
                                                                            title: 'Booking Date | Time',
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
                                                                            title: 'Journey Date',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Journey Date</span>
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
                                                                            title: 'Invoice Amount	',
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
                                                                            title: 'SPOC Clearance Date|time',
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">SPOC Clearance Date|time </span>
                                                                                            <span className="data">{formatDate(row.spoc_accept_time)}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return formatDate(row.spoc_accept_time); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'admin_accept_time',
                                                                            title: 'Admin Clearance Date|time',
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Admin Clearance Date|time </span>
                                                                                            <span className="data">{formatDate(row.admin_accept_time)}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return formatDate(row.admin_accept_time); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'Approve_booking',
                                                                            title: 'Approve',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Approve</span>
                                                                                            <span className="data">
                                                                                                {' '}
                                                                                                <div>
                                                                                                    {!visibleButtons[rowData.reference_no] ? (
                                                                                                        <button
                                                                                                            className="btn btn-success datatable-icon success"
                                                                                                            onClick={() => handleAccept(rowData, 'flight')}
                                                                                                        >
                                                                                                            Approve
                                                                                                        </button>
                                                                                                    ) : (
                                                                                                        <span style={{ color: 'green' }}>Approved</span>
                                                                                                    )}
                                                                                                </div>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <div>
                                                                                            {!visibleButtons[rowData.reference_no] ? (
                                                                                                <button className="btn btn-success success" onClick={() => handleAccept(rowData, 'flight')}>
                                                                                                    Approve
                                                                                                </button>
                                                                                            ) : (
                                                                                                <span style={{ color: 'green' }}>Approved</span>
                                                                                            )}
                                                                                        </div>
                                                                                    ); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        // {
                                                                        //     accessor: 'comments',
                                                                        //     title: 'Comments',
                                                                        //     sortable: false,
                                                                        //      render: (rowData) => {
                                                                        //         const isMobileView = window.innerWidth <= 768;
                                                                        //         if (isMobileView) {
                                                                        //           return (
                                                                        //             <div className="table-row">
                                                                        //               <span className="label">Comments</span>
                                                                        //               <span className="data"> <div>
                                                                        //             {!visibleButtons[rowData.reference_no] ? (
                                                                        //                 <div>
                                                                        //                     <textarea
                                                                        //                         className="form-textarea-sm mb-2"
                                                                        //                         value={comments[rowData.reference_no] || ''}
                                                                        //                         onChange={(e) => handleCommentChange(e, rowData.reference_no)}
                                                                        //                         placeholder="Enter comment"
                                                                        //                     ></textarea>
                                                                        //                     <button className="btn btn-success mr-2 datatable-icon" onClick={() => handleComment(rowData)}>
                                                                        //                         Submit
                                                                        //                     </button>
                                                                        //                 </div>
                                                                        //             ) : (
                                                                        //                 <div>{rowData.comment_client}</div>
                                                                        //             )}
                                                                        //         </div></span>
                                                                        //             </div>
                                                                        //           );
                                                                        //         } else {
                                                                        //           return  <div>
                                                                        //           {!visibleButtons[rowData.reference_no] ? (
                                                                        //               <div>
                                                                        //                   <textarea
                                                                        //                       className="form-textarea-sm mb-2"
                                                                        //                       value={comments[rowData.reference_no] || ''}
                                                                        //                       onChange={(e) => handleCommentChange(e, rowData.reference_no)}
                                                                        //                       placeholder="Enter comment"
                                                                        //                   ></textarea>
                                                                        //                   <button className="btn btn-success mr-2" onClick={() => handleComment(rowData)}>
                                                                        //                       Submit
                                                                        //                   </button>
                                                                        //               </div>
                                                                        //           ) : (
                                                                        //               <div>{rowData.comment_client}</div>
                                                                        //           )}
                                                                        //       </div>; // or return an empty string, or a different JSX element
                                                                        //         }
                                                                        //       },

                                                                        // },
                                                                        {
                                                                            accessor: 'Reject',
                                                                            title: 'Reject',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Reject</span>
                                                                                            <span className="data">
                                                                                                <button
                                                                                                    className="btn btn-danger datatable-icon danger"
                                                                                                    onClick={() => handleReject(rowData, 'flight')} // Pass rowData to handleReject
                                                                                                >
                                                                                                    Reject
                                                                                                </button>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <div>
                                                                                            <button
                                                                                                className="btn btn-danger danger"
                                                                                                onClick={() => handleReject(rowData, 'flight')} // Pass rowData to handleReject
                                                                                            >
                                                                                                Reject
                                                                                            </button>
                                                                                        </div>
                                                                                    );
                                                                                }
                                                                            },
                                                                        },

                                                                        {
                                                                            accessor: 'actions',
                                                                            title: 'Details',
                                                                            sortable: false,
                                                                            render: (rowData, index) => {
                                                                                // Keep index as a second parameter
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const id = rowData.id; // Assuming id is part of rowData

                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="data">
                                                                                                <button
                                                                                                    className="btn btn-primary datatable-icon details-button"
                                                                                                    onClick={() => handleFlightDetailClick(rowData, index, id)} // Pass the index and id here
                                                                                                >
                                                                                                    Details
                                                                                                </button>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <button
                                                                                            className="btn btn-primary details-button"
                                                                                            onClick={() => handleFlightDetailClick(rowData, index, id)} // Pass the index and id here
                                                                                        >
                                                                                            Details
                                                                                        </button>
                                                                                    );
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'Rating',
                                                                            title: 'User Rating',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const Userrating = () => {
                                                                                    const { average_rating } = rowData;
                                                                                    if (average_rating == null) {
                                                                                        return <>No Rating</>;
                                                                                    } else {
                                                                                        return (
                                                                                            <RatingWithFeedback
                                                                                                value={Number(rowData.average_rating) || 0}
                                                                                                feedbacks={parseFeedback(rowData.userf_name_with_ratings)}
                                                                                            />
                                                                                        );
                                                                                    }
                                                                                };
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">User Rating </span>
                                                                                            <span className="data">{Userrating()}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return Userrating(); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                    ]}
                                                                    totalRecords={filghtPendingRecords.length}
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
                                                                {/* <form onSubmit={handleDownloadClick2}>
                                                                                                        <button
                                                                                                            type="submit"
                                                                                                            className="btn btn-success button_color test2 ltr:ml-4 rtl:mr-4 "
                                                                                                            disabled={buttonDisabled} // Disable button based on state
                                                                                                        >
                                                                                                            Download&nbsp;Invoice&nbsp;Report
                                                                                                        </button>
                                                                                                    </form> */}

                                                                <input
                                                                    type="text"
                                                                    className="form-input shadow search-width"
                                                                    placeholder="Search..."
                                                                    value={search}
                                                                    onChange={(e) => setSearch(e.target.value)}
                                                                />
                                                            </div>
                                                        </div>
                                                        {loading ? (
                                                            <div className="loader custom-loader item-center justify-center">
                                                                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                                            </div>
                                                        ) : (
                                                            <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                                                <DataTable
                                                                    highlightOnHover
                                                                    className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                                                                                   border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                                                    records={flightClearedRecordsData}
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
                                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleFlightClick(rowData)}>
                                                                                                    {rowData.reference_no}
                                                                                                </a>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <span className="data ">
                                                                                            {' '}
                                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleFlightClick(rowData)}>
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

                                                                        // { accessor: 'ass_code', title: 'Assessment Code', sortable: true },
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
                                                                            title: 'Pickup Location',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Pickup Location </span>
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
                                                                            title: 'Drop Location',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Drop Location </span>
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
                                                                            title: 'Booking Date | Time',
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
                                                                            title: 'Journey Date',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Journey Date</span>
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
                                                                            title: 'Invoice Amount	',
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
                                                                            title: 'SPOC Clearance Date|time	',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">SPOC Clearance Date|time </span>
                                                                                            <span className="data">{formatDate(row.spoc_accept_time)}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return formatDate(row.spoc_accept_time); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'admin_accept_time',
                                                                            title: 'Admin Clearance Date|time	',
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Admin Clearance Date|time </span>
                                                                                            <span className="data">{formatDate(row.admin_accept_time)}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return formatDate(row.admin_accept_time); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },

                                                                        {
                                                                            accessor: 'actions',
                                                                            title: 'Details',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Details</span>
                                                                                            <span className="data">
                                                                                                <button
                                                                                                    className="btn btn-primary datatable-icon details-button"
                                                                                                    onClick={() => handleFlightClick(rowData)}
                                                                                                >
                                                                                                    Details
                                                                                                </button>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <button className="btn btn-primary details-button" onClick={() => handleFlightClick(rowData)}>
                                                                                            Details
                                                                                        </button>
                                                                                    ); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'Rating',
                                                                            title: 'User Rating',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const Userrating = () => {
                                                                                    const { average_rating } = rowData;
                                                                                    if (average_rating == null) {
                                                                                        return <>No Rating</>;
                                                                                    } else {
                                                                                        return (
                                                                                            <RatingWithFeedback
                                                                                                value={Number(rowData.average_rating) || 0}
                                                                                                feedbacks={parseFeedback(rowData.userf_name_with_ratings)}
                                                                                            />
                                                                                        );
                                                                                    }
                                                                                };
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">User Rating </span>
                                                                                            <span className="data">{Userrating()}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return Userrating(); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                    ]}
                                                                    totalRecords={flightClearedRecords.length}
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
                                                                {/* <form onSubmit={handleDownloadClick2}>
                                                                                                          <button
                                                                                                              type="submit"
                                                                                                              className="btn btn-success button_color test2 ltr:ml-4 rtl:mr-4 "
                                                                                                              disabled={buttonDisabled} // Disable button based on state
                                                                                                          >
                                                                                                              Download&nbsp;Invoice&nbsp;Report
                                                                                                          </button>
                                                                                                      </form> */}

                                                                <input
                                                                    type="text"
                                                                    className="form-input shadow search-width"
                                                                    placeholder="Search..."
                                                                    value={search}
                                                                    onChange={(e) => setSearch(e.target.value)}
                                                                />
                                                            </div>
                                                        </div>
                                                        {loading ? (
                                                            <div className="loader custom-loader item-center justify-center">
                                                                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                                            </div>
                                                        ) : (
                                                            <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                                                <DataTable
                                                                    highlightOnHover
                                                                    className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                                                                                     border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                                                    records={flightCorreactionRecordsData}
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
                                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleFlightClick(rowData)}>
                                                                                                    {rowData.reference_no}
                                                                                                </a>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <span className="data ">
                                                                                            {' '}
                                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleFlightClick(rowData)}>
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

                                                                        // { accessor: 'ass_code', title: 'Assessment Code', sortable: true },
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
                                                                            title: 'Pickup Location',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Pickup Location </span>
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
                                                                            title: 'Drop Location',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Drop Location </span>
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
                                                                            title: 'Booking Date | Time',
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
                                                                            title: 'Journey Date',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Journey Date</span>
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
                                                                            title: 'Invoice Amount	',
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
                                                                            title: 'Correaction Requested By',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Correaction Requested By </span>
                                                                                            <span className="data">{row.rejected_by}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return row.rejected_by; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },

                                                                        {
                                                                            accessor: 'actions',
                                                                            title: 'Details',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Details</span>
                                                                                            <span className="data">
                                                                                                <button
                                                                                                    className="btn btn-primary datatable-icon details-button"
                                                                                                    onClick={() => handleFlightClick(rowData)}
                                                                                                >
                                                                                                    Details
                                                                                                </button>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <button className="btn btn-primary details-button" onClick={() => handleFlightClick(rowData)}>
                                                                                            Details
                                                                                        </button>
                                                                                    ); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'Rating',
                                                                            title: 'User Rating',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const Userrating = () => {
                                                                                    const { average_rating } = rowData;
                                                                                    if (average_rating == null) {
                                                                                        return <>No Rating</>;
                                                                                    } else {
                                                                                        return (
                                                                                            <RatingWithFeedback
                                                                                                value={Number(rowData.average_rating) || 0}
                                                                                                feedbacks={parseFeedback(rowData.userf_name_with_ratings)}
                                                                                            />
                                                                                        );
                                                                                    }
                                                                                };
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">User Rating </span>
                                                                                            <span className="data">{Userrating()}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return Userrating(); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                    ]}
                                                                    totalRecords={flightCorreactionRecords.length}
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
                                    ))}
                                </Tab.Panels>
                            </Tab.Group>
                        </Tab.Panel>
                        {/* TaxiBooking */}
                        <Tab.Panel>
                            {/* Month tabs */}
                            <Tab.Group
                                selectedIndex={taxiMonthIndex}
                                onChange={(index) => {
                                    setTaxiMonthIndex(index);
                                    const selectedMonth = months[index];
                                    callTaxiApiWithMonthYear(selectedMonth.index, currentDate.getFullYear());
                                }}
                            >
                                <Tab.List className="mt-3 flex gap-1 border-b border-white-light dark:border-[#191e3a]">
                                    {months.map((month: any) => (
                                        <Tab as={Fragment} key={month.index}>
                                            {({ selected }) => (
                                                <button
                                                    className={`relative font-bold text-xs px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                    ${
                                        selected
                                            ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                            : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                    }`}
                                                >
                                                    {month.name}
                                                    {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                                </button>
                                            )}
                                        </Tab>
                                    ))}
                                </Tab.List>

                                <Tab.Panels>
                                    {months.map((month: any) => (
                                        <Tab.Panel key={month.index}>
                                            {/* Status tabs - same for all months */}
                                            <Tab.Group>
                                                <Tab.List className="mt-3 flex gap-1 border-b border-white-light dark:border-[#191e3a]">
                                                    <Tab as={Fragment}>
                                                        {({ selected }) => (
                                                            <button
                                                                className={`relative font-bold text-xs px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                ${
                                                    selected
                                                        ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                        : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                }`}
                                                            >
                                                                Pending For Admin Approval
                                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                                            </button>
                                                        )}
                                                    </Tab>
                                                    <Tab as={Fragment}>
                                                        {({ selected }) => (
                                                            <button
                                                                className={`relative font-bold text-xs px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                ${
                                                    selected
                                                        ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                        : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                }`}
                                                            >
                                                                Approved For Billing
                                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                                            </button>
                                                        )}
                                                    </Tab>
                                                    <Tab as={Fragment}>
                                                        {({ selected }) => (
                                                            <button
                                                                className={`relative font-bold text-xs px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                ${
                                                    selected
                                                        ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                        : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                }`}
                                                            >
                                                                Comments raised/Correction
                                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                                            </button>
                                                        )}
                                                    </Tab>
                                                </Tab.List>

                                                <Tab.Panels>
                                                    <Tab.Panel>
                                                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                                            <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                                                                {/* <form onSubmit={handleDownloadClick2}>
                                                                                                        <button
                                                                                                            type="submit"
                                                                                                            className="btn btn-success button_color test2 ltr:ml-4 rtl:mr-4 "
                                                                                                            disabled={buttonDisabled} // Disable button based on state
                                                                                                        >
                                                                                                            Download&nbsp;Invoice&nbsp;Report
                                                                                                        </button>
                                                                                                    </form> */}

                                                                <input
                                                                    type="text"
                                                                    className="form-input shadow search-width"
                                                                    placeholder="Search..."
                                                                    value={search}
                                                                    onChange={(e) => setSearch(e.target.value)}
                                                                />
                                                            </div>
                                                        </div>
                                                        {loading ? (
                                                            <div className="loader custom-loader item-center justify-center">
                                                                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                                            </div>
                                                        ) : (
                                                            <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                                                <DataTable
                                                                    highlightOnHover
                                                                    className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                                                                               border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                                                    records={taxiPendingRecordsData}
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
                                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleTaxiClick(rowData)}>
                                                                                                    {rowData.reference_no}
                                                                                                </a>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <span className="data ">
                                                                                            {' '}
                                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleTaxiClick(rowData)}>
                                                                                                {rowData.reference_no}
                                                                                            </a>
                                                                                        </span>
                                                                                    ); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        // {
                                                                        //   accessor: 'ass_code', title: 'Assessment Code', sortable: true, render: (row) => {
                                                                        //     const isMobileView = window.innerWidth <= 768;
                                                                        //     if (isMobileView) {
                                                                        //       return (
                                                                        //         <div className="table-row">
                                                                        //           <span className="label">Assessment Code </span>
                                                                        //           <span className="data">{row.ass_code}</span>
                                                                        //         </div>
                                                                        //       );
                                                                        //     } else {
                                                                        //       return row.ass_code; // or return an empty string, or a different JSX element
                                                                        //     }
                                                                        //   },
                                                                        // },
                                                                        {
                                                                            accessor: 'tour_type',
                                                                            title: 'Usage Type',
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
                                                                                };
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Usage Type </span>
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
                                                                            accessor: 'booking_date',
                                                                            title: 'Booking Date | Time',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Booking Date | Time</span>
                                                                                            <span className="data">{formatDate(row.booking_date)}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return formatDate(row.booking_date); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'pickup_datetime',
                                                                            title: 'Pickup Date | Time',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Pickup Date | Time </span>
                                                                                            <span className="data">{formatDate(row.pickup_datetime)}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return formatDate(row.pickup_datetime); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'invoice_created',
                                                                            title: 'Invoice Date | Time',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Invoice Date | Time </span>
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
                                                                            title: 'SPOC Clearance Date|time',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">SPOC Clearance Date|time </span>
                                                                                            <span className="data">{formatDate(row.spoc_accept_time)}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return formatDate(row.spoc_accept_time); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'Approve_booking',
                                                                            title: 'Approve',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const approve = () => (
                                                                                    <div>
                                                                                        {!visibleButtons[rowData.reference_no] ? (
                                                                                            <button className="btn btn-success datatable-icon success" onClick={() => handleAccept(rowData, 'taxi')}>
                                                                                                Approve
                                                                                            </button>
                                                                                        ) : (
                                                                                            <span style={{ color: 'green' }}>Approved</span>
                                                                                        )}
                                                                                    </div>
                                                                                );
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Approve </span>
                                                                                            <span className="data ">{approve()}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return approve(); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        // {
                                                                        //     accessor: 'comments',
                                                                        //     title: 'Comments',
                                                                        //     sortable: false,
                                                                        //     render: (rowData) => {
                                                                        //         const isMobileView = window.innerWidth <= 768;
                                                                        //         const comment =()=> (
                                                                        //             <div>
                                                                        //                 {!visibleButtons[rowData.reference_no] ? (
                                                                        //                     <div>
                                                                        //                         <textarea
                                                                        //                             className="form-textarea-sm mb-2"
                                                                        //                             value={comments[rowData.reference_no] || ''}
                                                                        //                             onChange={(e) => handleCommentChange(e, rowData.reference_no)}
                                                                        //                             placeholder="Enter comment"
                                                                        //                         ></textarea>
                                                                        //                         <button className="btn btn-danger mr-2 datatable-icon" onClick={() => handleComment(rowData)}>
                                                                        //                             Submit
                                                                        //                         </button>
                                                                        //                     </div>
                                                                        //                 ) : (
                                                                        //                     <div>{rowData.comment_client}</div>
                                                                        //                 )}
                                                                        //             </div>
                                                                        //         )
                                                                        //         if (isMobileView) {
                                                                        //           return (
                                                                        //             <div className="table-row">
                                                                        //               <span className="label">Comments</span>
                                                                        //               <span className="data">{comment()}</span>
                                                                        //             </div>
                                                                        //           );
                                                                        //         } else {
                                                                        //           return comment(); // or return an empty string, or a different JSX element
                                                                        //         }
                                                                        //       },
                                                                        // },
                                                                        {
                                                                            accessor: 'Reject',
                                                                            title: 'Reject',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Reject</span>
                                                                                            <span className="data">
                                                                                                <button
                                                                                                    className="btn btn-danger datatable-icon danger"
                                                                                                    onClick={() => handleReject(rowData, 'taxi')} // Pass rowData to handleReject
                                                                                                >
                                                                                                    Reject
                                                                                                </button>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <div>
                                                                                            <button
                                                                                                className="btn btn-danger danger"
                                                                                                onClick={() => handleReject(rowData, 'taxi')} // Pass rowData to handleReject
                                                                                            >
                                                                                                Reject
                                                                                            </button>
                                                                                        </div>
                                                                                    );
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'actions',
                                                                            title: 'Details',
                                                                            sortable: false,
                                                                            render: (rowData, index) => {
                                                                                // Keep index as a second parameter
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const id = rowData.id; // Assuming id is part of rowData

                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="data">
                                                                                                <button
                                                                                                    className="btn btn-primary datatable-icon details-button "
                                                                                                    style={{ backgroundColor: '#785eff' }}
                                                                                                    onClick={() => handleTaxiDetailClick(rowData, index, id)} // Pass the index and id here
                                                                                                >
                                                                                                    Details
                                                                                                </button>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <button
                                                                                            className="btn btn-primary  details-button"
                                                                                            style={{ backgroundColor: '#785eff' }}
                                                                                            onClick={() => handleTaxiDetailClick(rowData, index, id)} // Pass the index and id here
                                                                                        >
                                                                                            Details
                                                                                        </button>
                                                                                    );
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'Rating',
                                                                            title: 'User Rating',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const Userrating = () => {
                                                                                    const { average_rating } = rowData;
                                                                                    if (average_rating == null) {
                                                                                        return <>No Rating</>;
                                                                                    } else {
                                                                                        return (
                                                                                            <RatingWithFeedback
                                                                                                value={Number(rowData.average_rating) || 0}
                                                                                                feedbacks={parseFeedback(rowData.userf_name_with_ratings)}
                                                                                            />
                                                                                        );
                                                                                    }
                                                                                };
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">User Rating </span>
                                                                                            <span className="data">{Userrating()}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return Userrating(); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                    ]}
                                                                    totalRecords={taxiPendingRecords.length}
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
                                                                {/* <form onSubmit={handleDownloadClick2}>
                                                                                                        <button
                                                                                                            type="submit"
                                                                                                            className="btn btn-success button_color test2 ltr:ml-4 rtl:mr-4 "
                                                                                                            disabled={buttonDisabled} // Disable button based on state
                                                                                                        >
                                                                                                            Download&nbsp;Invoice&nbsp;Report
                                                                                                        </button>
                                                                                                    </form> */}

                                                                <input
                                                                    type="text"
                                                                    className="form-input shadow search-width"
                                                                    placeholder="Search..."
                                                                    value={search}
                                                                    onChange={(e) => setSearch(e.target.value)}
                                                                />
                                                            </div>
                                                        </div>
                                                        {loading ? (
                                                            <div className="loader custom-loader item-center justify-center">
                                                                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                                            </div>
                                                        ) : (
                                                            <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                                                <DataTable
                                                                    highlightOnHover
                                                                    className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                                                                               border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                                                    records={taxiClearedRecordsData}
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
                                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleTaxiClick(rowData)}>
                                                                                                    {rowData.reference_no}
                                                                                                </a>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <span className="data ">
                                                                                            {' '}
                                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleTaxiClick(rowData)}>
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
                                                                                };
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Usage Type </span>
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
                                                                            accessor: 'user_name',
                                                                            title: 'Spoc Name	',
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
                                                                        // { accessor: 'drop_location', title: 'Drop Location', sortable: true },
                                                                        {
                                                                            accessor: 'booking_date',
                                                                            title: 'Booking Date | Time',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Booking Date | Time </span>
                                                                                            <span className="data">{formatDate(row.booking_date)}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return formatDate(row.booking_date); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'pickup_datetime',
                                                                            title: 'Pickup Date | Time',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Pickup Date | Time</span>
                                                                                            <span className="data">{row.pickup_datetime}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return formatDate(row.pickup_datetime); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'invoice_created',
                                                                            title: 'Invoice Date |Time',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Invoice Date | Time </span>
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
                                                                            title: 'Invoice Amount	',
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
                                                                            title: 'SPOC Clearance Date | Time	',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const displayValue = row.spoc_accept_time ? formatDate(row.spoc_accept_time) : 'NA';
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">SPOC Clearance Date | Time </span>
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
                                                                            title: 'Admin Clearance Date | Time	',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const displayValue = row.admin_accept_time ? formatDate(row.admin_accept_time) : 'NA';
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Admin Clearance Date | Time </span>
                                                                                            <span className="data">{displayValue}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return displayValue; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },

                                                                        {
                                                                            accessor: 'actions',
                                                                            title: 'Details',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Employee Email </span>
                                                                                            <span className="data">
                                                                                                <button
                                                                                                    className="btn btn-primary datatable-icon details-button "
                                                                                                    style={{ backgroundColor: '#785eff' }}
                                                                                                    onClick={() => handleTaxiClick(rowData)}
                                                                                                >
                                                                                                    Details
                                                                                                </button>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <button
                                                                                            className="btn btn-primary  details-button"
                                                                                            style={{ backgroundColor: '#785eff' }}
                                                                                            onClick={() => handleTaxiClick(rowData)}
                                                                                        >
                                                                                            Details
                                                                                        </button>
                                                                                    ); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'Rating',
                                                                            title: 'User Rating',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const Userrating = () => {
                                                                                    const { average_rating } = rowData;
                                                                                    if (average_rating == null) {
                                                                                        return <>No Rating</>;
                                                                                    } else {
                                                                                        return (
                                                                                            <RatingWithFeedback
                                                                                                value={Number(rowData.average_rating) || 0}
                                                                                                feedbacks={parseFeedback(rowData.userf_name_with_ratings)}
                                                                                            />
                                                                                        );
                                                                                    }
                                                                                };
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">User Rating </span>
                                                                                            <span className="data">{Userrating()}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return Userrating(); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                    ]}
                                                                    totalRecords={taxiClearedRecords.length}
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
                                                                {/* <form onSubmit={handleDownloadClick2}>
                                                                                                        <button
                                                                                                            type="submit"
                                                                                                            className="btn btn-success button_color test2 ltr:ml-4 rtl:mr-4 "
                                                                                                            disabled={buttonDisabled} // Disable button based on state
                                                                                                        >
                                                                                                            Download&nbsp;Invoice&nbsp;Report
                                                                                                        </button>
                                                                                                    </form> */}

                                                                <input
                                                                    type="text"
                                                                    className="form-input shadow search-width"
                                                                    placeholder="Search..."
                                                                    value={search}
                                                                    onChange={(e) => setSearch(e.target.value)}
                                                                />
                                                            </div>
                                                        </div>
                                                        {loading ? (
                                                            <div className="loader custom-loader item-center justify-center">
                                                                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                                            </div>
                                                        ) : (
                                                            <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                                                <DataTable
                                                                    highlightOnHover
                                                                    className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                                                                               border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                                                    records={taxiCorreactionRecordsData}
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
                                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleTaxiClick(rowData)}>
                                                                                                    {rowData.reference_no}
                                                                                                </a>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <span className="data ">
                                                                                            {' '}
                                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleTaxiClick(rowData)}>
                                                                                                {rowData.reference_no}
                                                                                            </a>
                                                                                        </span>
                                                                                    ); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        // {
                                                                        //   accessor: 'ass_code', title: 'Assessment Code', sortable: true, render: (row) => {
                                                                        //     const isMobileView = window.innerWidth <= 768;
                                                                        //     if (isMobileView) {
                                                                        //       return (
                                                                        //         <div className="table-row">
                                                                        //           <span className="label">Assessment Code  </span>
                                                                        //           <span className="data">{row.ass_code}</span>
                                                                        //         </div>
                                                                        //       );
                                                                        //     } else {
                                                                        //       return row.ass_code; // or return an empty string, or a different JSX element
                                                                        //     }
                                                                        //   },
                                                                        // },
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
                                                                                };
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Usage Type </span>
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
                                                                            accessor: 'booking_date',
                                                                            title: 'Booking Date | Time',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Booking Date | Time </span>
                                                                                            <span className="data">{formatDate(row.booking_date)}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return formatDate(row.booking_date); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'pickup_datetime',
                                                                            title: 'Pickup Date | Time',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Pickup Date | Time </span>
                                                                                            <span className="data">{formatDate(row.pickup_datetime)}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return formatDate(row.pickup_datetime); // or return an empty string, or a different JSX element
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
                                                                            title: 'Invoice Amount	',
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
                                                                            title: 'Correaction Requested By',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Correaction Requested By </span>
                                                                                            <span className="data">{row.rejected_by}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return row.rejected_by; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },

                                                                        {
                                                                            accessor: 'actions',
                                                                            title: 'Details',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Employee Email </span>
                                                                                            <span className="data">
                                                                                                <button
                                                                                                    className="btn btn-primary datatable-icon details-button "
                                                                                                    style={{ backgroundColor: '#785eff' }}
                                                                                                    onClick={() => handleTaxiClick(rowData)}
                                                                                                >
                                                                                                    Details
                                                                                                </button>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <button
                                                                                            className="btn btn-primary  details-button"
                                                                                            style={{ backgroundColor: '#785eff' }}
                                                                                            onClick={() => handleTaxiClick(rowData)}
                                                                                        >
                                                                                            Details
                                                                                        </button>
                                                                                    ); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'Rating',
                                                                            title: 'User Rating',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const Userrating = () => {
                                                                                    const { average_rating } = rowData;
                                                                                    if (average_rating == null) {
                                                                                        return <>No Rating</>;
                                                                                    } else {
                                                                                        return (
                                                                                            <RatingWithFeedback
                                                                                                value={Number(rowData.average_rating) || 0}
                                                                                                feedbacks={parseFeedback(rowData.userf_name_with_ratings)}
                                                                                            />
                                                                                        );
                                                                                    }
                                                                                };
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">User Rating </span>
                                                                                            <span className="data">{Userrating()}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return Userrating(); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                    ]}
                                                                    totalRecords={taxiCorreactionRecords.length}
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
                                    ))}
                                </Tab.Panels>
                            </Tab.Group>
                        </Tab.Panel>
                        {/* Train Booking */}
                        <Tab.Panel>
                            {/* Month tabs */}
                            <Tab.Group
                                selectedIndex={trainMonthIndex}
                                onChange={(index) => {
                                    setTrainMonthIndex(index);
                                    const selectedMonth = months[index];
                                    callTrainApiWithMonthYear(selectedMonth.index, currentDate.getFullYear());
                                }}
                            >
                                <Tab.List className="mt-3 flex gap-1 border-b border-white-light dark:border-[#191e3a]">
                                    {months.map((month: any) => (
                                        <Tab as={Fragment} key={month.index}>
                                            {({ selected }) => (
                                                <button
                                                    className={`relative font-bold text-xs px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                    ${
                                        selected
                                            ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                            : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                    }`}
                                                >
                                                    {month.name}
                                                    {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                                </button>
                                            )}
                                        </Tab>
                                    ))}
                                </Tab.List>

                                <Tab.Panels>
                                    {months.map((month: any) => (
                                        <Tab.Panel key={month.index}>
                                            {/* Status tabs - same for all months */}
                                            <Tab.Group>
                                                <Tab.List className="mt-3 flex gap-1 border-b border-white-light dark:border-[#191e3a]">
                                                    <Tab as={Fragment}>
                                                        {({ selected }) => (
                                                            <button
                                                                className={`relative font-bold text-xs px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                ${
                                                    selected
                                                        ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                        : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                }`}
                                                            >
                                                                Pending For Admin Approval
                                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                                            </button>
                                                        )}
                                                    </Tab>
                                                    <Tab as={Fragment}>
                                                        {({ selected }) => (
                                                            <button
                                                                className={`relative font-bold text-xs px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                ${
                                                    selected
                                                        ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                        : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                }`}
                                                            >
                                                                Approved For Billing
                                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                                            </button>
                                                        )}
                                                    </Tab>
                                                    <Tab as={Fragment}>
                                                        {({ selected }) => (
                                                            <button
                                                                className={`relative font-bold text-xs px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                ${
                                                    selected
                                                        ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                        : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                }`}
                                                            >
                                                                Comments raised/Correction
                                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                                            </button>
                                                        )}
                                                    </Tab>
                                                </Tab.List>

                                                <Tab.Panels>
                                                    <Tab.Panel>
                                                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                                            <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                                                                {/* <form onSubmit={handleDownloadClick2}>
                                                                                                      <button
                                                                                                          type="submit"
                                                                                                          className="btn btn-success button_color test2 ltr:ml-4 rtl:mr-4 "
                                                                                                          disabled={buttonDisabled} // Disable button based on state
                                                                                                      >
                                                                                                             Download&nbsp;Invoice&nbsp;Report
                                                                                                      </button>
                                                                                                  </form> */}

                                                                <input
                                                                    type="text"
                                                                    className="form-input shadow search-width"
                                                                    placeholder="Search..."
                                                                    value={search}
                                                                    onChange={(e) => setSearch(e.target.value)}
                                                                />
                                                            </div>
                                                        </div>
                                                        {loading ? (
                                                            <div className="loader custom-loader item-center justify-center">
                                                                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                                            </div>
                                                        ) : (
                                                            <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                                                <DataTable
                                                                    highlightOnHover
                                                                    className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                                                       border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                                                    records={trainPendingRecordsData}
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
                                                                                            <span className="label">Booking ID</span>
                                                                                            <span className="data ">
                                                                                                {' '}
                                                                                                <a className=" cursor-pointer hover:underline color-text" onClick={() => handleTrainClick(rowData)}>
                                                                                                    {rowData.reference_no}
                                                                                                </a>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <span className="data ">
                                                                                            {' '}
                                                                                            <a className=" cursor-pointer hover:underline color-text" onClick={() => handleTrainClick(rowData)}>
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
                                                                        // { accessor: 'assessment_code', title: 'Assessment Code', sortable: true , render: (row) => {
                                                                        //     const isMobileView = window.innerWidth <= 768;
                                                                        //     if (isMobileView) {
                                                                        //       return (
                                                                        //         <div className="table-row">
                                                                        //           <span className="label">Assessment Code </span>
                                                                        //           <span className="data">{row.assessment_code}</span>
                                                                        //         </div>
                                                                        //       );
                                                                        //     } else {
                                                                        //       return row.assessment_code; // or return an empty string, or a different JSX element
                                                                        //     }
                                                                        //   },},
                                                                        {
                                                                            accessor: 'user_name',
                                                                            title: 'Spoc Name	',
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
                                                                            title: 'Pickup Location',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Pickup Location </span>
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
                                                                            title: 'Drop Location',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Drop Location </span>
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
                                                                            title: 'Booking Date | Time',
                                                                            sortable: true,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Booking Date | Time</span>
                                                                                            <span className="data">{formatDate(rowData.booking_datetime)}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return <span>{formatDate(rowData.booking_datetime)}</span>; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'date_of_journey',
                                                                            title: 'Pickup Date | Time',
                                                                            sortable: true,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Pickup Date | Time</span>
                                                                                            <span className="data">{formatDate(rowData.date_of_journey)}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return <span>{formatDate(rowData.date_of_journey)}</span>; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'invoice_created',
                                                                            title: 'Invoice Date | Time',
                                                                            sortable: true,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Invoice Date | Time </span>
                                                                                            <span className="data">{formatDate(rowData.invoice_created)}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return formatDate(rowData.invoice_created); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'sub_total',
                                                                            title: 'Invoice Amount	',
                                                                            sortable: true,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label align-right">Invoice Amount </span>
                                                                                            <span className="data align-right">{rowData.sub_total}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return <p className="align-right">{rowData.sub_total}</p>; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'spoc_accept_time',
                                                                            title: 'SPOC Clearance Date|time	',
                                                                            sortable: true,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const displayValue = rowData.spoc_accept_time ? formatDate(rowData.spoc_accept_time) : 'NA';
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">SPOC Clearness Date | Time</span>
                                                                                            <span className="data">{displayValue}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return displayValue; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'Approve_booking',
                                                                            title: 'Approve',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Approve</span>
                                                                                            <span className="data">
                                                                                                {' '}
                                                                                                <div>
                                                                                                    {!visibleButtons[rowData.reference_no] ? (
                                                                                                        <button
                                                                                                            className="btn btn-success datatable-icon success"
                                                                                                            onClick={() => handleAccept(rowData, 'train')}
                                                                                                        >
                                                                                                            Approve
                                                                                                        </button>
                                                                                                    ) : (
                                                                                                        <span style={{ color: 'green' }}>Approved</span>
                                                                                                    )}
                                                                                                </div>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <div>
                                                                                            {!visibleButtons[rowData.reference_no] ? (
                                                                                                <button className="btn btn-success success" onClick={() => handleAccept(rowData, 'train')}>
                                                                                                    Approve
                                                                                                </button>
                                                                                            ) : (
                                                                                                <span style={{ color: 'green' }}>Approved</span>
                                                                                            )}
                                                                                        </div>
                                                                                    ); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        // {
                                                                        //     accessor: 'comments',
                                                                        //     title: 'Comments',
                                                                        //     sortable: false,
                                                                        //      render: (rowData) => {
                                                                        //         const isMobileView = window.innerWidth <= 768;
                                                                        //         if (isMobileView) {
                                                                        //           return (
                                                                        //             <div className="table-row">
                                                                        //               <span className="label">Comments</span>
                                                                        //               <span className="data"> <div>
                                                                        //             {!visibleButtons[rowData.reference_no] ? (
                                                                        //                 <div>
                                                                        //                     <textarea
                                                                        //                         className="form-textarea-sm mb-2"
                                                                        //                         value={comments[rowData.reference_no] || ''}
                                                                        //                         onChange={(e) => handleCommentChange(e, rowData.reference_no)}
                                                                        //                         placeholder="Enter comment"
                                                                        //                     ></textarea>
                                                                        //                     <button className="btn btn-success mr-2 datatable-icon" onClick={() => handleComment(rowData)}>
                                                                        //                         Submit
                                                                        //                     </button>
                                                                        //                 </div>
                                                                        //             ) : (
                                                                        //                 <div>{rowData.comment_client}</div>
                                                                        //             )}
                                                                        //         </div></span>
                                                                        //             </div>
                                                                        //           );
                                                                        //         } else {
                                                                        //           return  <div>
                                                                        //           {!visibleButtons[rowData.reference_no] ? (
                                                                        //               <div>
                                                                        //                   <textarea
                                                                        //                       className="form-textarea-sm mb-2"
                                                                        //                       value={comments[rowData.reference_no] || ''}
                                                                        //                       onChange={(e) => handleCommentChange(e, rowData.reference_no)}
                                                                        //                       placeholder="Enter comment"
                                                                        //                   ></textarea>
                                                                        //                   <button className="btn btn-success mr-2" onClick={() => handleComment(rowData)}>
                                                                        //                       Submit
                                                                        //                   </button>
                                                                        //               </div>
                                                                        //           ) : (
                                                                        //               <div>{rowData.comment_client}</div>
                                                                        //           )}
                                                                        //       </div>; // or return an empty string, or a different JSX element
                                                                        //         }
                                                                        //       },

                                                                        // },
                                                                        {
                                                                            accessor: 'Reject',
                                                                            title: 'Reject',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Reject</span>
                                                                                            <span className="data">
                                                                                                <button
                                                                                                    className="btn btn-danger datatable-icon danger"
                                                                                                    onClick={() => handleReject(rowData, 'train')} // Pass rowData to handleReject
                                                                                                >
                                                                                                    Reject
                                                                                                </button>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <div>
                                                                                            <button
                                                                                                className="btn btn-danger danger"
                                                                                                onClick={() => handleReject(rowData, 'train')} // Pass rowData to handleReject
                                                                                            >
                                                                                                Reject
                                                                                            </button>
                                                                                        </div>
                                                                                    );
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'actions',
                                                                            title: 'Details',
                                                                            sortable: false,
                                                                            render: (rowData, index) => {
                                                                                // Keep index as a second parameter
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const id = rowData.id; // Assuming id is part of rowData

                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Details</span>
                                                                                            <span className="data">
                                                                                                <button
                                                                                                    className="btn btn-primary datatable-icon details-button "
                                                                                                    style={{ backgroundColor: '#785eff' }}
                                                                                                    onClick={() => handleTrainDetailClick(rowData, index, id)} // Pass the index and id here
                                                                                                >
                                                                                                    Details
                                                                                                </button>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <button
                                                                                            className="btn btn-primary details-button"
                                                                                            style={{ backgroundColor: '#785eff' }}
                                                                                            onClick={() => handleTrainDetailClick(rowData, index, id)} // Pass the index and id here
                                                                                        >
                                                                                            Details
                                                                                        </button>
                                                                                    );
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'Rating',
                                                                            title: 'User Rating',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const Userrating = () => {
                                                                                    const { average_rating } = rowData;
                                                                                    if (average_rating == null) {
                                                                                        return <>No Rating</>;
                                                                                    } else {
                                                                                        return (
                                                                                            <RatingWithFeedback
                                                                                                value={Number(rowData.average_rating) || 0}
                                                                                                feedbacks={parseFeedback(rowData.userf_name_with_ratings)}
                                                                                            />
                                                                                        );
                                                                                    }
                                                                                };
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">User Rating </span>
                                                                                            <span className="data">{Userrating()}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return Userrating(); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                    ]}
                                                                    totalRecords={trainPendingRecords.length}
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
                                                                {/* <form onSubmit={handleDownloadClick2}>
                                                                                                      <button
                                                                                                          type="submit"
                                                                                                          className="btn btn-success button_color test2 ltr:ml-4 rtl:mr-4 "
                                                                                                          disabled={buttonDisabled} // Disable button based on state
                                                                                                      >
                                                                                                           Download&nbsp;Invoice&nbsp;Report
                                                                                                      </button>
                                                                                                  </form> */}

                                                                <input
                                                                    type="text"
                                                                    className="form-input shadow search-width"
                                                                    placeholder="Search..."
                                                                    value={search}
                                                                    onChange={(e) => setSearch(e.target.value)}
                                                                />
                                                            </div>
                                                        </div>
                                                        {loading ? (
                                                            <div className="loader custom-loader item-center justify-center">
                                                                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                                            </div>
                                                        ) : (
                                                            <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                                                <DataTable
                                                                    highlightOnHover
                                                                    className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                                                       border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                                                    records={trainClearedRecordsData}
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
                                                                                            <span className="label">Booking ID</span>
                                                                                            <span className="data ">
                                                                                                {' '}
                                                                                                <a className=" cursor-pointer hover:underline color-text" onClick={() => handleTrainClick(rowData)}>
                                                                                                    {rowData.reference_no}
                                                                                                </a>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <span className="data ">
                                                                                            {' '}
                                                                                            <a className=" cursor-pointer hover:underline color-text" onClick={() => handleTrainClick(rowData)}>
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
                                                                        // { accessor: 'tour_type', title: 'Usage Type	', sortable: true },
                                                                        {
                                                                            accessor: 'user_name',
                                                                            title: 'Spoc Name	',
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
                                                                            title: 'Pickup Location',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Pickup Location </span>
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
                                                                            title: 'Drop Location',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Drop Location </span>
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
                                                                            title: 'Booking Date | Time',
                                                                            sortable: true,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Booking Date | Time</span>
                                                                                            <span className="data">{formatDate(rowData.booking_datetime)}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return <span>{formatDate(rowData.booking_datetime)}</span>; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'date_of_journey',
                                                                            title: 'Pickup Date | Time',
                                                                            sortable: true,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Pickup Date | Time</span>
                                                                                            <span className="data">{formatDate(rowData.date_of_journey)}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return <span>{formatDate(rowData.date_of_journey)}</span>; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'invoice_created',
                                                                            title: 'Invoice Date |Time',
                                                                            sortable: true,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Invoice Date | Time</span>
                                                                                            <span className="data">{formatDate(rowData.invoice_created)}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return formatDate(rowData.invoice_created); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'sub_total',
                                                                            title: 'Invoice Amount	',
                                                                            sortable: true,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Invoice Amount </span>
                                                                                            <span className="data">{rowData.sub_total}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return <p className="align-right">{rowData.sub_total}</p>; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'spoc_accept_time',
                                                                            title: 'SPOC Clearness Date | Time	',
                                                                            sortable: true,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const displayValue = rowData.spoc_accept_time ? formatDate(rowData.spoc_accept_time) : 'NA';
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">SPOC Clearness Date | Time</span>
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
                                                                            title: 'Admin Clearness Date | Time	',
                                                                            sortable: true,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const displayValue = rowData.admin_accept_time ? formatDate(rowData.admin_accept_time) : 'NA';
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Admin Clearness Date | Time</span>
                                                                                            <span className="data">{displayValue}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return displayValue; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },

                                                                        {
                                                                            accessor: 'actions',
                                                                            title: 'Details',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Details</span>
                                                                                            <span className="data">
                                                                                                <button
                                                                                                    className="btn btn-primary datatable-icon details-button "
                                                                                                    style={{ backgroundColor: '#785eff' }}
                                                                                                    onClick={() => handleTrainClick(rowData)}
                                                                                                >
                                                                                                    Details
                                                                                                </button>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <button
                                                                                            className="btn btn-primary details-button"
                                                                                            style={{ backgroundColor: '#785eff' }}
                                                                                            onClick={() => handleTrainClick(rowData)}
                                                                                        >
                                                                                            Details
                                                                                        </button>
                                                                                    ); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'Rating',
                                                                            title: 'User Rating',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const Userrating = () => {
                                                                                    const { average_rating } = rowData;
                                                                                    if (average_rating == null) {
                                                                                        return <>No Rating</>;
                                                                                    } else {
                                                                                        return (
                                                                                            <RatingWithFeedback
                                                                                                value={Number(rowData.average_rating) || 0}
                                                                                                feedbacks={parseFeedback(rowData.userf_name_with_ratings)}
                                                                                            />
                                                                                        );
                                                                                    }
                                                                                };
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">User Rating </span>
                                                                                            <span className="data">{Userrating()}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return Userrating(); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                    ]}
                                                                    totalRecords={trainClearedRecords.length}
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
                                                                {/* <form onSubmit={handleDownloadClick2}>
                                                                                                      <button
                                                                                                          type="submit"
                                                                                                          className="btn btn-success button_color test2 ltr:ml-4 rtl:mr-4 "
                                                                                                          disabled={buttonDisabled} // Disable button based on state
                                                                                                      >
                                                                                                             Download&nbsp;Invoice&nbsp;Report
                                                                                                      </button>
                                                                                                  </form> */}

                                                                <input
                                                                    type="text"
                                                                    className="form-input shadow search-width"
                                                                    placeholder="Search..."
                                                                    value={search}
                                                                    onChange={(e) => setSearch(e.target.value)}
                                                                />
                                                            </div>
                                                        </div>
                                                        {loading ? (
                                                            <div className="loader custom-loader item-center justify-center">
                                                                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                                            </div>
                                                        ) : (
                                                            <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                                                <DataTable
                                                                    highlightOnHover
                                                                    className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                                                       border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                                                    records={trainCorreactionRecordsData}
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
                                                                                            <span className="label">Booking ID</span>
                                                                                            <span className="data ">
                                                                                                {' '}
                                                                                                <a className=" cursor-pointer hover:underline color-text" onClick={() => handleTrainClick(rowData)}>
                                                                                                    {rowData.reference_no}
                                                                                                </a>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <span className="data ">
                                                                                            {' '}
                                                                                            <a className=" cursor-pointer hover:underline color-text" onClick={() => handleTrainClick(rowData)}>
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
                                                                        // { accessor: 'user_name', title: 'Assessment Code', sortable: true },
                                                                        // { accessor: 'tour_type', title: 'Usage Type	', sortable: true },
                                                                        {
                                                                            accessor: 'user_name',
                                                                            title: 'Spoc Name	',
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
                                                                            title: 'Pickup Location',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Pickup Location </span>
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
                                                                            title: 'Drop Location',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Drop Location </span>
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
                                                                            title: 'Booking Date | Time',
                                                                            sortable: true,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Booking Date | Time</span>
                                                                                            <span className="data">{formatDate(rowData.booking_datetime)}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return <span>{formatDate(rowData.booking_datetime)}</span>; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'date_of_journey',
                                                                            title: 'Pickup Date | Time',
                                                                            sortable: true,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Pickup Date | Time</span>
                                                                                            <span className="data">{formatDate(rowData.date_of_journey)}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return <span>{formatDate(rowData.date_of_journey)}</span>; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'invoice_created',
                                                                            title: 'Invoice Date',
                                                                            sortable: true,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Invoice Date | Time </span>
                                                                                            <span className="data">{formatDate(rowData.invoice_created)}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return formatDate(rowData.invoice_created); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        // { accessor: 't', title: 'Invoice Amount	', sortable: true },
                                                                        {
                                                                            accessor: 'comment_client',
                                                                            title: 'Client Comment',
                                                                            sortable: true,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Client Comment </span>
                                                                                            <span className="data">{rowData.comment_client}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return rowData.comment_client; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'rejected_by',
                                                                            title: 'Correaction Requested By',
                                                                            sortable: true,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Correaction Requested By </span>
                                                                                            <span className="data">{rowData.rejected_by}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return rowData.rejected_by; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },

                                                                        {
                                                                            accessor: 'actions',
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
                                                                                                    className="btn btn-primary datatable-icon details-button "
                                                                                                    style={{ backgroundColor: '#785eff' }}
                                                                                                    onClick={() => handleTrainClick(rowData)}
                                                                                                >
                                                                                                    Details
                                                                                                </button>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <button
                                                                                            className="btn btn-primary details-button"
                                                                                            style={{ backgroundColor: '#785eff' }}
                                                                                            onClick={() => handleTrainClick(rowData)}
                                                                                        >
                                                                                            Details
                                                                                        </button>
                                                                                    ); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'Rating',
                                                                            title: 'User Rating',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const Userrating = () => {
                                                                                    const { average_rating } = rowData;
                                                                                    if (average_rating == null) {
                                                                                        return <>No Rating</>;
                                                                                    } else {
                                                                                        return (
                                                                                            <RatingWithFeedback
                                                                                                value={Number(rowData.average_rating) || 0}
                                                                                                feedbacks={parseFeedback(rowData.userf_name_with_ratings)}
                                                                                            />
                                                                                        );
                                                                                    }
                                                                                };
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">User Rating </span>
                                                                                            <span className="data">{Userrating()}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return Userrating(); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                    ]}
                                                                    totalRecords={trainCorreactionRecords.length}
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
                                    ))}
                                </Tab.Panels>
                            </Tab.Group>
                        </Tab.Panel>
                        {/* Bus Booking */}
                        <Tab.Panel>
                            {/* Month tabs */}
                            <Tab.Group
                                selectedIndex={busMonthIndex}
                                onChange={(index) => {
                                    setBusMonthIndex(index);
                                    const selectedMonth = months[index];
                                    callBusApiWithMonthYear(selectedMonth.index, currentDate.getFullYear());
                                }}
                            >
                                <Tab.List className="mt-3 flex gap-1 border-b border-white-light dark:border-[#191e3a]">
                                    {months.map((month: any) => (
                                        <Tab as={Fragment} key={month.index}>
                                            {({ selected }) => (
                                                <button
                                                    className={`relative font-bold text-xs px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                    ${
                                        selected
                                            ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                            : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                    }`}
                                                >
                                                    {month.name}
                                                    {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                                </button>
                                            )}
                                        </Tab>
                                    ))}
                                </Tab.List>

                                <Tab.Panels>
                                    {months.map((month: any) => (
                                        <Tab.Panel key={month.index}>
                                            {/* Status tabs - same for all months */}
                                            <Tab.Group>
                                                <Tab.List className="mt-3 flex gap-1 border-b border-white-light dark:border-[#191e3a]">
                                                    <Tab as={Fragment}>
                                                        {({ selected }) => (
                                                            <button
                                                                className={`relative font-bold text-xs px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                ${
                                                    selected
                                                        ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                        : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                }`}
                                                            >
                                                                Pending For Admin Approval
                                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                                            </button>
                                                        )}
                                                    </Tab>
                                                    <Tab as={Fragment}>
                                                        {({ selected }) => (
                                                            <button
                                                                className={`relative font-bold text-xs px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                ${
                                                    selected
                                                        ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                        : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                }`}
                                                            >
                                                                Approved For Billing
                                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                                            </button>
                                                        )}
                                                    </Tab>
                                                    <Tab as={Fragment}>
                                                        {({ selected }) => (
                                                            <button
                                                                className={`relative font-bold text-xs px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                ${
                                                    selected
                                                        ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                        : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                }`}
                                                            >
                                                                Comments raised/Correction
                                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                                            </button>
                                                        )}
                                                    </Tab>
                                                </Tab.List>

                                                <Tab.Panels>
                                                    <Tab.Panel>
                                                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                                            <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                                                                {/* <form onSubmit={handleDownloadClick2}>
                                                    <button
                                                        type="submit"
                                                        className="btn btn-success button_color test2 ltr:ml-4 rtl:mr-4 "
                                                        disabled={buttonDisabled} // Disable button based on state
                                                    >
                                                        Download&nbsp;Invoice&nbsp;Report
                                                    </button>
                                                </form> */}

                                                                <input
                                                                    type="text"
                                                                    className="form-input shadow search-width"
                                                                    placeholder="Search..."
                                                                    value={search}
                                                                    onChange={(e) => setSearch(e.target.value)}
                                                                />
                                                            </div>
                                                        </div>
                                                        {loading ? (
                                                            <div className="loader custom-loader item-center justify-center">
                                                                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                                            </div>
                                                        ) : (
                                                            <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                                                <DataTable
                                                                    highlightOnHover
                                                                    className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                                                                          border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                                                    records={busPendingRecordsData}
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
                                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleBusClick(rowData)}>
                                                                                                    {rowData.reference_no}
                                                                                                </a>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <span className="data ">
                                                                                            {' '}
                                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleBusClick(rowData)}>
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
                                                                        // {
                                                                        //     accessor: 'assessment_code',
                                                                        //     title: 'Assessment Code',
                                                                        //     sortable: true,
                                                                        //     render: (row) => {
                                                                        //         const isMobileView = window.innerWidth <= 768;
                                                                        //         if (isMobileView) {
                                                                        //             return (
                                                                        //                 <div className="table-row">
                                                                        //                     <span className="label">Assessment Code</span>
                                                                        //                     <span className="data">{row.assessment_code}</span>
                                                                        //                 </div>
                                                                        //             );
                                                                        //         } else {
                                                                        //             return row.assessment_code; // or return an empty string, or a different JSX element
                                                                        //         }
                                                                        //     },
                                                                        // },
                                                                        {
                                                                            accessor: 'user_name',
                                                                            title: 'Spoc Name	',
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
                                                                            title: 'Booking Date | Time',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Booking Date | Time </span>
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
                                                                            title: 'Pickup Date | Time',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Pickup Date | Time </span>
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
                                                                            title: 'Invoice Date | Time',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Invoice Date | Time </span>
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
                                                                            title: 'Invoice Amount	',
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
                                                                            title: 'SPOC Clearance Date|time	',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">SPOC Clearance Date | Time </span>
                                                                                            <span className="data">
                                                                                                {row.spoc_accept_time === '0000-00-00 00:00:00' ||
                                                                                                row.spoc_accept_time === 'NA' ||
                                                                                                row.spoc_accept_time === null
                                                                                                    ? 'NA'
                                                                                                    : formatDate(row.spoc_accept_time)}
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <span>
                                                                                            {row.spoc_accept_time === '0000-00-00 00:00:00' ||
                                                                                            row.spoc_accept_time === 'NA' ||
                                                                                            row.spoc_accept_time === null
                                                                                                ? 'NA'
                                                                                                : formatDate(row.spoc_accept_time)}
                                                                                        </span>
                                                                                    ); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'Approve_booking',
                                                                            title: 'Approve',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Approve </span>
                                                                                            <span className="data">
                                                                                                {' '}
                                                                                                {!visibleButtons[rowData.reference_no] ? (
                                                                                                    <button
                                                                                                        className="btn btn-success datatable-icon success"
                                                                                                        onClick={() => handleAccept(rowData, 'bus')}
                                                                                                    >
                                                                                                        Approve
                                                                                                    </button>
                                                                                                ) : (
                                                                                                    <span style={{ color: 'green' }}>Approved</span>
                                                                                                )}
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <div>
                                                                                            {!visibleButtons[rowData.reference_no] ? (
                                                                                                <button className="btn btn-success success" onClick={() => handleAccept(rowData, 'bus')}>
                                                                                                    Approve
                                                                                                </button>
                                                                                            ) : (
                                                                                                <span style={{ color: 'green' }}>Approved</span>
                                                                                            )}
                                                                                        </div>
                                                                                    ); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },

                                                                        {
                                                                            accessor: 'Reject',
                                                                            title: 'Reject',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Reject</span>
                                                                                            <span className="data">
                                                                                                <button
                                                                                                    className="btn btn-danger datatable-icon danger"
                                                                                                    onClick={() => handleReject(rowData, 'bus')} // Pass rowData to handleReject
                                                                                                >
                                                                                                    Reject
                                                                                                </button>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <div>
                                                                                            <button
                                                                                                className="btn btn-danger danger"
                                                                                                onClick={() => handleReject(rowData, 'bus')} // Pass rowData to handleReject
                                                                                            >
                                                                                                Reject
                                                                                            </button>
                                                                                        </div>
                                                                                    );
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'actions',
                                                                            title: 'Details',
                                                                            sortable: false,
                                                                            render: (rowData, index) => {
                                                                                // Keep index as a second parameter
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const id = rowData.id; // Assuming id is part of rowData

                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Details </span>
                                                                                            <span className="data">
                                                                                                <button
                                                                                                    className="btn btn-primary datatable-icon details-button "
                                                                                                    onClick={() => handleBusDetailClick(rowData, index, id)} // Pass the index and id here
                                                                                                >
                                                                                                    Details
                                                                                                </button>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <button
                                                                                            className="btn btn-primary details-button"
                                                                                            onClick={() => handleBusDetailClick(rowData, index, id)} // Pass the index and id here
                                                                                        >
                                                                                            Details
                                                                                        </button>
                                                                                    );
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'Rating',
                                                                            title: 'User Rating',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const Userrating = () => {
                                                                                    const { average_rating } = rowData;
                                                                                    if (average_rating == null) {
                                                                                        return <>No Rating</>;
                                                                                    } else {
                                                                                        return (
                                                                                            <RatingWithFeedback
                                                                                                value={Number(rowData.average_rating) || 0}
                                                                                                feedbacks={parseFeedback(rowData.userf_name_with_ratings)}
                                                                                            />
                                                                                        );
                                                                                    }
                                                                                };
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">User Rating </span>
                                                                                            <span className="data">{Userrating()}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return Userrating(); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                    ]}
                                                                    totalRecords={busPendingRecords.length}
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
                                                                {/* <form onSubmit={handleDownloadClick2}>
                                                    <button
                                                        type="submit"
                                                        className="btn btn-success button_color test2 ltr:ml-4 rtl:mr-4 "
                                                        disabled={buttonDisabled} // Disable button based on state
                                                    >
                                                        Download&nbsp;Invoice&nbsp;Report
                                                    </button>
                                                </form> */}

                                                                <input
                                                                    type="text"
                                                                    className="form-input shadow search-width"
                                                                    placeholder="Search..."
                                                                    value={search}
                                                                    onChange={(e) => setSearch(e.target.value)}
                                                                />
                                                            </div>
                                                        </div>
                                                        {loading ? (
                                                            <div className="loader custom-loader item-center justify-center">
                                                                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                                            </div>
                                                        ) : (
                                                            <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                                                <DataTable
                                                                    highlightOnHover
                                                                    className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                     border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                                                    records={busClearedRecordsData}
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
                                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleBusClick(rowData)}>
                                                                                                    {rowData.reference_no}
                                                                                                </a>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <span className="data ">
                                                                                            {' '}
                                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleBusClick(rowData)}>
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
                                                                            title: 'Spoc Name	',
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
                                                                            title: 'Booking Date | Time',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Booking Date | Time </span>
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
                                                                            title: 'Pickup Date | Time',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Pickup Date | Time </span>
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
                                                                            title: 'Invoice Date | Time',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Invoice Date | Time </span>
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
                                                                            title: 'Invoice Amount	',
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
                                                                            title: 'SPOC Clearance Date|time',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">SPOC Clearance Date | Time </span>
                                                                                            <span className="data">
                                                                                                {row.spoc_accept_time === '0000-00-00 00:00:00' ||
                                                                                                row.spoc_accept_time === 'NA' ||
                                                                                                row.spoc_accept_time === null
                                                                                                    ? 'NA'
                                                                                                    : formatDate(row.spoc_accept_time)}
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <span>
                                                                                            {row.spoc_accept_time === '0000-00-00 00:00:00' ||
                                                                                            row.spoc_accept_time === 'NA' ||
                                                                                            row.spoc_accept_time === null
                                                                                                ? 'NA'
                                                                                                : formatDate(row.spoc_accept_time)}
                                                                                        </span>
                                                                                    ); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'admin_accept_time',
                                                                            title: 'Admin Clearance Date|time',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Admin Clearance Date | Time </span>
                                                                                            <span className="data">
                                                                                                {row.admin_accept_time === '0000-00-00 00:00:00' ||
                                                                                                row.admin_accept_time === 'NA' ||
                                                                                                row.admin_accept_time === null
                                                                                                    ? 'NA'
                                                                                                    : formatDate(row.admin_accept_time)}
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <span>
                                                                                            {row.admin_accept_time === '0000-00-00 00:00:00' ||
                                                                                            row.admin_accept_time === 'NA' ||
                                                                                            row.admin_accept_time === null
                                                                                                ? 'NA'
                                                                                                : formatDate(row.admin_accept_time)}
                                                                                        </span>
                                                                                    ); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },

                                                                        {
                                                                            accessor: 'actions',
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
                                                                                                    className="btn btn-primary datatable-icon details-button"
                                                                                                    onClick={() => handleBusClick(rowData)}
                                                                                                >
                                                                                                    Details
                                                                                                </button>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <button className="btn btn-primary details-button" onClick={() => handleBusClick(rowData)}>
                                                                                            Details
                                                                                        </button>
                                                                                    ); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'Rating',
                                                                            title: 'User Rating',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const Userrating = () => {
                                                                                    const { average_rating } = rowData;
                                                                                    if (average_rating == null) {
                                                                                        return <>No Rating</>;
                                                                                    } else {
                                                                                        return (
                                                                                            <RatingWithFeedback
                                                                                                value={Number(rowData.average_rating) || 0}
                                                                                                feedbacks={parseFeedback(rowData.userf_name_with_ratings)}
                                                                                            />
                                                                                        );
                                                                                    }
                                                                                };
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">User Rating </span>
                                                                                            <span className="data">{Userrating()}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return Userrating(); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                    ]}
                                                                    totalRecords={busClearedRecords.length}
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
                                                                {/* <form onSubmit={handleDownloadClick2}>
                                                    <button
                                                        type="submit"
                                                        className="btn btn-success button_color test2 ltr:ml-4 rtl:mr-4 "
                                                        disabled={buttonDisabled} // Disable button based on state
                                                    >
                                                        Download&nbsp;Invoice&nbsp;Report
                                                    </button>
                                                </form> */}

                                                                <input
                                                                    type="text"
                                                                    className="form-input shadow search-width"
                                                                    placeholder="Search..."
                                                                    value={search}
                                                                    onChange={(e) => setSearch(e.target.value)}
                                                                />
                                                            </div>
                                                        </div>
                                                        {loading ? (
                                                            <div className="loader custom-loader item-center justify-center">
                                                                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                                            </div>
                                                        ) : (
                                                            <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                                                <DataTable
                                                                    highlightOnHover
                                                                    className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                    border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                                                    records={busCorreactionRecordsData}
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
                                                                                            <span className="label">Booking ID</span>
                                                                                            <span className="data ">
                                                                                                {' '}
                                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleBusClick(rowData)}>
                                                                                                    {rowData.reference_no}
                                                                                                </a>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <span className="data ">
                                                                                            {' '}
                                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleBusClick(rowData)}>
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
                                                                        // { accessor: 'user_name', title: 'Assessment Code', sortable: true },
                                                                        // { accessor: 'tour_type', title: 'Usage Type	', sortable: true },
                                                                        {
                                                                            accessor: 'user_name',
                                                                            title: 'SPOC ID|Name	',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">SPOC ID | Name </span>
                                                                                            <span className="data">{row.user_name}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return row.user_name; // or return an empty string, or a different JSX element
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
                                                                            title: 'Booking Date | Time',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Booking Date | Time </span>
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
                                                                            title: 'Pickup Date | Time',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Pickup Date | Time </span>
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
                                                                            title: 'Invoice Amount	',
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
                                                                            title: 'Correaction Requested By',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Correaction Requested By </span>
                                                                                            <span className="data">{row.rejected_by}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return row.rejected_by; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },

                                                                        {
                                                                            accessor: 'actions',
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
                                                                                                    className="btn btn-primary datatable-icon details-button"
                                                                                                    onClick={() => handleBusClick(rowData)}
                                                                                                >
                                                                                                    Details
                                                                                                </button>{' '}
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <button className="btn btn-primary details-button" onClick={() => handleBusClick(rowData)}>
                                                                                            Details
                                                                                        </button>
                                                                                    ); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'Rating',
                                                                            title: 'User Rating',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const Userrating = () => {
                                                                                    const { average_rating } = rowData;
                                                                                    if (average_rating == null) {
                                                                                        return <>No Rating</>;
                                                                                    } else {
                                                                                        return (
                                                                                            <RatingWithFeedback
                                                                                                value={Number(rowData.average_rating) || 0}
                                                                                                feedbacks={parseFeedback(rowData.userf_name_with_ratings)}
                                                                                            />
                                                                                        );
                                                                                    }
                                                                                };
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">User Rating </span>
                                                                                            <span className="data">{Userrating()}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return Userrating(); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                    ]}
                                                                    totalRecords={busCorreactionRecords.length}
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
                                    ))}
                                </Tab.Panels>
                            </Tab.Group>
                        </Tab.Panel>
                        {/* Hote Booking */}
                        <Tab.Panel>
                            {/* Month tabs */}
                            <Tab.Group
                                selectedIndex={hotelMonthIndex}
                                onChange={(index) => {
                                    setHotelMonthIndex(index);
                                    const selectedMonth = months[index];
                                    callHotelApiWithMonthYear(selectedMonth.index, currentDate.getFullYear());
                                }}
                            >
                                <Tab.List className="mt-3 flex gap-1 border-b border-white-light dark:border-[#191e3a]">
                                    {months.map((month: any) => (
                                        <Tab as={Fragment} key={month.index}>
                                            {({ selected }) => (
                                                <button
                                                    className={`relative font-bold text-xs px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                    ${
                                        selected
                                            ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                            : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                    }`}
                                                >
                                                    {month.name}
                                                    {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                                </button>
                                            )}
                                        </Tab>
                                    ))}
                                </Tab.List>

                                <Tab.Panels>
                                    {months.map((month: any) => (
                                        <Tab.Panel key={month.index}>
                                            {/* Status tabs - same for all months */}
                                            <Tab.Group>
                                                <Tab.List className="mt-3 flex gap-1 border-b border-white-light dark:border-[#191e3a]">
                                                    <Tab as={Fragment}>
                                                        {({ selected }) => (
                                                            <button
                                                                className={`relative font-bold text-xs px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                ${
                                                    selected
                                                        ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                        : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                }`}
                                                            >
                                                                Pending For Admin Approval
                                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                                            </button>
                                                        )}
                                                    </Tab>
                                                    <Tab as={Fragment}>
                                                        {({ selected }) => (
                                                            <button
                                                                className={`relative font-bold text-xs px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                ${
                                                    selected
                                                        ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                        : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                }`}
                                                            >
                                                                Approved For Billing
                                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                                            </button>
                                                        )}
                                                    </Tab>
                                                    <Tab as={Fragment}>
                                                        {({ selected }) => (
                                                            <button
                                                                className={`relative font-bold text-xs px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                ${
                                                    selected
                                                        ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                        : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                }`}
                                                            >
                                                                Comments raised/Correction
                                                                {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                                            </button>
                                                        )}
                                                    </Tab>
                                                </Tab.List>

                                                <Tab.Panels>
                                                    <Tab.Panel>
                                                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                                            <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                                                                <input
                                                                    type="text"
                                                                    className="form-input shadow search-width"
                                                                    placeholder="Search..."
                                                                    value={search}
                                                                    onChange={(e) => setSearch(e.target.value)}
                                                                />
                                                            </div>
                                                        </div>
                                                        {loading ? (
                                                            <div className="loader custom-loader item-center justify-center">
                                                                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                                            </div>
                                                        ) : (
                                                            <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                                                <DataTable
                                                                    highlightOnHover
                                                                    className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                     border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                                                    records={hotelPendingRecordsData}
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
                                                                                            <span className="label">Booking ID</span>
                                                                                            <span className="data ">
                                                                                                {' '}
                                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleHotelClick(rowData)}>
                                                                                                    {rowData.reference_no}
                                                                                                </a>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <span className="data ">
                                                                                            {' '}
                                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleHotelClick(rowData)}>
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
                                                                            title: 'Guest(s)',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const passengerDetails = replaceBrTag(row.passenger_details);
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Guest(s)</span>
                                                                                            <span className="data" dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return <span dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        //  { accessor: 'ass_code', title: 'Assessment Code', sortable: true , render: (row) => {
                                                                        //     const isMobileView = window.innerWidth <= 768;
                                                                        //     if (isMobileView) {
                                                                        //       return (
                                                                        //         <div className="table-row">
                                                                        //           <span className="label">Assessment Code</span>
                                                                        //           <span className="data">{row.ass_code}</span>
                                                                        //         </div>
                                                                        //       );
                                                                        //     } else {
                                                                        //       return row.ass_code; // or return an empty string, or a different JSX element
                                                                        //     }
                                                                        //   }, },
                                                                        {
                                                                            accessor: 'city',
                                                                            title: 'Location',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Location</span>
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
                                                                                const isMobileView = window.innerWidth <= 768;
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
                                                                                const isMobileView = window.innerWidth <= 768;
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
                                                                                const isMobileView = window.innerWidth <= 768;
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
                                                                        // { accessor: 'room_occupancy', title: 'Room Occupancy', sortable: true },
                                                                        {
                                                                            accessor: 'days',
                                                                            title: 'Room Nights',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Room Nights</span>
                                                                                            <span className="data">{row.days}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return row.days; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'assigned_room_type',
                                                                            title: 'Room Type ',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Booking Date | Time</span>
                                                                                            <span className="data">{row.assigned_room_type}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return row.assigned_room_type; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'spoc_accept_time',
                                                                            title: 'SPOC Clearance Date|time',
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">SPOC Clearance Date|time</span>
                                                                                            <span className="data">{row.spoc_accept_time}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return row.spoc_accept_time; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'Approve_booking',
                                                                            title: 'Approve',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Approve</span>
                                                                                            <span className="data">
                                                                                                <div>
                                                                                                    {!visibleButtons[rowData.reference_no] ? (
                                                                                                        <button
                                                                                                            className="btn btn-success datatable-icon success"
                                                                                                            onClick={() => handleAccept(rowData, 'hotel')}
                                                                                                        >
                                                                                                            Approve
                                                                                                        </button>
                                                                                                    ) : (
                                                                                                        <span style={{ color: 'green' }}>Approved</span>
                                                                                                    )}
                                                                                                </div>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <div>
                                                                                            {!visibleButtons[rowData.reference_no] ? (
                                                                                                <button className="btn btn-success success" onClick={() => handleAccept(rowData, 'hotel')}>
                                                                                                    Approve
                                                                                                </button>
                                                                                            ) : (
                                                                                                <span style={{ color: 'green' }}>Approved</span>
                                                                                            )}
                                                                                        </div>
                                                                                    ); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        // {
                                                                        //     accessor: 'comments',
                                                                        //     title: 'Comments',
                                                                        //     sortable: false,
                                                                        //     render: (rowData) => {
                                                                        //       const isMobileView = window.innerWidth <= 768;
                                                                        //       if (isMobileView) {
                                                                        //         return (
                                                                        //           <div className="table-row">
                                                                        //             <span className="label">Comments</span>
                                                                        //             <span className="data"><div>
                                                                        //             {!visibleButtons[rowData.reference_no] ? (
                                                                        //                 <div>
                                                                        //                     <textarea
                                                                        //                         className="form-textarea-sm mb-2"
                                                                        //                         value={comments[rowData.reference_no] || ''}
                                                                        //                         onChange={(e) => handleCommentChange(e, rowData.reference_no)}
                                                                        //                         placeholder="Enter comment"
                                                                        //                     ></textarea>
                                                                        //                     <button className="btn btn-success mr-2 datatable-icon" onClick={() => handleComment(rowData)}>
                                                                        //                         submit
                                                                        //                     </button>
                                                                        //                 </div>
                                                                        //             ) : (
                                                                        //                 <div>{rowData.comment_client}</div>
                                                                        //             )}
                                                                        //         </div></span>
                                                                        //           </div>
                                                                        //         );
                                                                        //       } else {
                                                                        //         return <div>
                                                                        //         {!visibleButtons[rowData.reference_no] ? (
                                                                        //             <div>
                                                                        //                 <textarea
                                                                        //                     className="form-textarea-sm mb-2"
                                                                        //                     value={comments[rowData.reference_no] || ''}
                                                                        //                     onChange={(e) => handleCommentChange(e, rowData.reference_no)}
                                                                        //                     placeholder="Enter comment"
                                                                        //                 ></textarea>
                                                                        //                 <button className="btn btn-success mr-2" onClick={() => handleComment(rowData)}>
                                                                        //                     submit
                                                                        //                 </button>
                                                                        //             </div>
                                                                        //         ) : (
                                                                        //             <div>{rowData.comment_client}</div>
                                                                        //         )}
                                                                        //     </div>; // or return an empty string, or a different JSX element
                                                                        //       }
                                                                        //     },

                                                                        // },
                                                                        {
                                                                            accessor: 'Reject',
                                                                            title: 'Reject',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Reject</span>
                                                                                            <span className="data">
                                                                                                <button
                                                                                                    className="btn btn-danger datatable-icon danger"
                                                                                                    onClick={() => handleReject(rowData, 'hotel')} // Pass rowData to handleReject
                                                                                                >
                                                                                                    Reject
                                                                                                </button>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <div>
                                                                                            <button
                                                                                                className="btn btn-danger danger"
                                                                                                onClick={() => handleReject(rowData, 'hotel')} // Pass rowData to handleReject
                                                                                            >
                                                                                                Reject
                                                                                            </button>
                                                                                        </div>
                                                                                    );
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'actions',
                                                                            title: 'Details',
                                                                            sortable: false,
                                                                            render: (rowData, index) => {
                                                                                // Keep index as a second parameter
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const id = rowData.id; // Assuming id is part of rowData

                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="data">
                                                                                                <button
                                                                                                    className="btn btn-primary datatable-icon details-button"
                                                                                                    style={{ backgroundColor: '#785eff' }}
                                                                                                    onClick={() => handleHotelDetailClick(rowData, index, id)} // Pass the index and id here
                                                                                                >
                                                                                                    Details
                                                                                                </button>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <button
                                                                                            className="btn btn-primary  details-button"
                                                                                            style={{ backgroundColor: '#785eff' }}
                                                                                            onClick={() => handleHotelDetailClick(rowData, index, id)} // Pass the index and id here
                                                                                        >
                                                                                            Details
                                                                                        </button>
                                                                                    );
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'Rating',
                                                                            title: 'User Rating',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const Userrating = () => {
                                                                                    const { average_rating } = rowData;
                                                                                    if (average_rating == null) {
                                                                                        return <>No Rating</>;
                                                                                    } else {
                                                                                        return (
                                                                                            <RatingWithFeedback
                                                                                                value={Number(rowData.average_rating) || 0}
                                                                                                feedbacks={parseFeedback(rowData.userf_name_with_ratings)}
                                                                                            />
                                                                                        );
                                                                                    }
                                                                                };
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">User Rating </span>
                                                                                            <span className="data">{Userrating()}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return Userrating(); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                    ]}
                                                                    totalRecords={hotelPendingRecords.length}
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
                                                                <input
                                                                    type="text"
                                                                    className="form-input shadow search-width"
                                                                    placeholder="Search..."
                                                                    value={search}
                                                                    onChange={(e) => setSearch(e.target.value)}
                                                                />
                                                            </div>
                                                        </div>
                                                        {loading ? (
                                                            <div className="loader custom-loader item-center justify-center">
                                                                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                                            </div>
                                                        ) : (
                                                            <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                                                <DataTable
                                                                    highlightOnHover
                                                                    className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                     border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                                                    records={hotelClearedRecordsData}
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
                                                                                            <span className="label">Booking ID</span>
                                                                                            <span className="data ">
                                                                                                {' '}
                                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleHotelClick(rowData)}>
                                                                                                    {rowData.reference_no}
                                                                                                </a>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <span className="data ">
                                                                                            {' '}
                                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleHotelClick(rowData)}>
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
                                                                            title: 'Guest(s)',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const passengerDetails = replaceBrTag(row.passenger_details);
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Guest(s)</span>
                                                                                            <span className="data" dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return <span dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },

                                                                        {
                                                                            accessor: 'city',
                                                                            title: 'Location',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Location</span>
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
                                                                                const isMobileView = window.innerWidth <= 768;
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
                                                                                const isMobileView = window.innerWidth <= 768;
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
                                                                                const isMobileView = window.innerWidth <= 768;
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
                                                                        // { accessor: 'room_occupancy', title: 'Room Occupancy', sortable: true },
                                                                        {
                                                                            accessor: 'days',
                                                                            title: 'Room Nights',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Room Nights</span>
                                                                                            <span className="data">{row.days}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return row.days; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'assigned_room_type',
                                                                            title: 'Room Type ',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Booking Date | Time</span>
                                                                                            <span className="data">{row.assigned_room_type}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return row.assigned_room_type; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'spoc_accept_time',
                                                                            title: 'SPOC Clearance Date|time	',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const displayValue = row.spoc_accept_time ? formatDate(row.spoc_accept_time) : 'NA';
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">SPOC Clearance Date|time</span>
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
                                                                            title: 'Admin Clearance Date|time',
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const displayValue = row.admin_accept_time ? formatDate(row.admin_accept_time) : 'NA';
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Admin Clearance Date|time</span>
                                                                                            <span className="data">{displayValue}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return displayValue; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        // { accessor: 'status_company', title: 'Approve', sortable: true },
                                                                        // { accessor: '', title: 'Comment', sortable: true },

                                                                        {
                                                                            accessor: 'actions',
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
                                                                                                <button
                                                                                                    className="btn btn-primary datatable-icon details-button"
                                                                                                    style={{ backgroundColor: '#785eff' }}
                                                                                                    onClick={() => handleHotelClick(rowData)}
                                                                                                >
                                                                                                    Details
                                                                                                </button>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <button
                                                                                            className="btn btn-primary  details-button"
                                                                                            style={{ backgroundColor: '#785eff' }}
                                                                                            onClick={() => handleHotelClick(rowData)}
                                                                                        >
                                                                                            Details
                                                                                        </button>
                                                                                    ); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'Rating',
                                                                            title: 'User Rating',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const Userrating = () => {
                                                                                    const { average_rating } = rowData;
                                                                                    if (average_rating == null) {
                                                                                        return <>No Rating</>;
                                                                                    } else {
                                                                                        return (
                                                                                            <RatingWithFeedback
                                                                                                value={Number(rowData.average_rating) || 0}
                                                                                                feedbacks={parseFeedback(rowData.userf_name_with_ratings)}
                                                                                            />
                                                                                        );
                                                                                    }
                                                                                };
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">User Rating </span>
                                                                                            <span className="data">{Userrating()}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return Userrating(); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                    ]}
                                                                    totalRecords={hotelClearedRecords.length}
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
                                                                <input
                                                                    type="text"
                                                                    className="form-input shadow search-width"
                                                                    placeholder="Search..."
                                                                    value={search}
                                                                    onChange={(e) => setSearch(e.target.value)}
                                                                />
                                                            </div>
                                                        </div>
                                                        {loading ? (
                                                            <div className="loader custom-loader item-center justify-center">
                                                                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                                                            </div>
                                                        ) : (
                                                            <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                                                <DataTable
                                                                    highlightOnHover
                                                                    className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                     border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                                                    records={hotelCorreactionRecordsData}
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
                                                                                            <span className="label">Booking ID</span>
                                                                                            <span className="data ">
                                                                                                {' '}
                                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleHotelClick(rowData)}>
                                                                                                    {rowData.reference_no}
                                                                                                </a>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <span className="data ">
                                                                                            {' '}
                                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleHotelClick(rowData)}>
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
                                                                        // { accessor: 'ass_code', title: 'Assessment Code', sortable: true , render: (row) => {
                                                                        //     const isMobileView = window.innerWidth <= 768;
                                                                        //     if (isMobileView) {
                                                                        //       return (
                                                                        //         <div className="table-row">
                                                                        //           <span className="label">Assessment Code</span>
                                                                        //           <span className="data">{row.ass_code}</span>
                                                                        //         </div>
                                                                        //       );
                                                                        //     } else {
                                                                        //       return row.ass_code; // or return an empty string, or a different JSX element
                                                                        //     }
                                                                        //   },},
                                                                        // {
                                                                        //     accessor: 'Passengers',
                                                                        //     title: 'Guest(s)',
                                                                        //     sortable: false,
                                                                        //     render: (rowData: RowData) => (
                                                                        //         <div>
                                                                        //             {Array.isArray(rowData.Passengers) ? rowData.Passengers.map((passenger: any, index: number) => (
                                                                        //                 <div key={index}>
                                                                        //                     <p>{passenger.people_name}</p>
                                                                        //                     <p>{passenger.people_contact}</p>
                                                                        //                 </div>
                                                                        //             )) : null}
                                                                        //         </div>
                                                                        //     ),
                                                                        // },

                                                                        // { accessor: 'tour_type', title: 'Usage Type	', sortable: true },
                                                                        {
                                                                            accessor: 'user_name',
                                                                            title: 'Spoc Name	',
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
                                                                            title: 'Guest(s)',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const passengerDetails = replaceBrTag(row.passenger_details);
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Guest(s)</span>
                                                                                            <span className="data" dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return <span dangerouslySetInnerHTML={{ __html: passengerDetails }}></span>; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'city',
                                                                            title: 'Location',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Location</span>
                                                                                            <span className="data">{row.city}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return row.city; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        // { accessor: 'pickup_location', title: 'Pickup Location', sortable: true },
                                                                        {
                                                                            accessor: 'booking_date',
                                                                            title: 'Booking Date | Time',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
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
                                                                                const isMobileView = window.innerWidth <= 768;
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
                                                                                const isMobileView = window.innerWidth <= 768;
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
                                                                        // { accessor: 'pickup_datetime', title: 'Pickup Date | Time', sortable: true, render: (rowData: RowData) => formatDate(rowData.pickup_datetime) },
                                                                        {
                                                                            accessor: 'days',
                                                                            title: 'Room Nights',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Room Nights</span>
                                                                                            <span className="data">{row.days}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return row.days; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'assigned_room_type',
                                                                            title: 'Room Type ',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Booking Date | Time</span>
                                                                                            <span className="data">{row.assigned_room_type}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return row.assigned_room_type; // or return an empty string, or a different JSX element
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
                                                                            title: 'Invoice Amount	',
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
                                                                            title: 'Correaction Requested By',
                                                                            sortable: true,
                                                                            render: (row) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Correaction Requested By</span>
                                                                                            <span className="data">{row.rejected_by}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return row.rejected_by; // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },

                                                                        {
                                                                            accessor: 'actions',
                                                                            title: 'Details',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">Details</span>
                                                                                            <span className="data">
                                                                                                <button
                                                                                                    className="btn btn-primary datatable-icon details-button"
                                                                                                    style={{ backgroundColor: '#785eff' }}
                                                                                                    onClick={() => handleHotelClick(rowData)}
                                                                                                >
                                                                                                    Details
                                                                                                </button>
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return (
                                                                                        <button
                                                                                            className="btn btn-primary  details-button"
                                                                                            style={{ backgroundColor: '#785eff' }}
                                                                                            onClick={() => handleHotelClick(rowData)}
                                                                                        >
                                                                                            Details
                                                                                        </button>
                                                                                    ); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                        {
                                                                            accessor: 'Rating',
                                                                            title: 'User Rating',
                                                                            sortable: false,
                                                                            render: (rowData) => {
                                                                                const isMobileView = window.innerWidth <= 768;
                                                                                const Userrating = () => {
                                                                                    const { average_rating } = rowData;
                                                                                    if (average_rating == null) {
                                                                                        return <>No Rating</>;
                                                                                    } else {
                                                                                        return (
                                                                                            <RatingWithFeedback
                                                                                                value={Number(rowData.average_rating) || 0}
                                                                                                feedbacks={parseFeedback(rowData.userf_name_with_ratings)}
                                                                                            />
                                                                                        );
                                                                                    }
                                                                                };
                                                                                if (isMobileView) {
                                                                                    return (
                                                                                        <div className="table-row">
                                                                                            <span className="label">User Rating </span>
                                                                                            <span className="data">{Userrating()}</span>
                                                                                        </div>
                                                                                    );
                                                                                } else {
                                                                                    return Userrating(); // or return an empty string, or a different JSX element
                                                                                }
                                                                            },
                                                                        },
                                                                    ]}
                                                                    totalRecords={hotelCorreactionRecords.length}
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
                                    ))}
                                </Tab.Panels>
                            </Tab.Group>
                        </Tab.Panel>
                        {/* Other main tab panels... */}
                    </Tab.Panels>
                </Tab.Group>
            </div>
            {/* )} */}
        </div>
    );
};

export default Invoice;
