import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../../store';
import { setPageTitle } from '../../../store/themeConfigSlice';
import IconBell from '../../../components/Icon/IconBell';
import { useNavigate } from 'react-router-dom';
import { Tab } from '@headlessui/react';
import IconLoader from '../../../components/Icon/IconLoader';
import { API_BASE_URL } from '../../API';
import { Dialog, Transition } from '@headlessui/react';
import * as XLSX from 'xlsx';
import IconX from '../../../components/Icon/IconX';
import useAuth from '../../UseAuth';
import Swal from 'sweetalert2';
import Flatpickr from 'react-flatpickr';
import { format } from 'date-fns'; // Import date-fns to handle date formatting
import 'flatpickr/dist/flatpickr.css';
import { ClientRequest } from 'http';
import { Rating, Popover, Text } from '@mantine/core';
import { FaStar } from 'react-icons/fa';
import { flatMap } from 'lodash';
import Select from 'react-select';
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
    fromdate1: string;
    todate1: string;
    bookingtype: string;
    people_id: string;
    Assessment_code: string;
    Data: string;
    Data1: string;
    Comment: string;
    reference_no3: string;
    admin_approver_reason: string;
    spoc_name3: string;
    prn_no2: string;
    city2: string;
    date3: string;
    reason_cancel: string;
    AssCode: string;
    people_id1: string;
    spoc_id: string;
    spoc_id1: string;
}
interface Booking {
    booking_datetime: string;
    date_of_journey: string;
    // Add other properties as needed
}
interface Employee {
    people_name: string;
    people_contact: string;
}
interface Comments {
    [key: string]: string;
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
const Hotel: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Hotel Booking'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState<RowData[]>([]);

    const [unassignedRecords, setUnAssignedRecords] = useState<RowData[]>([]);
    const [rejectedRecords, setRejectedRecords] = useState<RowData[]>([]);
    const [archivedRecords, setArchivedRecords] = useState<RowData[]>([]);
    const [assignedRecords, setAssignedRecords] = useState<RowData[]>([]);
    const [unbilledRecords, setUnbilledRecords] = useState<RowData[]>([]);
    const [pendingRecords, setPendingRecords] = useState<RowData[]>([]);
    const [clearedRecords, setClearedRecords] = useState<RowData[]>([]);
    const [correactionRecords, setCorreactionRecords] = useState<RowData[]>([]);
    const [unpaidRecords, setUnpaidRecords] = useState<RowData[]>([]);
    const [paidRecords, setPaidRecords] = useState<RowData[]>([]);

