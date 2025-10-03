import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../../store';
import { setPageTitle } from '../../../store/themeConfigSlice';
import IconBell from '../../../components/Icon/IconBell';
import { useLocation, useNavigate } from 'react-router-dom';
import { Tab } from '@headlessui/react';
import IconLoader from '../../../components/Icon/IconLoader';
import { API_BASE_URL } from '../../API';
import { error } from 'console';
import Swal from 'sweetalert2';
import { Dialog, Transition } from '@headlessui/react';
import * as XLSX from 'xlsx';
import IconX from '../../../components/Icon/IconX';
import useAuth from '../../UseAuth';
import Flatpickr from 'react-flatpickr';
import { format } from 'date-fns'; // Import date-fns to handle date formatting
import 'flatpickr/dist/flatpickr.css';
import { Popover, Rating, Text } from '@mantine/core';
import { FaStar } from 'react-icons/fa';
import IconPencil from '../../../components/Icon/IconPencil';
import Select, { ActionMeta, SingleValue } from 'react-select';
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
interface Comments {
    [key: string]: string;
}

interface VisibleButtons {
    [key: string]: boolean;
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
    reference_no3: string;
    Comment1: string;
    spoc_name3: string;
    prn_no2: string;
    city2: string;
    date3: string;
    from_city: string;
    room_occupancy: string;
    employees: Array<{
        id: string;
        people_name: string;
        people_cid: string;
        people_contact: string;
        people_email: string;
        gender: string;
        department: string;
    }>;
}
interface Booking {
    booking_datetime: string;
    date_of_journey: string;
    // Add other properties as needed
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
    const [recordsData, setRecordsData] = useState<RowData[]>([]);
    const access_token = localStorage.getItem('spoc_access_token');

    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'booking_date', direction: 'desc' });
    const [JourneysortStatus, setJourneySortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'arrival_datetime', direction: 'asc' });
    const [loading, setLoading] = useState(true); // State to track loading
    const [loading2, setLoading2] = useState(false);
    const [loading3, setLoading3] = useState(false); // State to track loading
    const [loading4, setLoading4] = useState(false); // State to track loading
    const location = useLocation();
    const [message, setMessage] = useState('');
    const [message2, setMessage2] = useState('');
    const [fadeOut, setFadeOut] = useState(false);
    const [assessment, setAssessment] = useState<Assessment_code[]>([]);
    const admin_id = localStorage.getItem('spoc_admin_id');
    const [download, setdownload] = useState('');
    const [error, setError] = useState<string>('');

    const [modal1, setModal1] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [modal5, setModal5] = useState(false);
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
    const [InputValues, setInputValues] = useState<InputState>({
        fromdate: '',
        todate: '',
        bookingtype: '',
        people_id: '',
        Assessment_code: '',
        Data: '',
        Comment: '',
        reference_no3: '',
        Comment1: '',
        // pickup_location2: string;
        // pickup_datetime2: string;
        spoc_name3: '',
        prn_no2: '',
        city2: '',
        date3: '',
        from_city: '',
        room_occupancy: '',
        employees: [
            {
                id: '',
                people_name: '',
                people_cid: '',
                people_contact: '',
                people_email: '',
                gender: '',
                department: '',
            },
        ],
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

                const response = await fetch(`${API_BASE_URL}/hotels/getSpocHotelBookingReport`, {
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

    const [buttonDisabled, setButtonDisabled] = useState(false); // State to manage button disabled state

    const handleDownloadClick = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setButtonDisabled(true); // Disable the button
        try {
            const data = await Reporting();
            // console.log('Fetched data:', data);
            if (data && Array.isArray(data)) {
                downloadExcel(data);
            } else {
                console.error('No data to download');
            }
        } catch (error) {
            // console.error('Error downloading data:', error);
        } finally {
            setButtonDisabled(false); // Re-enable the button once the action is complete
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
            bookingtype: '',
            people_id: '',
            Assessment_code: '',
            Data: '',
            Comment: '',
            reference_no3: '',
            Comment1: '',
            // pickup_location2: string;
            // pickup_datetime2: string;
            spoc_name3: '',
            prn_no2: '',
            city2: '',
            date3: '',
            from_city: '',
            room_occupancy: '',
            employees: [
                {
                    id: '',
                    people_name: '',
                    people_cid: '',
                    people_contact: '',
                    people_email: '',
                    gender: '',
                    department: '',
                },
            ],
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
                formData.append('invoice_status', invoiceStatus); // Use invoiceStatus here

                const response = await fetch(`${API_BASE_URL}/hotels/getSpocHotelBookingReport`, {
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
            const data = await Reporting2(); // Fetch data

            if (data && Array.isArray(data)) {
                downloadExcel2(data);
            } else {
                console.error('No data to download');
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
    };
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
            setLoading(true); // Set loading state to true while fetching data

            if (access_token) {
                // If access_token exists, proceed with making the API call
                // / const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/hotels/getAllSpocHotelBookings`, {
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
                    console.error('Error: Response data is not an array');
                }
                const assignedbookings = data.Bookings.filter((booking: any) => booking.booking_type === 'assigned');
                // console.log(assignedbookings);

                if (Array.isArray(assignedbookings)) {
                    setAssignedRecords(assignedbookings);
                    setAssignedRecordsData(assignedbookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
                const archivedBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'archived');

                // console.log(archivedBookings);
                if (Array.isArray(archivedBookings)) {
                    setArchivedRecords(archivedBookings);
                    setArchivedRecordsData(archivedBookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
                const rejectedBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'rejected');

                // console.log(rejectedBookings);
                if (Array.isArray(rejectedBookings)) {
                    setRejectedRecords(rejectedBookings);
                    setRejectedRecordsData(rejectedBookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
                const unbilledBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'unbilled');

                // console.log(unbilledBookings);
                if (Array.isArray(unbilledBookings)) {
                    setUnbilledRecords(unbilledBookings);
                    setUnbilledRecordsData(unbilledBookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
                const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_admin_approval');

                // console.log(pendingBookings);
                if (Array.isArray(pendingBookings)) {
                    setPendingRecords(pendingBookings);
                    setPendingRecordsData(pendingBookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
                const clearBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'cleared_for_billing');

                // console.log(clearBookings);
                if (Array.isArray(clearBookings)) {
                    setClearedRecords(clearBookings);
                    setClearedRecordsData(clearBookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
                const Bookings = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_correction');

                // console.log(Bookings);
                if (Array.isArray(Bookings)) {
                    setCorreactionRecords(Bookings);
                    setCorreactionRecordsData(Bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
                const unpaidBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'bills');

                // console.log(unpaidBookings);
                if (Array.isArray(unpaidBookings)) {
                    setUnpaidRecords(unpaidBookings);
                    setUnpaidRecordsData(unpaidBookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
                const paidBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'paid');

                // console.log(paidBookings);
                if (Array.isArray(paidBookings)) {
                    setPaidRecords(paidBookings);
                    setPaidRecordsData(paidBookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
                setLoading(false); // Set loading state to false when data fetching is complete
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
            setLoading(false); // Ensure loading state is set to false in case of error
        }
    };

    //canncel Booking
    const [cancelledIds, setCancelledIds] = useState<string[]>([]);
    const [modal3, setModal3] = useState(false);
    const [selectedRowData1, setSelectedRowData1] = useState<RowData | null>(null);
    const handleCancelspoc = (rowData: RowData) => {
        setSelectedRowData1(rowData); // Store the rowData in state
        setModal3(true); // Open the modal
    };
    const handleCancel = async (rowData: RowData) => {
        if (!InputValues.Comment1.trim()) {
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
                formData.append('reason_cancel', InputValues.Comment1);
                // console.log(formData.toString());
                // Show confirmation dialog
                const confirmation = await Swal.fire({
                    title: 'Confirm Cancellation',
                    html: `<span style="color: red;">Are you sure you want to cancel this hotel booking?</span><br/><strong>Booking ID: ${reference_no}</strong>`,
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
                    const response = await fetch(`${API_BASE_URL}/hotels/rejectSpocHotelBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();
                    setLoading4(false);
                    if (response.ok) {
                        // Display success message
                        setModal3(false);
                        Swal.fire({
                            title: 'Booking Cancelled',
                            html: `<span style="color: red;">The booking has been successfully cancelled</span><br/><strong>Booking ID: ${reference_no}</strong>`,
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
                        setCancelledIds((prevIds) => [...prevIds, id]);
                    } else {
                        // Handle error or display error message
                        Swal.fire({
                            title: 'Time Limit Exceeded',

                            text: 'You can no longer approve or reject the booking as the time limit has passed..',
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
    const renderCancelButton = (rowData: RowData) => {
        const id = rowData.id;

        // Check if the booking is already cancelled or if cancellation request is successful
        const isCancelled = cancelledIds.includes(id);

        return (
            <>
                {isCancelled ? (
                    <p style={{ color: 'red' }}>Cancelled</p>
                ) : (
                    <button className="btn btn-danger" onClick={() => handleCancel(rowData)}>
                        Cancel Booking
                    </button>
                )}
            </>
        );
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
                const rejected_by = 'Spoc';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('invoice_id', invoiceId);
                formData.append('comment', comment);
                formData.append('rejected_by', rejected_by);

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
                    const response = await fetch(`${API_BASE_URL}/hotels/spocCommentHotelInvoice`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();
                    if (response.ok && data.success === '1') {
                        window.location.reload();
                        navigate('/Spoc/Hotel');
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
    useEffect(() => {
        // Fetch data from API
        paid();
    }, []);

    const paid = async () => {
        try {
            if (access_token) {
                // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // Fetch data from API

                const response = await fetch(`${API_BASE_URL}/hotels/getAllSpocHotelBookings`, {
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
                const paidBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'paid');

                // console.log(paidBookings);
                if (Array.isArray(paidBookings)) {
                    setPaidRecords(paidBookings);
                    setPaidRecordsData(paidBookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
        } catch (error) {
            // console.error('Error fetching data');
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
    const handleClick = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Spoc/Hotel/view/${rowData.id}`, { state: { rowData } });
        const url = `/Spoc/Hotel/view/${rowData.id}`;
        window.open(url, '_blank');
    };

    const handleInvoiceClick = (rowData: RowData) => {
        // Navigate to home page with data
        // navigate(`/Spoc/Hotel/view/${rowData.id}`, { state: { rowData } });
        const url = `/Spoc/Hotel/view/${rowData.id}`;
        window.open(url, '_blank');
    };
    const handlePendingClick = (rowData: RowData, index: number, id: any) => {
        // navigate(`/Spoc/Hotel/view/${rowData.id}`, { state: { rowData, index, id } });
        const url = `/Spoc/Hotel/view/${rowData.id}`;
        window.open(url, '_blank');
    };
    const handleAdd = () => {
        // Navigate to home page with data
        navigate(`/Spoc/Hotel/AddBooking`);
    };
    const [modal6, setModal6] = useState(false);
    const [cityList, setCityList] = useState<any[]>([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const [dropdownLoaded, setDropdownLoaded] = useState(false);
    const [employeeOptions, setEmployeeOptions] = useState<any[]>([]);
    const [selectedEmployeeIds, setSelectedEmployeeIds] = useState<string[]>([]);

    useEffect(() => {
        const fetchEmployees = async () => {
            //   setLoading(true);
            try {
                if (access_token) {
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    const response = await fetch(`${API_BASE_URL}/employeeBySpoc`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();

                    if (data.success === '1') {
                        const options = data.response.People.map((emp: any) => ({
                            value: emp.id,
                            label: `${emp.people_name} | ${emp.people_cid}`,
                            ...emp,
                        }));
                        setEmployeeOptions(options);
                    }
                }
            } catch (error) {
                console.error('Error fetching employees:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchEmployees();
    }, []);

    // Update selectedEmployeeIds whenever employees change
    useEffect(() => {
        const ids = InputValues.employees.map((emp) => emp.id).filter((id) => id !== '');
        setSelectedEmployeeIds(ids);
    }, [InputValues.employees]);

    const handleOccupancyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const occupancy = e.target.value;
        setInputValues((prev) => {
            let newEmployees = [...prev.employees];

            if (occupancy === 'Single') {
                newEmployees = newEmployees.slice(0, 1);
            } else if (occupancy === 'Double' && newEmployees.length < 2) {
                newEmployees.push({
                    id: '',
                    people_name: '',
                    people_cid: '',
                    people_email: '',
                    people_contact: '',
                    gender: '',
                    department: '',
                });
            }

            return {
                ...prev,
                room_occupancy: occupancy,
                employees: newEmployees,
            };
        });
    };

    const handleEmployeeSelect = (selectedOption: any, index: number) => {
        setInputValues((prev) => {
            const newEmployees = [...prev.employees];

            if (selectedOption) {
                // If selecting a new employee
                newEmployees[index] = {
                    id: selectedOption.value,
                    people_name: selectedOption.people_name,
                    people_cid: selectedOption.people_cid,
                    people_email: selectedOption.people_email,
                    people_contact: selectedOption.people_contact,
                    gender: selectedOption.gender,
                    department: selectedOption.department,
                };
            } else {
                // If clearing selection
                newEmployees[index] = {
                    id: '',
                    people_name: '',
                    people_cid: '',
                    people_email: '',
                    people_contact: '',
                    gender: '',
                    department: '',
                };
            }

            return {
                ...prev,
                employees: newEmployees,
            };
        });
    };
    const customStyles = {
        menuPortal: (base: any) => ({ ...base, zIndex: 9999 }),
        menu: (provided: any) => ({
            ...provided,
            zIndex: 9999,
            maxHeight: '300px',
            overflowY: 'auto',
        }),
        option: (provided: any, state: any) => ({
            ...provided,
            fontSize: '10px',
            padding: '8px 12px',
            backgroundColor: state.isDisabled ? '#f3f4f6' : provided.backgroundColor,
            color: state.isDisabled ? '#9ca3af' : provided.color,
            cursor: state.isDisabled ? 'not-allowed' : 'default',
        }),
        singleValue: (provided: any) => ({
            ...provided,
            fontSize: '10px',
        }),
        //   placeholder: (provided: any) => ({
        //     ...provided,
        //     fontSize: '0.875rem',
        //   }),
        //   input: (provided: any) => ({
        //     ...provided,
        //     fontSize: '0.875rem', // Match the option font size
        //   }),
    };
    const cityOptions = cityList.map((city) => ({
        value: city.name,
        label: city.name,
    }));
    const [currentRowData, setCurrentRowData] = useState<any>(null);
    const handleEditClick = (rowData: any) => {
        setInputValues({
            ...InputValues,
            Comment: rowData.Comment || '',
            from_city: rowData.from_city || '',
            // reference_no : rowData.refernce
        });

        setModal6(true);
        setShowDropdown(false);
        setDropdownLoaded(false);
        setCurrentRowData(rowData);
    };

    const handleCityFieldClick = () => {
        if (!dropdownLoaded) {
            fetchCities();
        }
        setShowDropdown(true);
    };

    const fetchCities = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/hotels/getAllCities`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();

                if (data.response && Array.isArray(data.response.Cities)) {
                    const cities = data.response.Cities.map((item: any) => ({
                        id: item.id,
                        name: item.name,
                    }));
                    setCityList(cities || []);
                    setDropdownLoaded(true); // Mark as loaded
                }
            }
        } catch (error) {
            console.error('Error fetching cities:', error);
        }
    };
    const handleSubmit = async () => {
        try {
            if (!InputValues.from_city) {
                Swal.fire({
                    icon: 'error',
                    title: 'Missing From city',
                    text: `From City is missing`,
                    confirmButtonText: 'OK',
                    customClass: 'sweet-alerts',
                });
                return;
            }

            const hasMissingEmployees = InputValues.employees.some((emp) => !emp.id);
            if (hasMissingEmployees) {
                Swal.fire({
                    icon: 'error',
                    title: 'Missing Employee Details',
                    text: 'One or more employee details are missing',
                    confirmButtonText: 'OK',
                    customClass: 'sweet-alerts',
                });
                return;
            }

            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('booking_id', currentRowData.id);
                formData.append('no_of_seats', InputValues.room_occupancy === 'Single' ? '1' : '2');
                formData.append('from_city', InputValues.from_city);

                // Now we can safely process employees since we validated them
                InputValues.employees.forEach((emp, index) => {
                    formData.append(`employee_id_${index + 1}`, emp.id);
                    formData.append(`employee_name_${index + 1}`, emp.people_name);
                    formData.append(`contact_${index + 1}`, emp.people_contact);
                    formData.append(`people_email_${index + 1}`, emp.people_email);
                    formData.append(`gender_${index + 1}`, emp.gender);
                });

                // Rest of your API call code...
                const response = await fetch(`${API_BASE_URL}/hotels/addHotelBookingEmployees`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const data = await response.json();

                if (data.success === '1') {
                    const message = data.response.Message;
                    // Show success alert
                    Swal.fire({
                        title: 'Success!',
                        html: `<span style="color: green;">Employee Added Successfully for selected booking ID</span><br/><span style="color:blue;">${currentRowData.reference_no}</span>`,
                        // text: `Employee Added Successfully for selected booking ID ${currentRowData.reference_no}`,
                        icon: 'success',
                        confirmButtonText: 'OK',
                        customClass: 'sweet-alerts',
                    }).then(() => {
                        setModal6(false);
                        window.location.reload();
                        setInputValues({
                            fromdate: '',
                            todate: '',
                            bookingtype: '',
                            people_id: '',
                            Assessment_code: '',
                            Data: '',
                            Comment: '',
                            reference_no3: '',
                            Comment1: '',
                            // pickup_location2: string;
                            // pickup_datetime2: string;
                            spoc_name3: '',
                            prn_no2: '',
                            city2: '',
                            date3: '',
                            from_city: '',
                            room_occupancy: '',
                            employees: [
                                {
                                    id: '',
                                    people_name: '',
                                    people_cid: '',
                                    people_contact: '',
                                    people_email: '',
                                    gender: '',
                                    department: '',
                                },
                            ],
                        });
                    });
                } else {
                    // Show error alert
                    Swal.fire({
                        title: 'Error!',
                        text: data.error || 'Failed to add passenger details',
                        icon: 'error',
                        confirmButtonText: 'OK',
                        customClass: 'sweet-alerts',
                    });
                }
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            Swal.fire({
                title: 'Error!',
                text: 'An error occurred while submitting the form',
                icon: 'error',
                confirmButtonText: 'OK',
                customClass: 'sweet-alerts',
            });
        }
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
                    // text: 'Are you sure you want to approve this ho booking?',
                    html: `<span style="color: green;">Are you sure you want to approve this hotel invoice?</span><br/><span style="color:blue;">Booking ID: ${referenceNo}</span>`,

                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    setLoading2(true);
                    const response = await fetch(`${API_BASE_URL}/hotels/spocClearHotelInvoice`, {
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
                        // Update state or handle successful approval
                        // Swal.fire('Approved!', 'The booking has been approved.', 'success');

                        // Update state to show comments
                        // Assuming you have a state update function like setVisibleButtons
                        setVisibleButtons((prevState) => ({
                            ...prevState,
                            [referenceNo]: true,
                        }));
                        // window.location.reload();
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
                const rejected_by = 'spoc';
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
                    const response = await fetch(`${API_BASE_URL}/hotels/spocCommentHotelInvoice`, {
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
                        setModal5(false); // Open the modal
                        const message = data.response.Message;
                        // window.location.reload(); // Reload page upon successful rejection
                    } else {
                        const errorMessage = data.error;
                        alert(errorMessage);
                    }
                }
            }
        } catch (error) {
            setLoading3(false);
            // console.error('Error during rejection process:', error);
        }
    };

    const handleClear = () => {
        setModal6(false);
        setModal5(false);
        setModal1(false);
        setModal2(false);
        setModal3(false);
        setInputValues({
            fromdate: '',
            todate: '',
            bookingtype: '',
            people_id: '',
            Assessment_code: '',
            Data: '',
            Comment: '',
            reference_no3: '',
            // pickup_location2: string;
            // pickup_datetime2: string;
            spoc_name3: '',
            prn_no2: '',
            city2: '',
            date3: '',
            Comment1: '',
            from_city: '',
            room_occupancy: '',
            employees: [
                {
                    id: '',
                    people_name: '',
                    people_cid: '',
                    people_contact: '',
                    people_email: '',
                    gender: '',
                    department: '',
                },
            ],
        });
    };

    const handleSearch = () => {
        const { reference_no3, prn_no2, date3, spoc_name3, city2 } = InputValues;
        // console.log(date);
        // Check if all fields are empty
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
        navigate(`/Spoc/Hotel/Search`, { state: { InputValues } });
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
    const replaceBrTag = (text: any) => {
        if (!text) return ''; // Return empty string if text is null or undefined
        return String(text).replace(/,/g, '<br/>');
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
            {loading4 && (
                <div className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-white bg-opacity-70">
                    <div className="theme loader mb-4">
                        <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                    </div>
                    <p className="text-md theme-text font-semibold"> Cancelling your booking, please wait...</p>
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
                                                    Rejection Reason*
                                                </label>
                                                <textarea
                                                    id="horizontalAssessmentCode"
                                                    // type="text"
                                                    placeholder="Enter the rejection reason"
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
                                                <button type="submit" className="btn btn-primary details-button  test2 ltr:ml-4 rtl:mr-4" onClick={() => Reject(selectedRowData)}>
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
                <Transition appear show={modal6} as={Fragment}>
                    <Dialog as="div" open={modal6} onClose={() => setModal6(true)}>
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
                            <div className="testste flex min-h-screen items-start justify-center px-4">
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
                                            <div className="text-sm font-bold">Edit Passenger Details</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => handleClear()}>
                                                <IconX />
                                            </button>
                                        </div>

                                        <div className="p-5 space-y-2">
                                            <div className="flex sm:flex-row flex-col">
                                                <label htmlFor="horizontalAssessmentCode" className="mb-0 sm:w-1/2 sm:ltr:mr-2 rtl:ml-2">
                                                    From City
                                                </label>

                                                {!showDropdown ? (
                                                    <input
                                                        id="horizontalAssessmentCode"
                                                        type="text"
                                                        placeholder={dropdownLoaded ? 'Click to select city' : 'Click to load cities'}
                                                        value={InputValues.from_city}
                                                        onClick={handleCityFieldClick}
                                                        onChange={(e) => handleInputChange('from_city', e.target.value)}
                                                        className="form-input"
                                                        required
                                                    />
                                                ) : (
                                                    <div className="w-full">
                                                        <Select
                                                            id="city-select"
                                                            options={cityOptions}
                                                            value={{ value: InputValues.from_city, label: InputValues.from_city }}
                                                            onChange={(selectedOption: any) => handleInputChange('from_city', selectedOption?.value || '')}
                                                            onBlur={() => setShowDropdown(false)}
                                                            placeholder="Search or select a city"
                                                            isSearchable
                                                            isClearable
                                                            autoFocus
                                                            className="w-full"
                                                        />
                                                    </div>
                                                )}
                                            </div>

                                            <div className="flex sm:flex-row flex-col">
                                                <label htmlFor="room_occupancy" className="mb-0 sm:w-1/2 sm:ltr:mr-2 rtl:ml-2">
                                                    Room occupancy
                                                </label>
                                                <select id="room_occupancy" className="form-select text-white-dark" value={InputValues.room_occupancy} onChange={handleOccupancyChange}>
                                                    <option value="">Select occupancy</option>
                                                    <option value="Single">Single</option>
                                                    <option value="Double">Double</option>
                                                </select>
                                            </div>

                                            {InputValues.room_occupancy && InputValues.employees && (
                                                <div className="">
                                                    <div className="text-center mt-3">
                                                        <h1 className="text-sm font-semibold">Employee Details</h1>
                                                    </div>

                                                    {InputValues.employees.map((employee, index) => {
                                                        // Filter options - disable employees selected in other dropdowns
                                                        const filteredOptions = employeeOptions.map((option) => ({
                                                            ...option,
                                                            isDisabled: selectedEmployeeIds.includes(option.value) && option.value !== employee.id,
                                                        }));

                                                        return (
                                                            <div key={index} className="space-y-6">
                                                                <h3 className="text-xs text-center mt-4">Employee {index + 1}</h3>

                                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                                    <div className="flex flex-col">
                                                                        <label className="font-medium mb-1">Employee Name | ID</label>
                                                                        <Select
                                                                            options={filteredOptions}
                                                                            value={
                                                                                employee.id
                                                                                    ? {
                                                                                          value: employee.id,
                                                                                          label: `${employee.people_name} | ${employee.people_cid}`,
                                                                                      }
                                                                                    : null
                                                                            }
                                                                            onChange={(selected: any) => handleEmployeeSelect(selected, index)}
                                                                            isSearchable
                                                                            placeholder="Select employee"
                                                                            isLoading={loading}
                                                                            //   className="react-select-container"
                                                                            className="select text-xs"
                                                                            //   classNamePrefix="react-select"
                                                                            menuPortalTarget={document.body}
                                                                            styles={customStyles}
                                                                            isClearable
                                                                            menuPosition="fixed"
                                                                        />
                                                                    </div>

                                                                    {/* Contact Number (read-only) */}
                                                                    <div className="flex flex-col">
                                                                        <label className="font-medium mb-1">Contact No</label>
                                                                        <input type="text" value={employee.people_contact || 'NA'} className="form-input" readOnly style={{ color: 'grey' }} />
                                                                    </div>

                                                                    {/* Email (read-only) */}
                                                                    <div className="flex flex-col">
                                                                        <label className="font-medium mb-1">Email</label>
                                                                        <input type="text" value={employee.people_email || 'NA'} className="form-input" readOnly style={{ color: 'grey' }} />
                                                                    </div>

                                                                    {/* Gender (read-only) */}
                                                                    <div className="flex flex-col">
                                                                        <label className="font-medium mb-1">Gender</label>
                                                                        <input type="text" value={employee.gender || 'NA'} className="form-input" readOnly style={{ color: 'grey' }} />
                                                                    </div>

                                                                    {/* Department (read-only) */}
                                                                    <div className="flex flex-col">
                                                                        <label className="font-medium mb-1">Department</label>
                                                                        <input type="text" value={employee.department || 'NA'} className="form-input" readOnly style={{ color: 'grey' }} />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            )}

                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-danger danger test2" onClick={() => handleClear()}>
                                                    Close
                                                </button>
                                                <button type="submit" className="btn btn-primary details-button  test2 ltr:ml-4 rtl:mr-4" onClick={handleSubmit}>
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
                                                    value={InputValues.Comment1}
                                                    onChange={(e) => handleInputChange('Comment1', e.target.value)}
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
                                                    className="btn btn-primary details-button  test2 ltr:ml-4 rtl:mr-4"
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
                                                <div className="flex flex-row items-center w-full gap-4 ">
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
                                                <div className="flex flex-row items-center w-full gap-4 ">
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
                                                <div className="flex flex-row items-center w-full gap-4 ">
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
                                                    <button type="button" className="btn btn-danger danger test2" onClick={() => setModal1(false)}>
                                                        Close
                                                    </button>
                                                    <button
                                                        type="submit"
                                                        className="btn btn-primary button_color test2 ltr:ml-4 rtl:mr-4"
                                                        disabled={buttonDisabled} // Disable button based on state
                                                    >
                                                        Download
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
                <div className="flex  flex-col mb-5 gap-5 mt-6">
                    <div className="ltr:ml-auto rtl:mr-auto grid gap-4 grid-cols-1 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3">
                        {download === '2' ? (
                            <form onSubmit={handleDownloadClick2}>
                                <button
                                    type="submit"
                                    className="btn btn-success test2 button_color custom-size-btn"
                                    disabled={buttonDisabled} // Disable button based on state
                                >
                                    Download&nbsp;Invoice&nbsp;Report
                                </button>
                            </form>
                        ) : (
                            <button className="btn btn-success test2 button_color custom-size-btn" onClick={() => setModal1(true)}>
                                Download&nbsp;Booking&nbsp;Report
                            </button>
                        )}

                        <button className="btn btn-success test2 button_color custom-size-btn" onClick={handleAdd}>
                            Add Hotel Booking
                        </button>
                        <button className="btn btn-dark test2 btn-sm custom-size-btn" onClick={() => setModal2(true)}>
                            Advance Search
                        </button>
                    </div>
                </div>
                {/* <h5 className="font-semibold text-xs dark:text-white-light">Taxi</h5> */}
                {/* <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                        <button className="btn btn-success test2 mr-2 button_color" onClick={handleAdd}>
                            Add Hotel Booking
                        </button>
                        <button className="btn btn-dark test2  btn-sm" onClick={()=> setModal2(true)}>
              Advance Search
            </button>
                    </div>
                </div> */}
                <Tab.Group>
                    <Tab.List className="mt-3 flex flex-wrap justify-center border-b border-white-light dark:border-[#191e3a]">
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
                                    className={`relative font-bold  px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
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
                                                        <button className="btn btn-success button_color test2 mr-2" onClick={() => setModal1(true)}>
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
                                                    records={unassignedRecordsData}
                                                    columns={[
                                                        {
                                                            accessor: 'reference_no',
                                                            title: 'Booking ID',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking ID</span>
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline color-text" onClick={() => handleClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline color-text" onClick={() => handleClick(rowData)}>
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            title: 'Room Nights',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                        //     const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                const ClientStatus = () => {
                                                                    if (row.status_company === 'Approved' || row.status_company === 'TBA | Approved') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'green' }}>{row.status_company} </span>
                                                                                <p>({formatDate(row.auth_accept_time)})</p>
                                                                            </>
                                                                        );
                                                                    } else if (row.status_company === 'Offline Booking | Need NOM Approval') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'red' }}>{row.status_company} </span>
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
                                                                            <span className="label">Vendor Status </span>
                                                                            <span className="data">{CotravStatus()}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return <span>{CotravStatus()}</span>; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        ...(admin_id === '1'
                                                            ? [
                                                                  {
                                                                      accessor: 'EDIT',
                                                                      title: 'Edit',
                                                                      sortable: true,
                                                                      render: (rowData: any) => {
                                                                          // Only show edit button if admin_id is 1 AND no_of_seats is 0
                                                                          if (rowData.no_of_seats !== '0') {
                                                                              return null;
                                                                          }

                                                                          const isMobileView = window.innerWidth <= 768;
                                                                          const editButton = (
                                                                              <button
                                                                                  onClick={() => handleEditClick(rowData)}
                                                                                  className="p-1 text-gray-500 hover:text-blue-500 focus:outline-none"
                                                                                  aria-label="Edit"
                                                                              >
                                                                                  <IconPencil className="w-4 h-4" />
                                                                              </button>
                                                                          );

                                                                          if (isMobileView) {
                                                                              return (
                                                                                  <div className="table-row">
                                                                                      <span className="label">Edit</span>
                                                                                      <span className="data">{editButton}</span>
                                                                                  </div>
                                                                              );
                                                                          }
                                                                          return editButton;
                                                                      },
                                                                  },
                                                              ]
                                                            : []),
                                                        {
                                                            accessor: 'cancel-booking',
                                                            title: 'Cancel Booking',
                                                            sortable: false,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768;
                                                                const Rejectbooking = () => {
                                                                    const id = rowData.id;
                                                                    const isCancelled = cancelledIds.includes(id);
                                                                    const { status_taxivaxi } = rowData;
                                                                    if (status_taxivaxi === 'Accepted') {
                                                                        return null; // Hide the Cancel button
                                                                    }
                                                                    return isCancelled ? (
                                                                        <p style={{ color: 'red' }}>Cancel</p>
                                                                    ) : (
                                                                        <button className="btn btn-danger datatable-icon danger" onClick={() => handleCancelspoc(rowData)}>
                                                                            Cancel
                                                                        </button>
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
                                                                                {' '}
                                                                                <button className="btn btn-primary datatable-icon details-button" onClick={() => handleClick(rowData)}>
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button className="btn btn-primary details-button" onClick={() => handleClick(rowData)}>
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
                                                    records={assignedRecordsData}
                                                    columns={[
                                                        {
                                                            accessor: 'reference_no',
                                                            title: 'Booking ID',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking ID</span>
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline color-text" onClick={() => handleClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline color-text" onClick={() => handleClick(rowData)}>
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            title: 'Room Nights',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            title: 'Room Type',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Room Type</span>
                                                                            <span className="data">{row.assigned_room_type}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.assigned_room_type; // or return an empty string, or a different JSX element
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
                                                                            <span className="label">Details </span>
                                                                            <span className="data">
                                                                                {' '}
                                                                                <button className="btn btn-primary datatable-icon details-button" onClick={() => handleClick(rowData)}>
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button className="btn btn-primary details-button" onClick={() => handleClick(rowData)}>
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
                                                        <button className="btn btn-success button_color test2 mr-2" onClick={() => setModal1(true)}>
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
                                                    records={archivedRecordsData}
                                                    columns={[
                                                        {
                                                            accessor: 'reference_no',
                                                            title: 'Booking ID',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking ID</span>
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline color-text" onClick={() => handleClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline color-text" onClick={() => handleClick(rowData)}>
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            title: 'Room Nights',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                        //     const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                const ClientStatus = () => {
                                                                    if (row.status_company === 'Approved') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'green' }}>Approved </span>
                                                                                <p>({formatDate(row.auth_accept_time)})</p>
                                                                            </>
                                                                        );
                                                                    } else if (row.status_company === 'Pending | Approver') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'orange' }}>{row.status_company} </span>
                                                                            </>
                                                                        );
                                                                    } else {
                                                                        return <span style={{ color: 'red' }}>{row.status_company}</span>;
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
                                                            // render: (rowData: RowData) => <span style={{ color: rowData.status_company_color }}>{rowData.status_company}</span>,
                                                        },
                                                        {
                                                            accessor: 'status_taxivaxi',
                                                            title: 'Vendor Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                                    return <span>{CotravStatus()}</span>;
                                                                }
                                                            },
                                                            // render: (rowData: RowData) => <span style={{ color: rowData.status_taxivaxi_color }}>{rowData.status_taxivaxi}</span>,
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
                                                                                {' '}
                                                                                <button className="btn btn-primary datatable-icon details-button" onClick={() => handleClick(rowData)}>
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button className="btn btn-primary details-button" onClick={() => handleClick(rowData)}>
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
                                                    records={rejectedRecordsData}
                                                    columns={[
                                                        {
                                                            accessor: 'reference_no',
                                                            title: 'Booking ID',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking ID</span>
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline color-text" onClick={() => handleClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline color-text" onClick={() => handleClick(rowData)}>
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            title: 'Room Nights',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                        //     const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                                                <p>({formatDate(row.auth_reject_time)})</p>
                                                                            </>
                                                                        );
                                                                    } else if (row.status_company === 'Cancelled | SPOC') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'red' }}>{row.status_company} </span>
                                                                                <p>({formatDate(row.spoc_cancel_date)})</p>
                                                                            </>
                                                                        );
                                                                    } else if (row.status_company === 'Cancelled | Employee') {
                                                                        return (
                                                                            <>
                                                                                <span style={{ color: 'red' }}>{row.status_company}</span>
                                                                                <p>({formatDate(row.employee_cancel_date)})</p>
                                                                            </>
                                                                        );
                                                                    } else {
                                                                        return <span style={{ color: 'red' }}>{row.status_company}</span>;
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
                                                            // render: (rowData: RowData) => <span style={{ color: rowData.status_company_color }}>{rowData.status_company}</span>,
                                                        },
                                                        {
                                                            accessor: 'status_taxivaxi',
                                                            title: 'Vendor Status',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                                    return <span>{CotravStatus()}</span>;
                                                                }
                                                            },
                                                            // render: (rowData: RowData) => <span style={{ color: rowData.status_taxivaxi_color }}>{rowData.status_taxivaxi}</span>,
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
                                                                            <span className="label">User Rating </span>
                                                                            <span className="data">
                                                                                {' '}
                                                                                <button className="btn btn-primary datatable-icon details-button" onClick={() => handleClick(rowData)}>
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button className="btn btn-primary details-button" onClick={() => handleClick(rowData)}>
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
                                                {/* <form onSubmit={handleDownloadClick2}>
                                                    <button
                                                        type="submit"
                                                        className="btn btn-success button_color test2 ltr:ml-4 rtl:mr-4 "
                                                        disabled={buttonDisabled} // Disable button based on state
                                                    >
                                                         Download&nbsp;Invoice&nbsp;Report
                                                    </button>
                                                </form> */}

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
                                                    records={unbilledRecordsData}
                                                    columns={[
                                                        {
                                                            accessor: 'reference_no',
                                                            title: 'Booking ID',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking ID</span>
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline color-text" onClick={() => handleClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline color-text" onClick={() => handleClick(rowData)}>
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            accessor: 'days',
                                                            title: 'Room Nights',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            title: 'Room Type',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Room Type</span>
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                                                    <button className="btn btn-success datatable-icon success" onClick={() => handleAccept(rowData)}>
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
                                                        // {
                                                        //     accessor: 'comments',
                                                        //     title: 'Comments',
                                                        //     sortable: false,
                                                        //     render: (rowData) => {
                                                        //       const isMobileView = window.innerWidth <= 768;
                                                        //       const Reject = () => {
                                                        //           return (
                                                        //               <div>
                                                        //                   {!visibleButtons[rowData.reference_no] ? (
                                                        //                       <div>
                                                        //                           <textarea
                                                        //                               className="form-textarea-sm mb-2"
                                                        //                               value={comments[rowData.reference_no] || ''}
                                                        //                               onChange={(e) => handleCommentChange(e, rowData.reference_no)}
                                                        //                               placeholder="Enter comment"
                                                        //                           ></textarea>
                                                        //                           <button
                                                        //                               className="btn btn-danger mr-2 datatable-icon"
                                                        //                               onClick={() => handleComment(rowData)}
                                                        //                           >
                                                        //                               Reject
                                                        //                           </button>
                                                        //                       </div>
                                                        //                   ) : (
                                                        //                       <div>{rowData.comment_client}</div>
                                                        //                   )}
                                                        //               </div>
                                                        //           );
                                                        //       };
                                                        //       if (isMobileView) {
                                                        //           return (
                                                        //               <div className="table-row">
                                                        //                   <span className="label">Reject Booking</span>
                                                        //                   <span className="data">{Reject()}</span>
                                                        //               </div>
                                                        //           );
                                                        //       } else {
                                                        //           return Reject();
                                                        //       }
                                                        //   }

                                                        // },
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
                                                                            <span className="label">Employee Email </span>
                                                                            <span className="data">
                                                                                <button
                                                                                    className="btn btn-primary datatable-icon details-button"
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
                                                                            className="btn btn-primary details-button"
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
                                                {/* <form onSubmit={handleDownloadClick2}>
                                                    <button
                                                        type="submit"
                                                        className="btn btn-success button_color test2 ltr:ml-4 rtl:mr-4 "
                                                        disabled={buttonDisabled} // Disable button based on state
                                                    >
                                                         Download&nbsp;Invoice&nbsp;Report
                                                    </button>
                                                </form> */}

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
                                                    records={pendingRecordsData}
                                                    columns={[
                                                        {
                                                            accessor: 'reference_no',
                                                            title: 'Booking ID',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking ID</span>
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline color-text" onClick={() => handleClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline color-text" onClick={() => handleClick(rowData)}>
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            accessor: 'days',
                                                            title: 'Room Nights',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            title: 'Room Type',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Room Type</span>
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            accessor: 'spoc_accept_time',
                                                            title: 'SPOC Clearance Date|time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">SPOC Clearance Date|time</span>
                                                                            <span className="data">{formatDate(row.spoc_accept_time)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.spoc_accept_time); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        // { accessor: '', title: 'Comment', sortable: true },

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
                                                                                {' '}
                                                                                <button className="btn btn-primary datatable-icon details-button" onClick={() => handleInvoiceClick(rowData)}>
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button className="btn btn-primary details-button" onClick={() => handleInvoiceClick(rowData)}>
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
                                                {/* <form onSubmit={handleDownloadClick2}>
                                                    <button
                                                        type="submit"
                                                        className="btn btn-success button_color test2 ltr:ml-4 rtl:mr-4 "
                                                        disabled={buttonDisabled} // Disable button based on state
                                                    >
                                                         Download&nbsp;Invoice&nbsp;Report
                                                    </button>
                                                </form> */}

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
                                                    records={ClearedRecordsData}
                                                    columns={[
                                                        {
                                                            accessor: 'reference_no',
                                                            title: 'Booking ID',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking ID</span>
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline color-text" onClick={() => handleClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline color-text" onClick={() => handleClick(rowData)}>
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            accessor: 'days',
                                                            title: 'Room Nights',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            title: 'Room Type',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Room Type</span>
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            accessor: 'spoc_accept_time',
                                                            title: 'SPOC Clearance Date|time	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            accessor: 'auth_accept_time',
                                                            title: 'Admin Clearance Date|time	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                                                {' '}
                                                                                <button className="btn btn-primary datatable-icon details-button" onClick={() => handleInvoiceClick(rowData)}>
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button className="btn btn-primary details-button" onClick={() => handleInvoiceClick(rowData)}>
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
                                                {/* <form onSubmit={handleDownloadClick2}>
                                                    <button
                                                        type="submit"
                                                        className="btn btn-success button_color test2 ltr:ml-4 rtl:mr-4 "
                                                        disabled={buttonDisabled} // Disable button based on state
                                                    >
                                                         Download&nbsp;Invoice&nbsp;Report
                                                    </button>
                                                </form> */}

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
                                                    records={CorreactionRecordsData}
                                                    columns={[
                                                        {
                                                            accessor: 'reference_no',
                                                            title: 'Booking ID',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking ID</span>
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline color-text" onClick={() => handleClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline color-text" onClick={() => handleClick(rowData)}>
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            accessor: 'days',
                                                            title: 'Room Nights',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            title: 'Room Type',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Room Type</span>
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
                                                            title: 'Invoice Date | Time',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Invoice Date | Time</span>
                                                                            <span className="data">{formatDate(row.invoice_created)}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.invoice_created); // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        // { accessor: 'sub_total', title: 'Invoice Amount	', sortable: true },
                                                        {
                                                            accessor: 'comment_client',
                                                            title: 'Client Comment',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                                                {' '}
                                                                                <button className="btn btn-primary datatable-icon details-button" onClick={() => handleInvoiceClick(rowData)}>
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button className="btn btn-primary details-button" onClick={() => handleInvoiceClick(rowData)}>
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
                                                                            <span className="label"> User Rating </span>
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
                                                {/* <form onSubmit={handleDownloadClick2}>
                                                    <button
                                                        type="submit"
                                                        className="btn btn-success button_color test2 ltr:ml-4 rtl:mr-4 "
                                                        disabled={buttonDisabled} // Disable button based on state
                                                    >
                                                         Download&nbsp;Invoice&nbsp;Report
                                                    </button>
                                                </form> */}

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
                                                    records={unpaidRecordsData}
                                                    columns={[
                                                        {
                                                            accessor: 'reference_no',
                                                            title: 'Booking ID',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking ID</span>
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline color-text" onClick={() => handleClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline color-text" onClick={() => handleClick(rowData)}>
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
                                                            accessor: 'bill_date',
                                                            title: 'Bill ID | Date',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Bill ID | Date</span>
                                                                            <span className="data">
                                                                                <span>
                                                                                    {row.bill_reference_no}|<br />
                                                                                    {formatDate(row.bill_date)}
                                                                                </span>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.bill_date); // or return an empty string, or a different JSX element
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            accessor: 'pickup_location',
                                                            title: 'Pickup Location',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Pickup Location</span>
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            accessor: 'days',
                                                            title: 'Room Nights',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            title: 'Room Type',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Room Type</span>
                                                                            <span className="data">{row.assigned_room_type}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.assigned_room_type; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        // { accessor: 'sub_total', title: 'Invoice Amount	', sortable: true },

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
                                                                                {' '}
                                                                                <button className="btn btn-primary datatable-icon details-button" onClick={() => handleInvoiceClick(rowData)}>
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button className="btn btn-primary details-button" onClick={() => handleInvoiceClick(rowData)}>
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
                                                {/* <form onSubmit={handleDownloadClick2}>
                                                    <button
                                                        type="submit"
                                                        className="btn btn-success button_color test2 ltr:ml-4 rtl:mr-4 "
                                                        disabled={buttonDisabled} // Disable button based on state
                                                    >
                                                         Download&nbsp;Invoice&nbsp;Report
                                                    </button>
                                                </form> */}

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
                                                    records={paidRecordData}
                                                    columns={[
                                                        {
                                                            accessor: 'reference_no',
                                                            title: 'Booking ID',
                                                            sortable: true,
                                                            render: (rowData) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Booking ID</span>
                                                                            <span className="data ">
                                                                                {' '}
                                                                                <a className=" cursor-pointer hover:underline color-text" onClick={() => handleClick(rowData)}>
                                                                                    {rowData.reference_no}
                                                                                </a>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <span className="data ">
                                                                            {' '}
                                                                            <a className=" cursor-pointer hover:underline color-text" onClick={() => handleClick(rowData)}>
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
                                                            accessor: 'bill_date',
                                                            title: 'Bill ID | Date',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Bill ID | Date</span>
                                                                            <span className="data">
                                                                                <span>
                                                                                    {row.bill_reference_no}|<br />
                                                                                    {formatDate(row.bill_date)}
                                                                                </span>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return formatDate(row.bill_date); // or return an empty string, or a different JSX element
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
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            accessor: 'days',
                                                            title: 'Room Nights',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                            title: 'Room Type',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                                if (isMobileView) {
                                                                    return (
                                                                        <div className="table-row">
                                                                            <span className="label">Room Type</span>
                                                                            <span className="data">{row.assigned_room_type}</span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return row.assigned_room_type; // or return an empty string, or a different JSX element
                                                                }
                                                            },
                                                        },
                                                        // { accessor: 'sub_total', title: 'Invoice Amount	', sortable: true },

                                                        {
                                                            accessor: 'payment_date',
                                                            title: 'Payment Date	',
                                                            sortable: true,
                                                            render: (row) => {
                                                                const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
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
                                                                                {' '}
                                                                                <button className="btn btn-primary datatable-icon details-button" onClick={() => handleInvoiceClick(rowData)}>
                                                                                    Details
                                                                                </button>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <button className="btn btn-primary details-button" onClick={() => handleInvoiceClick(rowData)}>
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
                                                                            <span className="label"> User Rating </span>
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