    const [unassignedRecordsData, setUnAssignedRecordsData] = useState<RowData[]>([]);
    const [assignedRecordsData, setAssignedRecordsData] = useState<RowData[]>([]);
    const [archivedRecordsData, setArchivedRecordsData] = useState<RowData[]>([]);
    const [rejectedRecordsData, setRejectedRecordsData] = useState<RowData[]>([]);
    const [unbilledRecordsData, setUnbilledRecordsData] = useState<RowData[]>([]);
    const [pendingRecordsData, setPendingRecordsData] = useState<RowData[]>([]);
    const [ClearedRecordsData, setClearedRecordsData] = useState<RowData[]>([]);
    const [CorreactionRecordsData, setCorreactionRecordsData] = useState<RowData[]>([]);
    const [unpaidRecordsData, setUnpaidRecordsData] = useState<RowData[]>([]);
    const [paidRecordData, setPaidRecordsData] = useState<RowData[]>([]);
    const [booking, setBooking] = useState([]);
    const access_token = localStorage.getItem('admin_access_token');
    const has_assessment_codes = localStorage.getItem('admin_has_assessment_codes') || '';
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'booking_date', direction: 'desc' });
    const [JourneysortStatus, setJourneySortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'arrival_datetime', direction: 'asc' });
    const [loading, setLoading] = useState(true); // State to track loading
    const [loading2, setLoading2] = useState(false);
    const [loading3, setLoading3] = useState(false); // State to track loading
    // State to track loading
    const [assessment, setAssessment] = useState<Assessment_code[]>([]);
    const admin_id = localStorage.getItem('admin_admin_id');
    const [modal1, setModal1] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [modal4, setModal4] = useState(false);
    const [modal3, setModal3] = useState(false);
    const [Cancelpreview, setCancelPreview] = useState(false);
    const [error, setError] = useState<string>('');
    const [download, setdownload] = useState('');
    const currentRole = localStorage.getItem('currentRole');
    const has_admin_approve = localStorage.getItem(`${currentRole}_has_admin_approve`) || '';
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body['main color']);

        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body['Hover-color']);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);
    }

    const [InputValues, setInputValues] = useState<InputState>({
        fromdate: '',
        todate: '',
        fromdate1: '',
        todate1: '',
        bookingtype: '',
        people_id: '',
        Assessment_code: '',
        Data: '',
        Data1: '',
        Comment: '',
        reference_no3: '',
        admin_approver_reason: '',
        // pickup_location2: string;
        // pickup_datetime2: string;
        spoc_name3: '',
        prn_no2: '',
        city2: '',
        date3: '',
        AssCode: '',
        reason_cancel: '',
        people_id1: '',
        spoc_id: '',
        spoc_id1: '',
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
        if (field === 'fromdate1') {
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
    const [buttonDisabled, setButtonDisabled] = useState(false); // State to manage button disabled state
    const Reporting = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('from_date', InputValues.fromdate);
                formData.append('to_date', InputValues.todate);
                formData.append('date_type', InputValues.Data);
                formData.append('people_id', InputValues.people_id);
                formData.append('spoc_id', InputValues.spoc_id);
                formData.append('ass_code', InputValues.Assessment_code);

                const response = await fetch(`${API_BASE_URL}/hotels/getAdminHotelBookingReport`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                // console.log(formData.toString());
                const responseData = await response.json();
                if (response.ok && responseData.success === '0') {
                    Swal.fire({
                        title: 'No Data Found',
                        // text: 'Please fill in at least one field to proceed.',
                        customClass: 'sweet-alerts',
                        confirmButtonText: 'OK',
                    });
                }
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
        XLSX.writeFile(workbook, 'Hotel_Report.xlsx');
        setModal1(false);
        setInputValues({
            fromdate: '',
            todate: '',
            fromdate1: '',
            todate1: '',
            bookingtype: '',
            people_id: '',
            Assessment_code: '',
            Data: '',
            Data1: '',
            Comment: '',
            reference_no3: '',
            admin_approver_reason: '',
            spoc_name3: '',
            prn_no2: '',
            city2: '',
            date3: '',
            reason_cancel: '',
            AssCode: '',
            people_id1: '',
            spoc_id: '',
            spoc_id1: '',
        });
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
                formData.append('invoice_status', invoiceStatus);
                formData.append('ass_code', InputValues.AssCode);
                formData.append('from_date', InputValues.fromdate1);
                formData.append('to_date', InputValues.todate1);
                formData.append('date_type', InputValues.Data1);
                formData.append('people_id', InputValues.people_id1);
                formData.append('spoc_id', InputValues.spoc_id1);
                const response = await fetch(`${API_BASE_URL}/hotels/getAdminHotelBookingReport`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                // console.log(formData.toString());

                const responseData = await response.json();
                if (response.ok && responseData.success === '0') {
                    Swal.fire({
                        title: 'No Data Found',
                        // text: 'Please fill in at least one field to proceed.',
                        customClass: 'sweet-alerts',
                        confirmButtonText: 'OK',
                    });
                }
                return responseData.response.Bookings;
            }
        } catch (error) {
            // console.error('Error fetching data', error);
            throw error;
        }
    };
    const handleDownloadClick2 = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setButtonDisabled(true); // Disable the button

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
        } finally {
            setButtonDisabled(false); // Re-enable the button once the action is complete
        }
    };

    const downloadExcel2 = (data: any) => {
        const worksheet = XLSX.utils.json_to_sheet(data);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Report');
        XLSX.writeFile(workbook, 'Hotel_Invoice_Report.xlsx');
        setModal3(false);
        setInputValues({
            fromdate: '',
            todate: '',
            fromdate1: '',
            todate1: '',
            bookingtype: '',
            people_id: '',
            Assessment_code: '',
            Data: '',
            Data1: '',
            Comment: '',
            reference_no3: '',
            admin_approver_reason: '',
            spoc_name3: '',
            prn_no2: '',
            city2: '',
            date3: '',
            reason_cancel: '',
            AssCode: '',
            people_id1: '',
            spoc_id: '',
            spoc_id1: '',
        });
    };

    const [spoc, setSpoc] = useState<any[]>([]);
    useEffect(() => {
        fetchspocData();
    }, []);

    const fetchspocData = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/getAllSpocs`, {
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
                const data = responseData.response.Employees;
                setSpoc(data);
            }
        } catch (error) {
            console.error('Error fetching Spocs:', error);
        }
    };

    const spocOptions = spoc.map((spoc) => ({
        value: spoc.id,
        label: `${spoc.user_name} (${spoc.user_cid})`,
    }));
    const [employee, setEmployee] = useState<any[]>([]);
    useEffect(() => {
        EmployeeData();
    }, []);
    const EmployeeData = async () => {
        try {
            if (access_token) {
                const user = 'cadmin';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user', user);
                // Fetch data from API

                const response = await fetch(`${API_BASE_URL}/getAllPeople`, {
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
                const data = responseData.response.People;
                // console.log(data);
                setEmployee(data);
                // console.log(data);
            }
        } catch (error) {
            // console.error('Error fetching data');
        }
    };
    const EmployeeOptions = employee.map((Employee) => ({
        value: Employee.id,
        label: `${Employee.people_name} (${Employee.people_cid})`,
    }));

    useEffect(() => {
        AssessmentCode();
    }, []);

    const AssessmentCode = async () => {
        try {
            if (access_token && admin_id) {
                const user_type = 'cadmin';
                const show_all_assessment_codes = '0';

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('admin_id', admin_id);
                formData.append('user_type', user_type);
                formData.append('show_all_assessment_codes', show_all_assessment_codes);

                const response = await fetch(`${API_BASE_URL}/getAllCodes`, {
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
                const data = responseData.response.AssCodes;
                setAssessment(data);
            }
        } catch (error) {
            // console.error('Error fetching data');
        }
    };

    useEffect(() => {
        loderData();
    }, []);
    const loderData = async () => {
        try {
            setLoading(true); // Set loading state to true while fetching data

            if (access_token) {
                // If access_token exists, proceed with making the API call
                // / const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/hotels/getAllAdminHotelBookings`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const responseData = await response.json();
                const data = responseData.response;

                const unassignedbookings = data.Bookings.filter((booking: any) => booking.booking_type === 'unassigned');
                // console.log(unassignedbookings);

                if (Array.isArray(unassignedbookings)) {
                    setUnAssignedRecords(unassignedbookings);
                    setUnAssignedRecordsData(unassignedbookings.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }

                const assignedbookings = data.Bookings.filter((booking: any) => booking.booking_type === 'assigned');
                // console.log(assignedbookings);

                if (Array.isArray(assignedbookings)) {
                    setAssignedRecords(assignedbookings);
                    setAssignedRecordsData(assignedbookings.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }
                const archivedBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'archived');

                // console.log(archivedBookings);
                if (Array.isArray(archivedBookings)) {
                    setArchivedRecords(archivedBookings);
                    setArchivedRecordsData(archivedBookings.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }
                const rejectedBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'rejected');

                // console.log(rejectedBookings);
                if (Array.isArray(rejectedBookings)) {
                    setRejectedRecords(rejectedBookings);
                    setRejectedRecordsData(rejectedBookings.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }
                const unbilledBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'unbilled');

                // console.log(unbilledBookings);
                if (Array.isArray(unbilledBookings)) {
                    setUnbilledRecords(unbilledBookings);
                    setUnbilledRecordsData(unbilledBookings.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }
                const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_admin_approval');

                // console.log(pendingBookings);
                if (Array.isArray(pendingBookings)) {
                    setPendingRecords(pendingBookings);
                    setPendingRecordsData(pendingBookings.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }

                const clearBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'cleared_for_billing');

                // console.log(clearBookings);
                if (Array.isArray(clearBookings)) {
                    setClearedRecords(clearBookings);
                    setClearedRecordsData(clearBookings.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }

                const Bookings = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_correction');

                // console.log(Bookings);
                if (Array.isArray(Bookings)) {
                    setCorreactionRecords(Bookings);
                    setCorreactionRecordsData(Bookings.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }
                const unpaidBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'billed');

                // console.log(unpaidBookings);
                if (Array.isArray(unpaidBookings)) {
                    setUnpaidRecords(unpaidBookings);
                    setUnpaidRecordsData(unpaidBookings.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }

                const paidBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'paid');

                // console.log(paidBookings);
                if (Array.isArray(paidBookings)) {
                    setPaidRecords(paidBookings);
                    setPaidRecordsData(paidBookings.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }

                setLoading(false); // Set loading state to false when data fetching is complete
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
            setLoading(false); // Ensure loading state is set to false in case of error
        }
    };

    useEffect(() => {
        fetchbooking();
    }, []);

    // Function to fetch cities
    const fetchbooking = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/hotels/getAllAdminHotelBookings`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();

                setBooking(data); // Set the fetched cities to state
            }
        } catch (error) {
            // console.error('Error fetching :', error);
        }
    };

    const [comments, setComments] = useState<Comments>({});
    const [visibleButtons, setVisibleButtons] = useState<VisibleButtons>({});

    const handleCommentChange = (e: React.ChangeEvent<HTMLTextAreaElement>, referenceNo: string) => {
        setComments({ ...comments, [referenceNo]: e.target.value });
    };

    const handleRejectClick = (referenceNo: string) => {
        setVisibleButtons({ ...visibleButtons, [referenceNo]: false });
    };

    const handleComment = async (rowData: RowData) => {
        const { reference_no: referenceNo, invoice_id: invoiceId } = rowData;
        const comment = comments[referenceNo];

        if (!comment) return; // Ensure a comment is entered

        try {
            if (access_token) {
                const rejected_by = 'Admin';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('invoice_id', invoiceId);
                formData.append('rejected_by', rejected_by);
                formData.append('comment', comment);
                // console.log(formData.toString());
                // Show confirmation dialog
                const confirmation = await Swal.fire({
                    title: 'Comment',
                    text: 'Are you sure you want to submit this comment?',
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#3085d6',
                    customClass: 'sweet-alerts',
                    confirmButtonText: 'Yes, submit it!',
                });

                if (confirmation.isConfirmed) {
                    const response = await fetch(`${API_BASE_URL}/hotels/adminClearHotelInvoice`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();
                    // console.log(data);

                    if (response.ok && data.success === '1') {
                        const message = data.response.Message;
                        window.location.reload();
                        navigate('/Admin/Hotel', { state: { message } });
                    } else {
                        const message2 = data.error;
                        alert(message2);
                        //  navigate('/Spoc/Hotel', { state: { message2 } });
                    }
                }
            }
        } catch (error) {
            // console.error('Error:', error);
        }
    };

    //Unassigned
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...unassignedRecords].sort((a, b) => new Date(b.arrival_datetime).getTime() - new Date(a.arrival_datetime).getTime());
        setUnAssignedRecordsData(sortedData.slice(0, pageSize));
    }, [unassignedRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...unassignedRecords].sort((a, b) =>
            JourneysortStatus.direction === 'asc'
                ? new Date(a[JourneysortStatus.columnAccessor]).getTime() - new Date(b[JourneysortStatus.columnAccessor]).getTime()
                : new Date(b[JourneysortStatus.columnAccessor]).getTime() - new Date(a[JourneysortStatus.columnAccessor]).getTime()
        );

        setUnAssignedRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, unassignedRecords, JourneysortStatus]);

    useEffect(() => {
        const filteredData = unassignedRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            JourneysortStatus.direction === 'asc'
                ? new Date(a[JourneysortStatus.columnAccessor]).getTime() - new Date(b[JourneysortStatus.columnAccessor]).getTime()
                : new Date(b[JourneysortStatus.columnAccessor]).getTime() - new Date(a[JourneysortStatus.columnAccessor]).getTime()
        );

        setUnAssignedRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, unassignedRecords, JourneysortStatus]);

    useEffect(() => {
        const sortedData = [...unassignedRecords].sort((a, b) => {
            if (a[sortStatus.columnAccessor] < b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? -1 : 1;
            }
            if (a[sortStatus.columnAccessor] > b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });
        setUnAssignedRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus, pageSize]);

    //assigned

    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...assignedRecords].sort((a, b) => new Date(b.arrival_datetime).getTime() - new Date(a.arrival_datetime).getTime());
        setAssignedRecordsData(sortedData.slice(0, pageSize));
    }, [assignedRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...assignedRecords].sort((a, b) =>
            JourneysortStatus.direction === 'asc'
                ? new Date(a[JourneysortStatus.columnAccessor]).getTime() - new Date(b[JourneysortStatus.columnAccessor]).getTime()
                : new Date(b[JourneysortStatus.columnAccessor]).getTime() - new Date(a[JourneysortStatus.columnAccessor]).getTime()
        );

        setAssignedRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, assignedRecords, JourneysortStatus]);

    useEffect(() => {
        const filteredData = assignedRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            JourneysortStatus.direction === 'asc'
                ? new Date(a[JourneysortStatus.columnAccessor]).getTime() - new Date(b[JourneysortStatus.columnAccessor]).getTime()
                : new Date(b[JourneysortStatus.columnAccessor]).getTime() - new Date(a[JourneysortStatus.columnAccessor]).getTime()
        );

        setAssignedRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, assignedRecords, JourneysortStatus]);

    //Archived
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...archivedRecords].sort((a, b) => new Date(b.booking_datetime).getTime() - new Date(a.booking_datetime).getTime());
        setArchivedRecordsData(sortedData.slice(0, pageSize));
    }, [archivedRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...archivedRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setArchivedRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, archivedRecords, sortStatus]);

    useEffect(() => {
        const filteredData = archivedRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setArchivedRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, archivedRecords, sortStatus]);

    //Reject
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...rejectedRecords].sort((a, b) => new Date(b.booking_datetime).getTime() - new Date(a.booking_datetime).getTime());
        setRejectedRecordsData(sortedData.slice(0, pageSize));
    }, [rejectedRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...rejectedRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setRejectedRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, rejectedRecords, sortStatus]);

    useEffect(() => {
        const filteredData = rejectedRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setRejectedRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, rejectedRecords, sortStatus]);
    //unbilled
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...unbilledRecords].sort((a, b) => new Date(b.booking_datetime).getTime() - new Date(a.booking_datetime).getTime());
        setUnbilledRecordsData(sortedData.slice(0, pageSize));
    }, [unbilledRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...unbilledRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setUnbilledRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, unbilledRecords, sortStatus]);

    useEffect(() => {
        const filteredData = unbilledRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setUnbilledRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, unbilledRecords, sortStatus]);
    //pending
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...pendingRecords].sort((a, b) => new Date(b.booking_datetime).getTime() - new Date(a.booking_datetime).getTime());
        setPendingRecordsData(sortedData.slice(0, pageSize));
    }, [pendingRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...pendingRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setPendingRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, pendingRecords, sortStatus]);

    useEffect(() => {
        const filteredData = pendingRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setPendingRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, pendingRecords, sortStatus]);

    //clared for billing
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...clearedRecords].sort((a, b) => new Date(b.booking_datetime).getTime() - new Date(a.booking_datetime).getTime());
        setClearedRecordsData(sortedData.slice(0, pageSize));
    }, [clearedRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...clearedRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setClearedRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, clearedRecords, sortStatus]);

    useEffect(() => {
        const filteredData = clearedRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setClearedRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, clearedRecords, sortStatus]);

    //correaction
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...correactionRecords].sort((a, b) => new Date(b.booking_datetime).getTime() - new Date(a.booking_datetime).getTime());
        setCorreactionRecordsData(sortedData.slice(0, pageSize));
    }, [correactionRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...correactionRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setCorreactionRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, correactionRecords, sortStatus]);

    useEffect(() => {
        const filteredData = correactionRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setCorreactionRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, correactionRecords, sortStatus]);

    //Unpaid
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...unpaidRecords].sort((a, b) => new Date(b.booking_datetime).getTime() - new Date(a.booking_datetime).getTime());
        setUnpaidRecordsData(sortedData.slice(0, pageSize));
    }, [unpaidRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...unpaidRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setUnpaidRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, unpaidRecords, sortStatus]);

    useEffect(() => {
        const filteredData = unpaidRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setUnpaidRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, unpaidRecords, sortStatus]);

    //paid
    useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...paidRecords].sort((a, b) => new Date(b.booking_datetime).getTime() - new Date(a.booking_datetime).getTime());
        setPaidRecordsData(sortedData.slice(0, pageSize));
    }, [paidRecords]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;

        const sortedData = [...paidRecords].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setPaidRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, paidRecords, sortStatus]);

    useEffect(() => {
        const filteredData = paidRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setPaidRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, paidRecords, sortStatus]);
    useEffect(() => {
        const filteredData = paidRecords.filter((item) => Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase())));

        const sortedData = [...filteredData].sort((a, b) =>
            sortStatus.direction === 'asc'
                ? new Date(a[sortStatus.columnAccessor]).getTime() - new Date(b[sortStatus.columnAccessor]).getTime()
                : new Date(b[sortStatus.columnAccessor]).getTime() - new Date(a[sortStatus.columnAccessor]).getTime()
        );

        setPaidRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [search, paidRecords, sortStatus]);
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

        if (dateTimeRegex.test(`${inputFormattedDate} - ${inputFormattedTime}`)) {
            return `${inputFormattedDate} | ${inputFormattedTime}`;
        }
        const [datePart, timePart] = dateString.split(' ');

        if (dateRegex.test(formattedDate)) {
            if (timePart && timeRegex.test(formattedTime)) {
                return `${formattedDate} | ${formattedTime}`;
            } else {
                return `${formattedDate}| ${formattedTime}`;
            }
        }
        return `${formattedDate} | ${formattedTime}`;
    };
    const handleClick = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Admin/Hotel/view/${rowData.id}`, { state: { rowData } });
        const url = `/Admin/Hotel/view/${rowData.id}`;
        window.open(url, '_blank');
    };
    const handleActionClick = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Admin/Hotel/view/${rowData.id}`, { state: { rowData } });
        const url = `/Admin/Hotel/view/${rowData.id}`;
        window.open(url, '_blank');
    };
    const handleOnClick = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Admin/Hotel/view/${rowData.id}`, { state: { rowData } });
        const url = `/Admin/Hotel/view/${rowData.id}`;
        window.open(url, '_blank');
    };
    const handleONNClick = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Admin/Hotel/view/${rowData.id}`, { state: { rowData } });
        const url = `/Admin/Hotel/view/${rowData.id}`;
        window.open(url, '_blank');
    };
    const handleUnbilledClick = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Admin/Hotel/view/${rowData.id}`, { state: { rowData } });
        const url = `/Admin/Hotel/view/${rowData.id}`;
        window.open(url, '_blank');
    };
    const handlePendingClick = (rowData: RowData, index: number, id: any) => {
        // navigate(`/Admin/Hotel/view/${rowData.id}`, { state: { rowData, index, id } });
        const url = `/Admin/Hotel/view/${rowData.id}`;
        window.open(url, '_blank');
    };
    const handleClearClick = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Admin/Hotel/view/${rowData.id}`, { state: { rowData } });
        const url = `/Admin/Hotel/view/${rowData.id}`;
        window.open(url, '_blank');
    };
    const handleUnderClick = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Admin/Hotel/view/${rowData.id}`, { state: { rowData } });
        const url = `/Admin/Hotel/view/${rowData.id}`;
        window.open(url, '_blank');
    };
    const handleUnpaidClick = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Admin/Hotel/view/${rowData.id}`, { state: { rowData } });
        const url = `/Admin/Hotel/view/${rowData.id}`;
        window.open(url, '_blank');
    };
    const handlePaidClick = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Admin/Hotel/view/${rowData.id}`, { state: { rowData } });
        const url = `/Admin/Hotel/view/${rowData.id}`;
        window.open(url, '_blank');
    };

    const handleSearch = () => {
        const { reference_no3, prn_no2, date3, spoc_name3, city2 } = InputValues;
        if (!reference_no3 && !date3 && !spoc_name3 && !city2 && !prn_no2) {
            Swal.fire({
                title: 'Field Required',
                text: 'Please fill in at least one field to proceed.',
                customClass: 'sweet-alerts',
                confirmButtonText: 'OK',
            });
            return; // Stop further execution
        }

        // Navigate if at least one field is filled
        navigate(`/admin/hotel/SearchHotel`, { state: { InputValues } });
    };

    const handleAccept = async (rowData: RowData) => {
        const { reference_no: referenceNo, invoice_id: invoiceId } = rowData;
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('invoice_id', invoiceId);

                const confirmation = await Swal.fire({
                    title: 'Approve Booking',
                    // text: 'Are you sure you want to approve this taxi booking?',
                    html: `<span style="color: green;">Are you sure you want to approve this hotel invoice?</span><br/><span style="color:blue;">Booking ID: ${referenceNo}</span>`,
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    setLoading2(true);
                    const response = await fetch(`${API_BASE_URL}/hotels/adminClearHotelInvoice`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });
                    const data = await response.json();
                    setLoading2(false);
                    if (response.ok && data.success === '1') {
                        Swal.fire({
                            title: 'Booking Approved',
                            html: `<span style="color: green;">The booking has been successfully approved</span><br/><span style="color:blue;">Booking ID: ${referenceNo}</span>`,

                            icon: 'success',
                            customClass: 'sweet-alerts',
                        });

                        setVisibleButtons((prevState) => ({
                            ...prevState,
                            [referenceNo]: true,
                        }));

                        // Optionally, update comments or other UI elements
                    } else {
                        Swal.fire('Error!', 'There was an error approving the booking.', 'error');
                    }
                }
            }
        } catch (error) {
            // console.error('Error fetching additional data:', error);
        }
    };

    const replaceBrTag = (text: any) => {
        if (!text) return ''; // Return empty string if text is null or undefined
        return String(text).replace(/,/g, '<br/>');
    };
    const [modal5, setModal5] = useState(false);
    const [selectedRowData, setSelectedRowData] = useState<RowData | null>(null);
    const handleReject = (rowData: RowData) => {
        setSelectedRowData(rowData); // Store the rowData in state
        setModal5(true); // Open the modal
    };

    const Reject = async (rowData: any) => {
        const { reference_no: referenceNo, invoice_id: invoiceId } = rowData;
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
                const rejected_by = 'Admin';
                formData.append('access_token', access_token);
                formData.append('invoice_id', invoiceId);
                formData.append('rejected_by', rejected_by);
                formData.append('comment', InputValues.Comment);
                // console.log(formData.toString());
                const confirmation = await Swal.fire({
                    title: 'Reject Booking',
                    html: `<span style="color: red;">Are you sure you want to reject this hotel invoice?</span><br/><strong>Booking ID: ${referenceNo}</strong>`,
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    setLoading3(true);
                    const response = await fetch(`${API_BASE_URL}/hotels/adminCommentHotelInvoice`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();
                    setLoading3(false);
                    if (response.ok && data.success === '1') {
                        Swal.fire({
                            title: 'Booking Rejected',
                            html: `<span style="color: red;">The booking has been successfully rejected</span><br/><strong>Booking ID: ${referenceNo}</strong>`,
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
                        setModal5(false);
                        const message = data.response.Message;
                        // window.location.reload(); // Reload page upon successful rejection
                    } else {
                        const errorMessage = data.error;
                        alert(errorMessage);
                    }
                }
            }
        } catch (error) {
            // console.error('Error during rejection process:', error);
        }
    };

    //Approve on behalf of approver
    const [BookingId, setBookingId] = useState<RowData | null>(null);
    const handleapprove = (rowData: RowData) => {
        setBookingId(rowData);
        setModal4(true);
    };
    const Approve = async (rowData: RowData) => {
        const { reference_no: referenceNo, id: bookingid } = rowData;
        if (!InputValues.admin_approver_reason.trim()) {
            Swal.fire({
                // title: 'Error',
                title: 'aprrove reason is required',
                confirmButtonColor: '#d33',
                // icon: 'error',
                customClass: 'sweet-alerts',
            });
            return; // Exit if the comment is empty
        }
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('booking_id', bookingid);
                formData.append('admin_approver_reason', InputValues.admin_approver_reason);
                const confirmation = await Swal.fire({
                    title: 'Approve Booking',
                    // text: 'Are you sure you want to approve this taxi booking?',
                    html: `<span style="color: green;">Are you sure you want to approve this hotel booking on behalf of approver?</span><br/><span style="color:blue;">Booking ID: ${referenceNo}</span>`,
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });
                setModal4(false);
                if (confirmation.isConfirmed) {
                    setLoading2(true);
                    const response = await fetch(`${API_BASE_URL}/hotels/acceptAuthAdminHotelBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });
                    const data = await response.json();
                    setLoading2(false);
                    if (response.ok && data.success === '1') {
                        Swal.fire({
                            title: 'Booking Approved',
                            html: `<span style="color: green;">The booking has been successfully approved</span><br/><span style="color:blue;">Booking ID: ${referenceNo}</span>`,

                            icon: 'success',
                            customClass: 'sweet-alerts',
                        }).then((result) => {
                            if (result.isConfirmed) {
                                window.location.reload(); // Reload the page after the user clicks "OK"
                            }
                        });
                        setModal4(false);
                        setVisibleButtons((prevState) => ({
                            ...prevState,
                            [referenceNo]: true,
                        }));

                        // Optionally, update comments or other UI elements
                    } else {
                        Swal.fire('Error!', 'There was an error approving the booking.', 'error');
                    }
                }
            }
        } catch (error) {
            setLoading2(false);
            // console.error('Error fetching additional data:', error);
        }
    };

    const [RejectRowData, setRejectRowData] = useState<RowData | null>(null);
    const handleAdminReject = (rowData: RowData) => {
        setRejectRowData(rowData); // Store the rowData in state
        setCancelPreview(true); // Open the modal
    };
    //canncel Booking
    const [cancelledIds, setCancelledIds] = useState<string[]>([]);

    const AdminReject = async (rowData: any) => {
        const { reference_no: referenceNo } = rowData;
        if (!InputValues.reason_cancel.trim()) {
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
                // formData.append('send_sms', send_sms);
                // formData.append('send_email', send_email);
                formData.append('reason_cancel', InputValues.reason_cancel);

                // Show confirmation dialog
                const confirmation = await Swal.fire({
                    title: 'Reject Booking',
                    html: `<span style="color: red;">Are you sure you want to reject this hotel booking?</span><br/><strong>Booking ID: ${reference_no}</strong>`,
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes, Reject it!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    setLoading3(true);
                    // Proceed with cancellation

                    const response = await fetch(`${API_BASE_URL}/hotels/rejectAuthAdminHotelBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();
                    setLoading3(false);

                    // console.log(data);
                    if (response.ok && data.success == '1') {
                        setCancelPreview(false);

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
                            location.reload(); // Reload the page after clicking OK
                        });
                        // Update UI to reflect cancellation
                        setCancelledIds((prevIds) => [...prevIds, id]);
                    } else {
                        // Handle error or display error message
                        Swal.fire({
                            title: 'Time Limit Exceeded',

                            text: 'You can no longer reject the booking as the time limit has passed..',
                            icon: 'error',
                            customClass: 'sweet-alerts',
                        });
                    }
                }
            }
        } catch (error) {
            setLoading3(false);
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

    const handleClear = () => {
        setModal5(false);
        setModal1(false);
        setModal4(false);
        setModal3(false);
        setModal2(false);
        setCancelPreview(false);
        setInputValues({
            fromdate: '',
            todate: '',
            fromdate1: '',
            todate1: '',
            bookingtype: '',
            people_id: '',
            Assessment_code: '',
            Data: '',
            Data1: '',
            Comment: '',
            reference_no3: '',
            // pickup_location2: string;
            // pickup_datetime2: string;
            spoc_name3: '',
            admin_approver_reason: '',
            prn_no2: '',
            city2: '',
            date3: '',
            reason_cancel: '',
            AssCode: '',
            people_id1: '',
            spoc_id: '',
            spoc_id1: '',
        });
    };
    const handleDownload = (value: any) => {
        const newDownloadValue = value; // Update with your desired value
        setdownload(newDownloadValue);
        // console.log(`Download parameter set to: ${newDownloadValue}`);
    };
    const capitalizeFirstLetter = (text: string | null | undefined) => {
        if (!text) return 'NA'; // Handle null/undefined cases
        return text.charAt(0).toUpperCase() + text.slice(1);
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
            {(loading2 || loading3) && (
                <div className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-white bg-opacity-70">
                    <div className="theme loader mb-4">
                        <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                    </div>
                    <p className="text-md theme-text font-semibold">{loading2 ? 'Approving your booking, please wait...' : 'Rejecting your booking, please wait...'}</p>
                </div>
            )}

            <div className="mb-5">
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
                                            <div className="text-sm font-bold">Approving Reason</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => handleClear()}>
                                                <IconX />
                                            </button>
                                        </div>

                                        <div className="p-5">
                                            <div className="flex sm:flex-row flex-col">
                                                <label htmlFor="horizontalAssessmentCode" className="mb-0 sm:w-1/2 sm:ltr:mr-2 rtl:ml-2">
                                                    Reason<span className="text-red-500">*</span>
                                                </label>
                                                <textarea
                                                    id="horizontalAssessmentCode"
                                                    // type="text"
                                                    placeholder="Enter reason for approval"
                                                    value={InputValues.admin_approver_reason}
                                                    onChange={(e) => handleInputChange('admin_approver_reason', e.target.value)}
                                                    className="textarea"
                                                    required
                                                />
                                            </div>

                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-danger danger test2" onClick={() => handleClear()}>
                                                    Cancel
                                                </button>
                                                <button
                                                    type="submit"
                                                    className="btn btn-success success test2 ltr:ml-4 rtl:mr-4"
                                                    onClick={() => {
                                                        if (BookingId) {
                                                            Approve(BookingId);
                                                        }
                                                    }}
                                                >
                                                    Approve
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
                                                <button type="button" className="btn btn-danger danger test2" onClick={() => handleClear()}>
                                                    Close
                                                </button>
                                                <button type="submit" className="btn btn-primary details-button test2 ltr:ml-4 rtl:mr-4" onClick={() => Reject(selectedRowData)}>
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
                                            <div className="text-sm font-bold">Download Report</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={handleClear}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-5">
                                            <form className="space-y-2 center" onSubmit={handleDownloadClick}>
                                                <div className="flex flex-row items-center w-full gap-6 sm:gap-4">
                                                    <label htmlFor="horizontalAssessmentCode" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        From Date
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
                                                <div className="flex flex-row items-center w-full gap-6 sm:gap-4">
                                                    <label htmlFor="horizontalAssessmentCode" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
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
                                                <div className="flex flex-row items-center w-full gap-6 sm:gap-4">
                                                    <label htmlFor="horizontalAssessmentCode" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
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
                                                <div className="flex flex-row items-center w-full gap-6 sm:gap-4 employees">
                                                    <label htmlFor="horizontalAssessmentCode" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Select Employee
                                                    </label>

                                                    <Select
                                                        id="horizontalSpocid"
                                                        className="Select input"
                                                        options={EmployeeOptions} // Use `options` for react-select
                                                        onChange={(selectedOption: any) => handleInputChange('id', selectedOption ? selectedOption.value : InputValues.people_id)}
                                                        isClearable // For react-select, use `isClearable`
                                                        // required
                                                    />
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-6 sm:gap-4  ">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Select Spoc
                                                    </label>
                                                    <Select
                                                        id="horizontalSpocid"
                                                        className="Select input"
                                                        options={spocOptions}
                                                        onChange={(selectedOption: any) => handleInputChange('spoc_id', selectedOption?.value || InputValues.spoc_id)}
                                                        // value={spocOptions.find((option) => option.value.toString() === InputValues.spoc_name)}
                                                        menuPlacement="auto"
                                                        isClearable
                                                        // required
                                                    />
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalAssessmentCode" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Project code
                                                    </label>
                                                    <input
                                                        id="ctnSelect1"
                                                        type="text"
                                                        className="form-input text-white-dark"
                                                        placeholder="Enter Project Code"
                                                        value={InputValues.AssCode}
                                                        onChange={(e) => handleInputChange('AssCode', e.target.value)}
                                                    />
                                                </div>

                                                {error && <div className="text-red-500">{error}</div>}
                                                <div className="mt-8 flex items-center justify-end">
                                                    <button type="button" className="btn btn-danger danger test2" onClick={handleClear}>
                                                        Close
                                                    </button>
                                                    <button type="submit" className="btn btn-primary button_color test2 ltr:ml-4 rtl:mr-4">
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
            <div className="">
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
                                            <div className="text-sm font-bold">Search Hotel Booking</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={handleClear}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-5 pt-0">
                                            <div className="mb-2 space-y-5 ml-2 item-center ">
                                                <h1 style={{ fontSize: '11px', color: 'blue' }}>Please search using one parameter</h1>
                                            </div>
                                            <form className="space-y-5 ml-2 item-center">
                                                <div className="flex sm:flex-row flex-col">
                                                    <label htmlFor="hotelbooking" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Booking ID
                                                    </label>
                                                    <input
                                                        id="hotelbooking"
                                                        type="text"
                                                        placeholder="Booking ID "
                                                        className="form-input text-white-dark"
                                                        value={InputValues.reference_no3}
                                                        onChange={(e) => handleInputChange('reference_no3', e.target.value)}
                                                    />
                                                </div>

                                                <div className="flex sm:flex-row flex-col">
                                                    <label htmlFor="hotelcity" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        City
                                                    </label>
                                                    <input
                                                        id="hotelcity"
                                                        type="text"
                                                        placeholder="City Name"
                                                        className="form-input text-white-dark"
                                                        value={InputValues.city2}
                                                        onChange={(e) => handleInputChange('city2', e.target.value)}
                                                    />
                                                </div>
                                                <div className="flex sm:flex-row flex-col">
                                                    <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Check-In Date
                                                    </label>
                                                    <Flatpickr
                                                        data-enable-time
                                                        options={{
                                                            enableTime: false, // Disable time selection
                                                            dateFormat: 'd-m-Y', // Show as DD-MM-YYYY
                                                            position: isRtl ? 'auto right' : 'auto left',
                                                        }}
                                                        value={InputValues.date3 ? new Date(InputValues.date3) : ''} // Ensure value is a valid Date or an empty string
                                                        onChange={(date: Date[]) => {
                                                            // Format the date as 'YYYY-MM-DD' and update the state
                                                            const formattedDate = format(date[0], 'yyyy-MM-dd'); // Convert to 'YYYY-MM-DD'
                                                            handleInputChange('date3', formattedDate); // Pass the formatted date to the handler
                                                        }}
                                                        placeholder="dd-mm-yyyy"
                                                        className="form-input text-white-dark"
                                                    />
                                                </div>

                                                <div className="flex sm:flex-row flex-col">
                                                    <label htmlFor="hotelspoc" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        SPOC Name
                                                    </label>
                                                    <input
                                                        id="horizontalPassword"
                                                        type="text"
                                                        placeholder="Spoc Name"
                                                        className="form-input text-white-dark"
                                                        value={InputValues.spoc_name3}
                                                        onChange={(e) => handleInputChange('spoc_name3', e.target.value)}
                                                    />
                                                    {/* <select
                                            id="hotelspoc"
                                            className="form-select text-white-dark"
                                            value={inputValues.spoc_name3}
                                            onChange={(e) => handleInputChange('spoc_name3', e.target.value)}
                                            required
                                        >
                                            <option value="">Select</option>
                                            {spoc.length > 0 &&
                                                spoc.map((Spoc) => (
                                                    <option key={Spoc.id} value={Spoc.id}>
                                                        {Spoc.user_name}
                                                    </option>
                                                ))}
                                        </select> */}
                                                </div>
                                                <div className="button-center mt-5">
                                                    <button type="button" className="btn btn-primary mb-2 ml-2 mt-2 details-button" onClick={handleSearch}>
                                                        Search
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
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-md overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                            <div className="text-sm font-bold">Reason</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => handleClear()}>
                                                <IconX />
                                            </button>
                                        </div>

                                        <div className="p-5">
                                            <div className="flex sm:flex-row flex-col">
                                                <label htmlFor="horizontalAssessmentCode" className="mb-0 sm:w-1/2 sm:ltr:mr-2 rtl:ml-2">
                                                    Rejection Reason<span className="text-red-500">*</span>
                                                </label>
                                                <textarea
                                                    id="horizontalAssessmentCode"
                                                    // type="text"
                                                    placeholder="Enter reason for rejection"
                                                    value={InputValues.reason_cancel}
                                                    onChange={(e) => handleInputChange('reason_cancel', e.target.value)}
                                                    className="textarea"
                                                    required
                                                />
                                            </div>

                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-danger danger test2" onClick={() => handleClear()}>
                                                    Close
                                                </button>
                                                <button type="submit" className="btn btn-primary test2  details-button  ltr:ml-4 rtl:mr-4" onClick={() => AdminReject(RejectRowData)}>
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
                    <Dialog as="div" open={modal3} onClose={() => setModal3(true)}>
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
                                            <div className="text-sm font-bold">Download Report</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={handleClear}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-5">
                                            <form className="space-y-2 center" onSubmit={handleDownloadClick2}>
                                                <div className="flex flex-row items-center w-full gap-6 sm:gap-4">
                                                    <label htmlFor="horizontalAssessmentCode" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        From Date
                                                    </label>
                                                    <input
                                                        id="horizontalAssessmentCode"
                                                        type="date"
                                                        value={InputValues.fromdate1}
                                                        onChange={(e) => handleInputChange('fromdate1', e.target.value)}
                                                        className="form-input"
                                                        required
                                                    />
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-6 sm:gap-4">
                                                    <label htmlFor="horizontalAssessmentCode" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        To Date
                                                    </label>
                                                    <input
                                                        id="horizontalCode_desc"
                                                        type="date"
                                                        className="form-input"
                                                        value={InputValues.todate1}
                                                        onChange={(e) => handleInputChange('todate1', e.target.value)}
                                                        min={minDate}
                                                        required
                                                    />
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-6 sm:gap-4">
                                                    <label htmlFor="horizontalAssessmentCode" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Select Date
                                                    </label>
                                                    <select
                                                        id="ctnSelect1"
                                                        className="form-select text-white-dark"
                                                        value={InputValues.Data1}
                                                        onChange={(e) => handleInputChange('Data1', e.target.value)}
                                                        required
                                                    >
                                                        <option value="">--Select By--</option>
                                                        <option value="booking_date">Booking Date</option>
                                                        <option value="service_date">Service Date</option>
                                                    </select>
                                                </div>

                                                <div className="flex flex-row items-center w-full gap-6 sm:gap-4 employees">
                                                    <label htmlFor="horizontalAssessmentCode" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Select Employee
                                                    </label>

                                                    <Select
                                                        id="horizontalSpocid"
                                                        className="Select input"
                                                        options={EmployeeOptions} // Use `options` for react-select
                                                        onChange={(selectedOption: any) => handleInputChange('people_id`', selectedOption ? selectedOption.value : InputValues.people_id1)}
                                                        isClearable // For react-select, use `isClearable`
                                                        // required
                                                    />
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-6 sm:gap-4  ">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Select Spoc
                                                    </label>
                                                    <Select
                                                        id="horizontalSpocid"
                                                        className="Select input"
                                                        options={spocOptions}
                                                        onChange={(selectedOption: any) => handleInputChange('spoc_id1', selectedOption?.value || InputValues.spoc_id1)}
                                                        // value={spocOptions.find((option) => option.value.toString() === InputValues.spoc_name)}
                                                        menuPlacement="auto"
                                                        isClearable
                                                        // required
                                                    />
                                                </div>

                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalAssessmentCode" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Project code
                                                    </label>
                                                    <input
                                                        id="ctnSelect1"
                                                        type="text"
                                                        className="form-input text-white-dark"
                                                        placeholder="Enter Project Code"
                                                        value={InputValues.AssCode}
                                                        onChange={(e) => handleInputChange('AssCode', e.target.value)}
                                                    />
                                                </div>

                                                {error && <div className="text-red-500">{error}</div>}
                                                <div className="mt-8 flex items-center justify-end">
                                                    <button type="button" className="btn btn-danger danger test2" onClick={handleClear}>
                                                        Close
                                                    </button>
                                                    <button type="submit" className="btn btn-primary button_color test2 ltr:ml-4 rtl:mr-4">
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
                <div className="flex  flex-col mb-5 gap-5 mt-6">
                    <div className="ltr:ml-auto rtl:mr-auto grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2">
                        {download === '2' ? (
                            <>
                                {/* {admin_id == '89'? ( */}
                                <button
                                    type="submit"
                                    className="btn btn-success test2 button_color custom-size-btn"
                                    onClick={() => setModal3(true)}
                                    disabled={buttonDisabled} // Disable button based on state
                                >
                                    Download&nbsp;Invoice&nbsp;Report
                                </button>
                                {/* ):(
              <form onSubmit={handleDownloadClick2}>
                <button
                  type="submit"
                  className="btn btn-success test2 button_color custom-size-btn"
                  disabled={buttonDisabled} // Disable button based on state
                >
                  Download&nbsp;Invoice&nbsp;Report
                </button>
              </form>
              )} */}
                            </>
                        ) : (
                            <button className="btn btn-success test2 button_color custom-size-btn" onClick={() => setModal1(true)}>
                                Download&nbsp;Booking&nbsp;Report
                            </button>
                        )}

                        <button className="btn btn-dark test2 btn-sm custom-size-btn" onClick={() => setModal2(true)}>
                            Advance Search
                        </button>
                    </div>
                </div>

                {/* <h5 className="font-semibold text-xs dark:text-white-light">Taxi</h5> */}
                <Tab.Group>
                    <Tab.List className="mt-3 flex flex-wrap justify-center border-b border-white-light dark:border-[#191e3a]">
                        <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                    className={`relative font-bold   px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                        ${
                                                            selected
                                                                ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                                : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                        }`}
                                    onClick={() => {
                                        handleDownload('1');
                                    }}
                                >
                                    Hotel Bookings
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
                                    onClick={() => {
                                        handleDownload('2');
                                    }}
                                >
                                    Hotel Invoices
                                    {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                </button>
                            )}
                        </Tab>
                    </Tab.List>
                    <Tab.Panels>
                        <Tab.Panel>
                            <Tab.Group>
                                <Tab.List className="mt-3 flex gap-1 border-b border-white-light dark:border-[#191e3a]">
                                    <Tab as={Fragment}>
                                        {({ selected }) => (
                                            <button
                                                className={`relative font-bold text-xs  px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                        ${
                                                            selected
                                                                ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                                : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                        }`}
                                                onClick={() => {
                                                    handleDownload('1');
                                                }}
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
                                                onClick={() => {
                                                    handleDownload('2');
                                                }}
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
                                                        <button className="btn btn-success button_color test2 mr-2" onClick={() => setModal1(true)}>
                                                            Download&nbsp;Booking&nbsp;Report
                                                        </button>
                                                    </div> */}

                                                <input type="text" className="form-input shadow search-width" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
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
                                                    records={unassignedRecordsData}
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
                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleClick(rowData)}>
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
                                                                // const spocname = () => {
                                                                //     if (row.created_type == 'spoc' || row.created_type == 'Spoc') {
                                                                //         return <span>{row.user_name}</span>;
                                                                //     } else {
                                                                //         return <span>NA</span>;
                                                                //     }
                                                                // };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Spoc Name</span>
                                                                            <span className="data">{row.user_name}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.user_name; // or return an empty string, or a different JSX element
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
                                                            accessor: 'status_company',
                                                            title: 'Client Approval Status',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const ClientStatus = () => {
                                                                    if (row.status_company === 'Approved' || row.status_company == 'TBA | Approved') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'green' }}>{row.status_company} </span>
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
                                                        ...(has_admin_approve == '1'
                                                            ? [
                                                                  {
                                                                      accessor: 'Approve',
                                                                      title: 'Approve On Behalf of Approver',
                                                                      sortable: false,
                                                                      render: (rowData: any) => {
                                                                          const isMobileView = window.innerWidth <= 768;
                                                                          const approvebutton = (rowData: RowData) => {
                                                                              const isJourney = rowData.journey_id;
                                                                              if (isJourney !== '0') {
                                                                                  return (
                                                                                      <div className="text-green-500" style={{ fontSize: '11px' }}>
                                                                                          Approve from Trip Bookings
                                                                                      </div>
                                                                                  );
                                                                              }
                                                                              if (rowData.status_company == 'Pending | Approver' && isJourney == '0') {
                                                                                  return (
                                                                                      <button className="btn btn-success datatable-icon success" onClick={() => handleapprove(rowData)}>
                                                                                          {' '}
                                                                                          Approve{' '}
                                                                                      </button>
                                                                                  );
                                                                              }
                                                                          };
                                                                          if (isMobileView) {
                                                                              return (
                                                                                  <div className="table-row">
                                                                                      <span className="label">Approve On Behalf of Approver</span>
                                                                                      <span className="data ">{approvebutton(rowData)}</span>
                                                                                  </div>
                                                                              );
                                                                          } else {
                                                                              return (
                                                                                  <div>
                                                                                      <center>{approvebutton(rowData)}</center>
                                                                                  </div>
                                                                              );
                                                                          }
                                                                      },
                                                                  },
                                                                  {
                                                                      accessor: 'Reject_booking',
                                                                      title: 'Reject On Behalf of Approver',
                                                                      sortable: false,
                                                                      render: (rowData: any) => {
                                                                          const isMobileView = window.innerWidth <= 768;
                                                                          const Rejectbooking = () => {
                                                                              const id = rowData.id;
                                                                              const isCancelled = cancelledIds.includes(id);
                                                                              const { journey_id } = rowData;
                                                                              if (journey_id !== '0') {
                                                                                  return (
                                                                                      <div className="text-red-500" style={{ fontSize: '11px' }}>
                                                                                          Reject from Trip Bookings
                                                                                      </div>
                                                                                  );
                                                                              }
                                                                              if (rowData.status_taxivaxi === 'Accepted') {
                                                                                  return null; // Hide the Cancel button
                                                                              }
                                                                              return isCancelled ? (
                                                                                  <p style={{ color: 'red' }}>Rejected</p>
                                                                              ) : (
                                                                                  <button className="btn btn-danger datatable-icon danger" onClick={() => handleAdminReject(rowData)}>
                                                                                      Reject
                                                                                  </button>
                                                                              );
                                                                          };
                                                                          if (isMobileView) {
                                                                              return (
                                                                                  <div className="table-row">
                                                                                      <span className="label">Reject On Behalf of Approver</span>
                                                                                      <span className="data">{Rejectbooking()}</span>
                                                                                  </div>
                                                                              );
                                                                          } else {
                                                                              return Rejectbooking(); // or return an empty string, or a different JSX element
                                                                          }
                                                                      },
                                                                  },
                                                              ]
                                                            : []),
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
                                                                                    onClick={() => handleClick(rowData)}
                                                                                >
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button className="btn btn-primary  details-button" style={{ backgroundColor: '#785eff' }} onClick={() => handleClick(rowData)}>
                                                                            Details
                                                                        </button>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                    ]}
                                                    totalRecords={unassignedRecords.length}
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
                                                        <button className="btn btn-success button_color test2 mr-2" onClick={() => setModal1(true)}>
                                                            Download&nbsp;Booking&nbsp;Report
                                                        </button>
                                                    </div> */}

                                                <input type="text" className="form-input shadow search-width" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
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
                                                    records={assignedRecordsData}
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
                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleClick(rowData)}>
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
                                                                // const spocname = () => {
                                                                //     if (row.created_type == 'spoc' || row.created_type == 'Spoc') {
                                                                //         return <span>{row.user_name}</span>;
                                                                //     } else {
                                                                //         return <span>NA</span>;
                                                                //     }
                                                                // };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Spoc Name</span>
                                                                            <span className="data">{row.user_name}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.user_name; // or return an empty string, or a different JSX element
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
                                                            title: 'Booking Date |Time',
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
                                                        { accessor: 'days', title: 'Room Night', sortable: true },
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
                                                                                    onClick={() => handleActionClick(rowData)}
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
                                                                            onClick={() => handleActionClick(rowData)}
                                                                        >
                                                                            Details
                                                                        </button>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                    ]}
                                                    totalRecords={assignedRecords.length}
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
                                                        <button className="btn btn-success  button_color test2 mr-2" onClick={() => setModal1(true)}>
                                                            Download&nbsp;Booking&nbsp;Report
                                                        </button>
                                                    </div> */}

                                                <input type="text" className="form-input shadow search-width" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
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
                                                    records={archivedRecordsData}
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
                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleClick(rowData)}>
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
                                                                // const spocname = () => {
                                                                //     if (row.created_type == 'spoc' || row.created_type == 'Spoc') {
                                                                //         return <span>{row.user_name}</span>;
                                                                //     } else {
                                                                //         return <span>NA</span>;
                                                                //     }
                                                                // };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Spoc Name</span>
                                                                            <span className="data">{row.user_name}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.user_name; // or return an empty string, or a different JSX element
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
                                                        // { accessor: 'room_type_name', title: 'Room Type', sortable: true, render: (row) => {
                                                        //     const isMobileView = window.innerWidth <= 768;
                                                        //     if (isMobileView) {
                                                        //       return (
                                                        //         <div className="table-row">
                                                        //           <span className="label">Room Type</span>
                                                        //           <span className="data">{row.room_type_name}</span>
                                                        //         </div>
                                                        //       );
                                                        //     } else {
                                                        //       return row.room_type_name; // or return an empty string, or a different JSX element
                                                        //     }
                                                        //   }, },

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
                                                                                    {rowData.taxi_accept_time === '0000-00-00 00:00:00' ||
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
                                                                                    onClick={() => handleOnClick(rowData)}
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
                                                                            onClick={() => handleOnClick(rowData)}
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
                                    </Tab.Panel>
                                    <Tab.Panel>
                                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                            <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                                                {/* <div>
                                                        <button className="btn btn-success button_color test2 mr-2" onClick={() => setModal1(true)}>
                                                            Download&nbsp;Booking&nbsp;Report
                                                        </button>
                                                    </div> */}

                                                <input type="text" className="form-input shadow search-width" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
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
                                                    records={rejectedRecordsData}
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
                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleClick(rowData)}>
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
                                                                // const spocname = () => {
                                                                //     if (row.created_type == 'spoc' || row.created_type == 'Spoc') {
                                                                //         return <span>{row.user_name}</span>;
                                                                //     } else {
                                                                //         return <span>NA</span>;
                                                                //     }
                                                                // };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Spoc Name</span>
                                                                            <span className="data">{row.user_name}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.user_name; // or return an empty string, or a different JSX element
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
                                                        // { accessor: 'room_type_name', title: 'Room Type', sortable: true , render: (row) => {
                                                        //     const isMobileView = window.innerWidth <= 768;
                                                        //     if (isMobileView) {
                                                        //       return (
                                                        //         <div className="table-row">
                                                        //           <span className="label">Room Type</span>
                                                        //           <span className="data">{row.room_type_name}</span>
                                                        //         </div>
                                                        //       );
                                                        //     } else {
                                                        //       return row.room_type_name; // or return an empty string, or a different JSX element
                                                        //     }
                                                        //   },},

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
                                                                    } else if (
                                                                        row.status_company === 'Rejected | Approver' ||
                                                                        row.status_company == 'TBA | Rejected | Approver' ||
                                                                        row.status_company === 'TBA | Cancelled | SPOC'
                                                                    ) {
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
                                                                                <p>({formatDate(row.employee_cancel_date)})</p>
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
                                                                                    onClick={() => handleONNClick(rowData)}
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
                                                                            onClick={() => handleONNClick(rowData)}
                                                                        >
                                                                            Details
                                                                        </button>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                    ]}
                                                    totalRecords={rejectedRecords.length}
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
                                                <input type="text" className="form-input shadow search-width" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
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
                                                    records={unbilledRecordsData}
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
                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleClick(rowData)}>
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
                                                                // const spocname = () => {
                                                                //     if (row.created_type == 'spoc' || row.created_type == 'Spoc') {
                                                                //         return <span>{row.user_name}</span>;
                                                                //     } else {
                                                                //         return <span>NA</span>;
                                                                //     }
                                                                // };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Spoc Name</span>
                                                                            <span className="data">{row.user_name}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.user_name; // or return an empty string, or a different JSX element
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
                                                                                    onClick={() => handleUnbilledClick(rowData)}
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
                                                                            onClick={() => handleUnbilledClick(rowData)}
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
                                                    totalRecords={unbilledRecords.length}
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
                                                <input type="text" className="form-input shadow search-width" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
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
                                                    records={pendingRecordsData}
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
                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleClick(rowData)}>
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
                                                                // const spocname = () => {
                                                                //     if (row.created_type == 'spoc' || row.created_type == 'Spoc') {
                                                                //         return <span>{row.user_name}</span>;
                                                                //     } else {
                                                                //         return <span>NA</span>;
                                                                //     }
                                                                // };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Spoc Name</span>
                                                                            <span className="data">{row.user_name}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.user_name; // or return an empty string, or a different JSX element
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
                                                                                        <button className="btn btn-success datatable-icon success" onClick={() => handleAccept(rowData)}>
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
                                                                                <button className="btn btn-success success" onClick={() => handleAccept(rowData)}>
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
                                                                                    onClick={() => handleReject(rowData)} // Pass rowData to handleReject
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
                                                                                onClick={() => handleReject(rowData)} // Pass rowData to handleReject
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
                                                                                    onClick={() => handlePendingClick(rowData, index, id)} // Pass the index and id here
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
                                                                            onClick={() => handlePendingClick(rowData, index, id)} // Pass the index and id here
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
                                                    totalRecords={pendingRecords.length}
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
                                                <input type="text" className="form-input shadow search-width" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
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
                                                    records={ClearedRecordsData}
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
                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleClick(rowData)}>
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
                                                                // const spocname = () => {
                                                                //     if (row.created_type == 'spoc' || row.created_type == 'Spoc') {
                                                                //         return <span>{row.user_name}</span>;
                                                                //     } else {
                                                                //         return <span>NA</span>;
                                                                //     }
                                                                // };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Spoc Name</span>
                                                                            <span className="data">{row.user_name}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.user_name; // or return an empty string, or a different JSX element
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
                                                                                    onClick={() => handleClearClick(rowData)}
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
                                                                            onClick={() => handleClearClick(rowData)}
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
                                                    totalRecords={clearedRecords.length}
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
                                                <input type="text" className="form-input shadow search-width" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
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
                                                    records={CorreactionRecordsData}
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
                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleClick(rowData)}>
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
                                                            title: 'Spoc Name',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                // const spocname = () => {
                                                                //     if (row.created_type == 'spoc' || row.created_type == 'Spoc') {
                                                                //         return <span>{row.user_name}</span>;
                                                                //     } else {
                                                                //         return <span>NA</span>;
                                                                //     }
                                                                // };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Spoc Name</span>
                                                                            <span className="data">{row.user_name}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.user_name; // or return an empty string, or a different JSX element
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
                                                                                    onClick={() => handleUnderClick(rowData)}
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
                                                                            onClick={() => handleUnderClick(rowData)}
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
                                                    totalRecords={correactionRecords.length}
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
                                                <input type="text" className="form-input shadow search-width" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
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
                                                    records={unpaidRecordsData}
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
                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleClick(rowData)}>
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
                                                            accessor: ' ',
                                                            title: 'Bill ID | Date',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Bill ID | Date</span>
                                                                            <span className="data">
                                                                                {rowData.bill_reference_no}|<br />
                                                                                {rowData.bill_date === '0000-00-00 00:00:00' || rowData.bill_date === 'NA' || rowData.bill_date === null
                                                                                    ? 'NA'
                                                                                    : formatDate(rowData.bill_date)}
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span>
                                                                            {rowData.bill_reference_no}|<br />
                                                                            {rowData.bill_date === '0000-00-00 00:00:00' || rowData.bill_date === 'NA' || rowData.bill_date === null
                                                                                ? 'NA'
                                                                                : formatDate(rowData.bill_date)}
                                                                        </span>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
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
                                                            title: 'Spoc Name',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                // const spocname = () => {
                                                                //     if (row.created_type == 'spoc' || row.created_type == 'Spoc') {
                                                                //         return <span>{row.user_name}</span>;
                                                                //     } else {
                                                                //         return <span>NA</span>;
                                                                //     }
                                                                // };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Spoc Name</span>
                                                                            <span className="data">{row.user_name}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.user_name; // or return an empty string, or a different JSX element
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
                                                        { accessor: 'pickup_location', title: 'Pickup Location', sortable: true },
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
                                                        // { accessor: 'invoice_created', title: 'Invoice Date', sortable: true },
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
                                                                                    onClick={() => handleUnpaidClick(rowData)}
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
                                                                            onClick={() => handleUnpaidClick(rowData)}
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
                                                    totalRecords={unpaidRecords.length}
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
                                                <input type="text" className="form-input shadow search-width" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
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
                                                    records={paidRecordData}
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
                                                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleClick(rowData)}>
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
                                                            accessor: ' ',
                                                            title: 'Bill ID | Date',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Bill ID | Date</span>
                                                                            <span className="data">
                                                                                {rowData.bill_reference_no}|<br />
                                                                                {rowData.bill_date === '0000-00-00 00:00:00' || rowData.bill_date === 'NA' || rowData.bill_date === null
                                                                                    ? 'NA'
                                                                                    : formatDate(rowData.bill_date)}
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span>
                                                                            {rowData.bill_reference_no}|<br />
                                                                            {rowData.bill_date === '0000-00-00 00:00:00' || rowData.bill_date === 'NA' || rowData.bill_date === null
                                                                                ? 'NA'
                                                                                : formatDate(rowData.bill_date)}
                                                                        </span>
                                                                    ); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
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
                                                            title: 'Spoc Name',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                // const spocname = () => {
                                                                //     if (row.created_type == 'spoc' || row.created_type == 'Spoc') {
                                                                //         return <span>{row.user_name}</span>;
                                                                //     } else {
                                                                //         return <span>NA</span>;
                                                                //     }
                                                                // };
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Spoc Name</span>
                                                                            <span className="data">{row.user_name}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.user_name; // or return an empty string, or a different JSX element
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
                                                        // { accessor: 'invoice_created', title: 'Invoice Date', sortable: true },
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
                                                            accessor: 'payment_date',
                                                            title: 'Payment Date	',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Payment Date</span>
                                                                            <span className="data">{formatDate(rowData.payment_date)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(rowData.payment_date); // or return an empty string, or a different JSX element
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
                                                                                {' '}
                                                                                <button
                                                                                    className="btn btn-primary datatable-icon details-button"
                                                                                    style={{ backgroundColor: '#785eff' }}
                                                                                    onClick={() => handlePaidClick(rowData)}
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
                                                                            onClick={() => handlePaidClick(rowData)}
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
                                                    totalRecords={paidRecords.length}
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
};

export default Hotel;
