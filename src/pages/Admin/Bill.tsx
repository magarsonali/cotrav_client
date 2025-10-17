import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../store';
import { setPageTitle } from '../../store/themeConfigSlice';
import IconBell from '../../components/Icon/IconBell';
import { useNavigate } from 'react-router-dom';
import IconCode from '../../components/Icon/IconCode';
import { Dialog, Tab, Transition } from '@headlessui/react';
import IconUser from '../../components/Icon/IconUser';
import IconPhone from '../../components/Icon/IconPhone';
import IconInfoCircle from '../../components/Icon/IconInfoCircle';
import IconHome from '../../components/Icon/IconHome';
import IconLoader from '../../components/Icon/IconLoader';
import { API_BASE_URL } from '../API';
import useAuth from '../UseAuth';
import IconX from '../../components/Icon/IconX';
import Swal from 'sweetalert2';
import SweetAlert from '../Components/SweetAlert';

interface RowData {
    verified_by: string;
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
interface InputState {
    Comment: string;
}
const Bills: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Bills'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    //filtered
    const [filteredUnassignedRecords, setFilteredUnAssignedRecords] = useState<RowData[]>([]);
    const [filteredAssignedRecords, setFilteredAssignedRecords] = useState<RowData[]>([]);
    const [filteredArchivedRecords, setFilteredArchivedRecords] = useState<RowData[]>([]);
    const [filteredPartialrecords, setFilteredPartialRecords] = useState<RowData[]>([]);
    const [filteredPaidrecords, setFilteredPaidRecords] = useState<RowData[]>([]);

    const [unassignedRecords, setUnAssignedRecords] = useState<RowData[]>([]);
    const [assignedRecords, setAssignedRecords] = useState<RowData[]>([]);
    const [archivedRecords, setArchivedRecords] = useState<RowData[]>([]);
    const [partialrecords, setPartialRecords] = useState<RowData[]>([]);
    const [paidrecords, setPaidRecords] = useState<RowData[]>([]);

    const [unassignedRecordsData, setUnAssignedRecordsData] = useState<RowData[]>([]);
    const [assignedRecordsData, setAssignedRecordsData] = useState<RowData[]>([]);
    const [archivedData, setArchivedRecordsData] = useState<RowData[]>([]);
    const [partialbillsRecordsData, setPratialBillsRecordsData] = useState<RowData[]>([]);
    const [paidbillsRecordsData, setPaidBillsRecordsData] = useState<RowData[]>([]);

    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'reference_no', direction: 'asc' });
    const access_token = localStorage.getItem('admin_access_token');
    const currentRole = localStorage.getItem('currentRole');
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
    const [InputValues, setInputValues] = useState<InputState>({
        Comment: '',
    });
    const handleInputChange = (field: string, value: any) => {
        setInputValues((prevValues) => ({ ...prevValues, [field]: value }));
    };
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        loderData();
    }, []);
    const loderData = async () => {
        try {
            setLoading(true);

            if (access_token) {
                const user = 'Admin';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user', user);

                const response = await fetch(`${API_BASE_URL}/billing/getCotravAllAdminOfflineBills`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                setLoading(false); // Set loading state to false when data fetching is complete
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
            setLoading(false); // Ensure loading state is set to false in case of error
        }
    };
    useEffect(() => {
        // Fetch data from API
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            if (access_token) {
                // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token

                const formData = new URLSearchParams();
                const user = 'Admin';
                const type = '0';

                formData.append('access_token', access_token);
                formData.append('user', user);
                formData.append('type', type);

                // Fetch data from API

                const response = await fetch(`${API_BASE_URL}/billing/getCotravAllAdminOfflineBills`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const responseData = await response.json();
                const data = responseData.response;
                const unassignedbookings = data.Bills;
                // console.log(unassignedbookings);

                if (Array.isArray(unassignedbookings)) {
                    setUnAssignedRecords(unassignedbookings);
                    setUnAssignedRecordsData(unassignedbookings.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }
            }
        } catch (error) {
            // console.error('Error fetching data');
        }
    };
    useEffect(() => {
        // Fetch data from API
        assignedData();
    }, []);

    const assignedData = async () => {
        try {
            if (access_token) {
                // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token

                const formData = new URLSearchParams();
                const user = 'Admin';
                const type = '1';

                formData.append('access_token', access_token);
                formData.append('user', user);
                formData.append('type', type);

                //  console.log(formData.toString());
                const response = await fetch(`${API_BASE_URL}/billing/getCotravAllAdminOfflineBills`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const responseData = await response.json();
                const data = responseData.response;
                const assignedbookings = data.Bills;
                // console.log(responseData);

                if (Array.isArray(assignedbookings)) {
                    setAssignedRecords(assignedbookings);
                    setAssignedRecordsData(assignedbookings.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }
            }
        } catch (error) {
            // console.error('Error fetching data');
        }
    };
    useEffect(() => {
        setPage(1);
    }, [pageSize]);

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
            [item.bill_reference_no, item.tax_invoice_id, item.services_billed, item.reimbursement_amount, item.basic_value, item.gst, item.bill_amount,item.status, item.passenger_details].some((value) =>
                value?.toString().toLowerCase().includes(lowerSearch)
            )
        );
        setFilteredUnAssignedRecords(filtered);

        setPage(1);
    }, [search, unassignedRecords]);

    useEffect(() => {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        const sortedData = sortRecords(filteredUnassignedRecords, sortStatus);

        setUnAssignedRecordsData(sortedData.slice(start, end));
    }, [filteredUnassignedRecords, sortStatus, page, pageSize]);

    //assigned
    useEffect(() => {
        const lowerSearch = search.toLowerCase();
        const filtered = assignedRecords.filter((item) =>
          [item.bill_reference_no, item.tax_invoice_id, item.services_billed, item.reimbursement_amount, item.basic_value, item.gst, item.bill_amount,item.status, item.passenger_details].some((value) =>
                value?.toString().toLowerCase().includes(lowerSearch)
            )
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

    //Archived
    useEffect(() => {
        const lowerSearch = search.toLowerCase();
        const filtered = archivedRecords.filter((item) =>
            [item.bill_reference_no, item.tax_invoice_id, item.services_billed, item.reimbursement_amount, item.basic_value, item.gst, item.bill_amount,item.status, item.passenger_details].some((value) =>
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

        setArchivedRecordsData(sortedData.slice(start, end));
    }, [filteredArchivedRecords, sortStatus, page, pageSize]);

    //Partial Records
    useEffect(() => {
        const lowerSearch = search.toLowerCase();
        const filtered = partialrecords.filter((item) =>
             [item.bill_reference_no, item.tax_invoice_id, item.services_billed, item.reimbursement_amount, item.basic_value, item.gst, item.bill_amount,item.status, item.passenger_details].some((value) =>
                value?.toString().toLowerCase().includes(lowerSearch)
            )
        );
        setFilteredPartialRecords(filtered);

        setPage(1);
    }, [search, partialrecords]);

    useEffect(() => {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        const sortedData = sortRecords(filteredPartialrecords, sortStatus);

        setPratialBillsRecordsData(sortedData.slice(start, end));
    }, [filteredPartialrecords, sortStatus, page, pageSize]);

    //Paid Records
    useEffect(() => {
        const lowerSearch = search.toLowerCase();
        const filtered = paidrecords.filter((item) =>
           [item.bill_reference_no, item.tax_invoice_id, item.services_billed, item.reimbursement_amount, item.basic_value, item.gst, item.bill_amount,item.status, item.passenger_details].some((value) =>
                value?.toString().toLowerCase().includes(lowerSearch)
            )
        );
        setFilteredPaidRecords(filtered);

        setPage(1);
    }, [search, paidrecords]);

    useEffect(() => {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        const sortedData = sortRecords(filteredPaidrecords, sortStatus);

        setPaidBillsRecordsData(sortedData.slice(start, end));
    }, [filteredPaidrecords, sortStatus, page, pageSize]);

    useEffect(() => {
        // Fetch data from API
        fetchData2();
    }, []);
    const fetchData2 = async () => {
        try {
            if (access_token) {
                //const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token
                const User = 'Admin'; // Replace this with your actual status
                const type = '2';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user', User);
                formData.append('type', type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/billing/getCotravAllAdminOfflineBills`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const responseData = await response.json();
                const data = responseData.response;
                const bookings = data.Bills;
                // console.log(responseData);

                if (Array.isArray(bookings)) {
                    setArchivedRecords(bookings);
                    setArchivedRecordsData(bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
        } catch (error) {
            // console.error('Error fetching data');
        }
    };

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        // Fetch data from API
        fetchData3();
    }, []);
    const fetchData3 = async () => {
        try {
            if (access_token) {
                //const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token
                const User = 'Admin'; // Replace this with your actual status
                const type = '3';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user', User);
                formData.append('type', type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/billing/getCotravAllAdminOfflineBills`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const responseData = await response.json();
                const data = responseData.response;
                const bookings = data.Bills;
                // console.log(responseData);

                if (Array.isArray(bookings)) {
                    setPartialRecords(bookings);
                    setPratialBillsRecordsData(bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
        } catch (error) {
            // console.error('Error fetching data');
        }
    };

    useEffect(() => {
        // Fetch data from API
        fetchData4();
    }, []);
    const fetchData4 = async () => {
        try {
            if (access_token) {
                //const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token
                const User = 'Admin'; // Replace this with your actual status
                const type = '4';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user', User);
                formData.append('type', type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/billing/getCotravAllAdminOfflineBills`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const responseData = await response.json();
                const data = responseData.response;
                const bookings = data.Bills;
                // console.log(responseData);

                if (Array.isArray(bookings)) {
                    setPaidRecords(bookings);
                    setPaidBillsRecordsData(bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
        } catch (error) {
            // console.error('Error fetching data');
        }
    };

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const options: Intl.DateTimeFormatOptions = {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            // hour: '2-digit',
            // minute: '2-digit',
            // hour12: true,
        };
        const formattedDate = date.toLocaleDateString('en-GB', options).replace(',', '');
        return formattedDate;
    };
    function formatDateRange(dateRange: any) {
        const formatDate = (inputDate: any) => {
            const date = new Date(inputDate);
            const day = date.getDate();
            const month = date.toLocaleString('default', { month: 'short' });
            const year = date.getFullYear();
            return `${day} ${month} ${year}`;
        };

        // Split the range into two dates
        const [startDate, endDate] = dateRange.split(' - ');

        // Format each date and join them with "to"
        return (
            <>
                {formatDate(startDate)} <br /> to <br /> {formatDate(endDate)}
            </>
        );
    }
    const [modal5, setModal5] = useState(false);
    const [selectedRowData, setSelectedRowData] = useState<RowData | null>(null);
    const handleReject = (rowData: RowData) => {
        setSelectedRowData(rowData); // Store the rowData in state
        setModal5(true); // Open the modal
    };
    const handleClear = async () => {
        setModal5(false);
        setInputValues({
            Comment: '',
        });
    };
    const handleVerify = async (rowData: any) => {
        const { id } = rowData; // Direct destructuring of 'id'

        try {
            if (access_token) {
                const formData = new URLSearchParams();
                const user = 'Admin';
                formData.append('access_token', access_token);
                formData.append('verify_bill_id', id); // Use 'id' directly
                formData.append('user', user);
                formData.append('comment', InputValues.Comment);

                // Confirm action via Swal
                const confirmation = await Swal.fire({
                    title: 'Verify Bill',
                    html: `<span style="color: green;">Are you sure you want to verify this bill?</span>`,
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts',
                });

                // If confirmed, send POST request
                if (confirmation.isConfirmed) {
                    const response = await fetch(`${API_BASE_URL}/billing/verifiedBill`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    if (!response.ok) {
                        // If the response status is not OK, throw an error
                        throw new Error(`Network response was not ok: ${response.statusText}`);
                    }

                    const data = await response.json();
                    // console.log(data);

                    // Check for success
                    if (data.success === '1') {
                        setModal5(false); // Close modal
                        const message = data.message || data.response?.message || 'Success message not available';

                        // Show success Swal alert
                        Swal.fire({
                            title: message,
                            // text: message,
                            customClass: 'sweet-alerts',
                        });
                        setInputValues({
                            Comment: '',
                        });
                        // window.location.reload();

                        // Optionally, reload the page or update state to reflect changes
                        // window.location.reload(); // Uncomment to reload the page
                    } else {
                        // If success is not '1', show a failure alert
                        Swal.fire({
                            title: 'Something went wrong',
                            text: data.error || 'Bill verification failed',
                            customClass: 'sweet-alerts',
                        });
                    }
                }
            }
        } catch (error) {
            // Catch any errors that occur during the fetch request or other logic
            console.error('Error during bill verification:', error);

            // Show an error alert if the request fails
            Swal.fire({
                title: 'Error',
                text: 'An error occurred while verifying the bill. Please try again.',
                customClass: 'sweet-alerts',
            });
        }
    };

    return (
        <div>
            {/* {loading ? ( 
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : ( */}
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
                                            <div className="text-sm font-bold">Bill Verification</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => handleClear()}>
                                                <IconX />
                                            </button>
                                        </div>

                                        <div className="p-5">
                                            <div className="flex sm:flex-row flex-col">
                                                <label htmlFor="horizontalAssessmentCode" className="mb-0 sm:w-1/2 sm:ltr:mr-2 rtl:ml-2">
                                                    Comment
                                                </label>
                                                <textarea
                                                    id="horizontalAssessmentCode"
                                                    // type="text"
                                                    placeholder="Enter the Comment"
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
                                                <button type="submit" className="btn btn-success test2 ltr:ml-4 rtl:mr-4" onClick={() => handleVerify(selectedRowData)}>
                                                    Save to verify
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
            <div className="panel ">
                <Tab.Group>
                    <Tab.List className="mt-3 flex flex-wrap gap-0.5 font-bold justify-center border-b border-white-light dark:border-[#191e3a]">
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
                                    Bill Data For Verfication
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
                                    Verified Billing Data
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
                                    Unpaid Bills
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
                                    Partially Paid Bills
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
                                    Paid Bills
                                    {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                </button>
                            )}
                        </Tab>
                    </Tab.List>
                    <Tab.Panels>
                        <Tab.Panel>
                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-2">
                                <div className="ltr:ml-auto rtl:mr-auto">
                                    <input type="text" className="form-input w-auto shadow" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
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
                                                accessor: 'bill_reference_no',
                                                title: 'Bill Reference No',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Bill Reference No </span>
                                                                <span className="data">{row.bill_reference_no}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.bill_reference_no; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'billing_period',
                                                title: 'Service Period ',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Service Period </span>
                                                                <span className="data">{formatDateRange(row.billing_period)}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return formatDateRange(row.billing_period); // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'services_billed',
                                                title: 'Services Billed ',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Services Billed</span>
                                                                <span className="data">{row.services_billed}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.services_billed; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'extras',
                                                title: 'Reimbursement Amount',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Reimbursement Amount </span>
                                                                <span className="data">{row.extras}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.extras; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'basic_value',
                                                title: 'Base Taxable Amount',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Base Taxable Amount </span>
                                                                <span className="data">{row.basic_value}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.basic_value; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'gst',
                                                title: 'GST',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">GST </span>
                                                                <span className="data">{row.gst}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.gst; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },

                                            {
                                                accessor: 'bill_amount',
                                                title: 'Total Amount',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Total Amount </span>
                                                                <span className="data">{row.bill_amount}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.bill_amount; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'bill_data',
                                                title: 'Supporting Excel sheet',
                                                sortable: true,
                                                render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const Data = () =>
                                                        rowData.bill_data ? (
                                                            <a href={rowData.bill_data} download style={{ color: 'blue' }}>
                                                                Download
                                                            </a>
                                                        ) : null;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Supporting Excel sheet </span>
                                                                <span className="data">{Data()}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return Data(); // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },

                                            {
                                                accessor: 'status',
                                                title: 'Payment Status',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    let statusLabel = '';
                                                    let statusStyle = {};
                                                    // Convert the status to a number (coercing if it's a string)
                                                    const status = Number(row.payment_status);

                                                    // Check the status and set the appropriate label
                                                    if (status === 1) {
                                                        statusLabel = 'PAID';
                                                        statusStyle = { color: 'green' };
                                                    } else if (status === 2) {
                                                        statusLabel = 'PARTIAL';
                                                        statusStyle = { color: 'blue' };
                                                    } else {
                                                        statusLabel = 'PENDING';
                                                        statusStyle = { color: 'orange' };
                                                    }

                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Payment Status </span>
                                                                <span className="data" style={statusStyle}>
                                                                    {statusLabel}
                                                                </span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return <span style={statusStyle}>{statusLabel}</span>; // or return an empty string or a different JSX element
                                                    }
                                                },
                                            },

                                            {
                                                accessor: 'Reject',
                                                title: 'Verify',
                                                sortable: false,
                                                render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Verify</span>
                                                                <span className="data">
                                                                    <button
                                                                        className="btn btn-success datatable-icon danger"
                                                                        onClick={() => handleReject(rowData)} // Pass rowData to handleReject
                                                                    >
                                                                        Verify
                                                                    </button>
                                                                </span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return (
                                                            <div>
                                                                <button
                                                                    className="btn btn-success "
                                                                    onClick={() => handleReject(rowData)} // Pass rowData to handleReject
                                                                >
                                                                    Verify
                                                                </button>
                                                            </div>
                                                        );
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
                                        sortStatus={sortStatus}
                                        onSortStatusChange={setSortStatus}
                                        minHeight={200}
                                        paginationText={({ from, to, totalRecords }) => `Showing ${from} to ${to} of ${totalRecords} entries`}
                                    />
                                </div>
                            )}
                        </Tab.Panel>
                        <Tab.Panel>
                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-2">
                                <div className="ltr:ml-auto rtl:mr-auto">
                                    <input type="text" className="form-input w-auto shadow" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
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
                                                accessor: 'bill_reference_no',
                                                title: 'Bill Reference No',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Bill Reference No </span>
                                                                <span className="data">{row.bill_reference_no}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.bill_reference_no; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'billing_period',
                                                title: 'Service Period ',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Service Period </span>
                                                                <span className="data">{formatDateRange(row.billing_period)}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return formatDateRange(row.billing_period); // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'services_billed',
                                                title: 'Services Billed ',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Services Billed</span>
                                                                <span className="data">{row.services_billed}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.services_billed; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'reimbursement_amount',
                                                title: 'Reimbursement Amount',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Reimbursement Amount </span>
                                                                <span className="data">{row.reimbursement_amount}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.reimbursement_amount; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'basic_value',
                                                title: 'Base Taxable Amount',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Base Taxable Amount </span>
                                                                <span className="data">{row.basic_value}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.basic_value; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },

                                            {
                                                accessor: 'gst',
                                                title: 'GST',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">GST </span>
                                                                <span className="data">{row.gst}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.gst; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'bill_amount',
                                                title: 'Total Amount',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Total Amount </span>
                                                                <span className="data">{row.bill_amount}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.bill_amount; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'bill_data',
                                                title: 'Supporting Excel sheet',
                                                sortable: true,
                                                render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const Data = () =>
                                                        rowData.bill_data ? (
                                                            <a href={rowData.bill_data} download style={{ color: 'blue' }}>
                                                                Download
                                                            </a>
                                                        ) : null;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Supporting Excel sheet </span>
                                                                <span className="data">{Data()}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return Data(); // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'bill_amount3',
                                                title: 'Verified By | Time',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const Verified = () => {
                                                        if (row.verified_by && Number(row.verified_by) !== 0) {
                                                            return (
                                                                <>
                                                                    {' '}
                                                                    {row.taxivaxi_verified_by} | {formatDate(row.taxivaxi_verified_at)}
                                                                </>
                                                            );
                                                        } else if (row.approver_id && Number(row.approver_id) !== 0) {
                                                            return (
                                                                <>
                                                                    {' '}
                                                                    {row.client_verified_by} | {formatDate(row.client_verified_at)}
                                                                </>
                                                            );
                                                        }
                                                    };

                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Verified By | Time</span>
                                                                <span className="data">{Verified()}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return Verified(); // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'status',
                                                title: 'Payment Status',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    let statusLabel = '';
                                                    let statusStyle = {};
                                                    // Convert the status to a number (coercing if it's a string)
                                                    const status = Number(row.payment_status);

                                                    // Check the status and set the appropriate label
                                                    if (status === 1) {
                                                        statusLabel = 'PAID';
                                                        statusStyle = { color: 'green' };
                                                    } else if (status === 2) {
                                                        statusLabel = 'PARTIAL';
                                                        statusStyle = { color: 'blue' };
                                                    } else {
                                                        statusLabel = 'PENDING';
                                                        statusStyle = { color: 'orange' };
                                                    }

                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Payment Status </span>
                                                                <span className="data" style={statusStyle}>
                                                                    {statusLabel}
                                                                </span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return <span style={statusStyle}>{statusLabel}</span>; // or return an empty string or a different JSX element
                                                    }
                                                },
                                            },

                                            // {
                                            //     accessor: 'bill_data',
                                            //     title: 'Bill Data',
                                            //     sortable: true,
                                            //      render: (rowData) => {
                                            //         const isMobileView = window.innerWidth <= 768;
                                            //         const data=() => (
                                            //             rowData.bill_data ? (
                                            //                 <a href={rowData.bill_data} download style={{color:'blue'}}>
                                            //                     Download
                                            //                 </a>
                                            //             ) : null
                                            //         )
                                            //         if (isMobileView) {
                                            //           return (
                                            //             <div className="table-row">
                                            //               <span className="label">Employee Email </span>
                                            //               <span className="data">{data()}</span>
                                            //             </div>
                                            //           );
                                            //         } else {
                                            //           return data(); // or return an empty string, or a different JSX element
                                            //         }
                                            //       },
                                            // },
                                            // {
                                            //     accessor: 'created_at',
                                            //     title: 'Payment Date',
                                            //     sortable: true,
                                            //     render: (row) => {
                                            //         const isMobileView = window.innerWidth <= 768;
                                            //         if (isMobileView) {
                                            //             return (
                                            //                 <div className="table-row">
                                            //                     <span className="label">Payment Date </span>
                                            //                     <span className="data">{formatDate(row.created_at)}</span>
                                            //                 </div>
                                            //             );
                                            //         } else {
                                            //             return row.created_at; // or return an empty string, or a different JSX element
                                            //         }
                                            //     },
                                            // },
                                            // {
                                            //     accessor: 'bill_amount4',
                                            //     title: 'Upload Payment Document',
                                            //     sortable: true,
                                            //     render: (row) => {
                                            //         const isMobileView = window.innerWidth <= 768;
                                            //         if (isMobileView) {
                                            //             return (
                                            //                 <div className="table-row">
                                            //                     <span className="label">Upload Payment Document</span>
                                            //                     <span className="data">{row.bill_amount4}</span>
                                            //                 </div>
                                            //             );
                                            //         } else {
                                            //             return row.bill_amount4; // or return an empty string, or a different JSX element
                                            //         }
                                            //     },
                                            // },
                                            // {
                                            //     accessor: 'bill_copy',
                                            //     title: 'Upload Payment Document,
                                            //     sortable: true,
                                            //     render: (rowData) => {
                                            //         const isMobileView = window.innerWidth <= 768;
                                            //         const billcopy=()=> (
                                            //         rowData.bill_copy ? (
                                            //             <a href={rowData.bill_copy} download style={{color:'blue'}}>
                                            //                 Download
                                            //             </a>
                                            //         ) : null
                                            //     )
                                            //         if (isMobileView) {
                                            //           return (
                                            //             <div className="table-row">
                                            //               <span className="label">Employee Email </span>
                                            //               <span className="data">{billcopy()}</span>
                                            //             </div>
                                            //           );
                                            //         } else {
                                            //           return billcopy(); // or return an empty string, or a different JSX element
                                            //         }
                                            //       },
                                            // },
                                        ]}
                                        totalRecords={filteredAssignedRecords.length}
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
                            {/* </div> */}
                        </Tab.Panel>
                        <Tab.Panel>
                            <div>
                                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-2">
                                    <div className="ltr:ml-auto rtl:mr-auto">
                                        <input type="text" className="form-input w-auto shadow" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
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
                                                    accessor: 'bill_reference_no',
                                                    title: 'Bill Reference No',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Bill Reference No </span>
                                                                    <span className="data">{row.bill_reference_no}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return row.bill_reference_no; // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'tax_invoice_id',
                                                    title: 'Tax Invoice Id',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Taxi Invoice Id </span>
                                                                    <span className="data">{row.tax_invoice_id}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return row.tax_invoice_id; // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'billing_period',
                                                    title: 'Service Period ',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Service Period </span>
                                                                    <span className="data">{formatDateRange(row.billing_period)}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return formatDateRange(row.billing_period); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'services_billed',
                                                    title: 'Services Billed ',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Services Billed </span>
                                                                    <span className="data">{row.services_billed}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return row.services_billed; // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'reimbursement_amount',
                                                    title: 'Reimbursement Amount',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Reimbursement Amount </span>
                                                                    <span className="data">{row.reimbursement_amount}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return row.reimbursement_amount; // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'basic_value',
                                                    title: 'Base Taxable Amount',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Base Taxable Amount </span>
                                                                    <span className="data">{row.basic_value}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return row.basic_value; // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },

                                                {
                                                    accessor: 'gst',
                                                    title: 'GST',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">GST </span>
                                                                    <span className="data">{row.gst}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return row.gst; // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'bill_amount',
                                                    title: 'Total Amount',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Total Amount </span>
                                                                    <span className="data">{row.bill_amount}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return row.bill_amount; // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'bill_date',
                                                    title: 'Bill Date ',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Bill date </span>
                                                                    <span className="data">{formatDate(row.bill_date)}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return formatDate(row.bill_date); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'bill_data',
                                                    title: 'Supporting Excel sheet',
                                                    sortable: true,
                                                    render: (rowData) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        const Data = () =>
                                                            rowData.bill_data ? (
                                                                <a href={rowData.bill_data} download style={{ color: 'blue' }}>
                                                                    Download
                                                                </a>
                                                            ) : null;
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Supporting Excel sheet </span>
                                                                    <span className="data">{Data()}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return Data(); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'bill_copy',
                                                    title: 'GST  E-Invoice',
                                                    sortable: true,
                                                    render: (rowData) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        const GST = () =>
                                                            rowData.bill_copy ? (
                                                                <a href={rowData.bill_copy} download target="_blank" style={{ color: 'blue' }}>
                                                                    Download
                                                                </a>
                                                            ) : null;
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">GST E-Invoice</span>
                                                                    <span className="data">{GST()}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return GST(); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'bill_voucher',
                                                    title: 'Bill Voucher',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        const Voucher = () =>
                                                            row.bill_voucher ? (
                                                                <a href={row.bill_voucher} download style={{ color: 'blue' }}>
                                                                    Download
                                                                </a>
                                                            ) : null;
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Bill Voucher</span>
                                                                    <span className="data">{Voucher()}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return Voucher(); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'bill_amount3',
                                                    title: 'Verified By | Time',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        const Verified = () => {
                                                            if (row.verified_by && Number(row.verified_by) !== 0) {
                                                                return (
                                                                    <>
                                                                        {' '}
                                                                        {row.taxivaxi_verified_by} | {formatDate(row.taxivaxi_verified_at)}
                                                                    </>
                                                                );
                                                            } else if (row.approver_id && Number(row.approver_id) !== 0) {
                                                                return (
                                                                    <>
                                                                        {' '}
                                                                        {row.client_verified_by} | {formatDate(row.client_verified_at)}
                                                                    </>
                                                                );
                                                            }
                                                        };

                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Verified By | Time</span>
                                                                    <span className="data">{Verified()}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return Verified(); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'status',
                                                    title: 'Payment Status',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        let statusLabel = '';
                                                        let statusStyle = {};
                                                        // Convert the status to a number (coercing if it's a string)
                                                        const status = Number(row.payment_status);

                                                        // Check the status and set the appropriate label
                                                        if (status === 1) {
                                                            statusLabel = 'PAID';
                                                            statusStyle = { color: 'green' };
                                                        } else if (status === 2) {
                                                            statusLabel = 'PARTIAL';
                                                            statusStyle = { color: 'blue' };
                                                        } else {
                                                            statusLabel = 'PENDING';
                                                            statusStyle = { color: 'orange' };
                                                        }

                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Payment Status </span>
                                                                    <span className="data" style={statusStyle}>
                                                                        {statusLabel}
                                                                    </span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return <span style={statusStyle}>{statusLabel}</span>; // or return an empty string or a different JSX element
                                                        }
                                                    },
                                                },

                                                // {
                                                //     accessor: 'bill_data',
                                                //     title: 'Bill Data',
                                                //     sortable: true,
                                                //      render: (rowData) => {
                                                //         const isMobileView = window.innerWidth <= 768;
                                                //         const data=() => (
                                                //             rowData.bill_data ? (
                                                //                 <a href={rowData.bill_data} download style={{color:'blue'}}>
                                                //                     Download
                                                //                 </a>
                                                //             ) : null
                                                //         )
                                                //         if (isMobileView) {
                                                //           return (
                                                //             <div className="table-row">
                                                //               <span className="label">Employee Email </span>
                                                //               <span className="data">{data()}</span>
                                                //             </div>
                                                //           );
                                                //         } else {
                                                //           return data(); // or return an empty string, or a different JSX element
                                                //         }
                                                //       },
                                                // },
                                                // {
                                                //     accessor: 'created_at',
                                                //     title: 'Payment Date',
                                                //     sortable: true,
                                                //     render: (row) => {
                                                //         const isMobileView = window.innerWidth <= 768;
                                                //         if (isMobileView) {
                                                //             return (
                                                //                 <div className="table-row">
                                                //                     <span className="label">Payment Date </span>
                                                //                     <span className="data">{formatDate(row.created_at)}</span>
                                                //                 </div>
                                                //             );
                                                //         } else {
                                                //             return row.created_at; // or return an empty string, or a different JSX element
                                                //         }
                                                //     },
                                                // },
                                                // {
                                                //     accessor: 'bill_amount4',
                                                //     title: 'Upload Payment Document',
                                                //     sortable: true,
                                                //     render: (row) => {
                                                //         const isMobileView = window.innerWidth <= 768;
                                                //         if (isMobileView) {
                                                //             return (
                                                //                 <div className="table-row">
                                                //                     <span className="label">Upload Payment Document</span>
                                                //                     <span className="data">{row.bill_amount4}</span>
                                                //                 </div>
                                                //             );
                                                //         } else {
                                                //             return row.bill_amount4; // or return an empty string, or a different JSX element
                                                //         }
                                                //     },
                                                // },
                                                // {
                                                //     accessor: 'bill_copy',
                                                //     title: 'Upload Payment Document,
                                                //     sortable: true,
                                                //     render: (rowData) => {
                                                //         const isMobileView = window.innerWidth <= 768;
                                                //         const billcopy=()=> (
                                                //         rowData.bill_copy ? (
                                                //             <a href={rowData.bill_copy} download style={{color:'blue'}}>
                                                //                 Download
                                                //             </a>
                                                //         ) : null
                                                //     )
                                                //         if (isMobileView) {
                                                //           return (
                                                //             <div className="table-row">
                                                //               <span className="label">Employee Email </span>
                                                //               <span className="data">{billcopy()}</span>
                                                //             </div>
                                                //           );
                                                //         } else {
                                                //           return billcopy(); // or return an empty string, or a different JSX element
                                                //         }
                                                //       },
                                                // },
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
                        </Tab.Panel>
                        <Tab.Panel>
                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-2">
                                <div className="ltr:ml-auto rtl:mr-auto">
                                    <input type="text" className="form-input w-auto shadow" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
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
                                        records={partialbillsRecordsData}
                                        columns={[
                                            {
                                                accessor: 'bill_reference_no',
                                                title: 'Bill Reference No',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Bill Reference No </span>
                                                                <span className="data">{row.bill_reference_no}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.bill_reference_no; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'bill_date',
                                                title: 'Taxi Invoice Id',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Tax Invoice Id </span>
                                                                <span className="data">{row.tax_invoice_id}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.tax_invoice_id; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'billing_period',
                                                title: 'Service Period',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Service Period </span>
                                                                <span className="data">{formatDateRange(row.billing_period)}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return formatDateRange(row.billing_period); // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'reimbursement_amount',
                                                title: 'Reimbursement Amount',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Reimbursement Amount </span>
                                                                <span className="data">{row.reimbursement_amount}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.reimbursement_amount; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'basic_value',
                                                title: 'Base Taxable Amount',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Base Taxable Amount </span>
                                                                <span className="data">{row.basic_value}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.basic_value; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },

                                            {
                                                accessor: 'gst',
                                                title: 'GST',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">GST </span>
                                                                <span className="data">{row.gst}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.gst; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'bill_amount',
                                                title: 'Total Amount',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Total Amount </span>
                                                                <span className="data">{row.bill_amount}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.bill_amount; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'bill_date',
                                                title: 'Bill Date',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Bill Date </span>
                                                                <span className="data">{formatDate(row.bill_date)}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return formatDate(row.bill_date); // or return an empty string, or a different JSX element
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
                                                                <span className="label">Payment Date </span>
                                                                <span className="data">{formatDate(row.payment_date)}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return formatDate(row.payment_date); // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'bill_data',
                                                title: 'Supporting Excel sheet',
                                                sortable: true,
                                                render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const Data = () =>
                                                        rowData.bill_data ? (
                                                            <a href={rowData.bill_data} download style={{ color: 'blue' }}>
                                                                Download
                                                            </a>
                                                        ) : null;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Supporting Excel sheet </span>
                                                                <span className="data">{Data()}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return Data(); // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'bill_copy',
                                                title: 'GST E-Invoice',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const GST = () =>
                                                        row.bill_copy ? (
                                                            <a href={row.bill_copy} download style={{ color: 'blue' }}>
                                                                Download
                                                            </a>
                                                        ) : null;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">GST E-Invoice</span>
                                                                <span className="data">{GST()}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return GST(); // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'bill_voucher',
                                                title: 'Bill Voucher',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const Voucher = () =>
                                                        row.bill_voucher ? (
                                                            <a href={row.bill_voucher} download style={{ color: 'blue' }}>
                                                                Download
                                                            </a>
                                                        ) : null;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Bill Voucher</span>
                                                                <span className="data">{Voucher()}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return Voucher(); // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'bill_amount3',
                                                title: 'Verified By | Time',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const Verified = () => {
                                                        if (row.verified_by && Number(row.verified_by) !== 0) {
                                                            return (
                                                                <>
                                                                    {' '}
                                                                    {row.taxivaxi_verified_by} | {formatDate(row.taxivaxi_verified_at)}
                                                                </>
                                                            );
                                                        } else if (row.approver_id && Number(row.approver_id) !== 0) {
                                                            return (
                                                                <>
                                                                    {' '}
                                                                    {row.client_verified_by} | {formatDate(row.client_verified_at)}
                                                                </>
                                                            );
                                                        }
                                                    };

                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Verified By | Time</span>
                                                                <span className="data">{Verified()}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return Verified(); // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'status',
                                                title: 'Payment Status',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    let statusLabel = '';
                                                    let statusStyle = {};
                                                    // Convert the status to a number (coercing if it's a string)
                                                    const status = Number(row.payment_status);

                                                    // Check the status and set the appropriate label
                                                    if (status === 1) {
                                                        statusLabel = 'PAID';
                                                        statusStyle = { color: 'green' };
                                                    } else if (status === 2) {
                                                        statusLabel = 'PARTIAL';
                                                        statusStyle = { color: 'blue' };
                                                    } else {
                                                        statusLabel = 'PENDING';
                                                        statusStyle = { color: 'orange' };
                                                    }

                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Payment Status </span>
                                                                <span className="data" style={statusStyle}>
                                                                    {statusLabel}
                                                                </span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return <span style={statusStyle}>{statusLabel}</span>; // or return an empty string or a different JSX element
                                                    }
                                                },
                                            },

                                            // {
                                            //     accessor: 'bill_data',
                                            //     title: 'Bill Data',
                                            //     sortable: true,
                                            //      render: (rowData) => {
                                            //         const isMobileView = window.innerWidth <= 768;
                                            //         const data=() => (
                                            //             rowData.bill_data ? (
                                            //                 <a href={rowData.bill_data} download style={{color:'blue'}}>
                                            //                     Download
                                            //                 </a>
                                            //             ) : null
                                            //         )
                                            //         if (isMobileView) {
                                            //           return (
                                            //             <div className="table-row">
                                            //               <span className="label">Employee Email </span>
                                            //               <span className="data">{data()}</span>
                                            //             </div>
                                            //           );
                                            //         } else {
                                            //           return data(); // or return an empty string, or a different JSX element
                                            //         }
                                            //       },
                                            // },
                                            // {
                                            //     accessor: 'created_at',
                                            //     title: 'Payment Date',
                                            //     sortable: true,
                                            //     render: (row) => {
                                            //         const isMobileView = window.innerWidth <= 768;
                                            //         if (isMobileView) {
                                            //             return (
                                            //                 <div className="table-row">
                                            //                     <span className="label">Payment Date </span>
                                            //                     <span className="data">{formatDate(row.created_at)}</span>
                                            //                 </div>
                                            //             );
                                            //         } else {
                                            //             return row.created_at; // or return an empty string, or a different JSX element
                                            //         }
                                            //     },
                                            // },
                                            // {
                                            //     accessor: 'bill_amount4',
                                            //     title: 'Upload Payment Document',
                                            //     sortable: true,
                                            //     render: (row) => {
                                            //         const isMobileView = window.innerWidth <= 768;
                                            //         if (isMobileView) {
                                            //             return (
                                            //                 <div className="table-row">
                                            //                     <span className="label">Upload Payment Document</span>
                                            //                     <span className="data">{row.bill_amount4}</span>
                                            //                 </div>
                                            //             );
                                            //         } else {
                                            //             return row.bill_amount4; // or return an empty string, or a different JSX element
                                            //         }
                                            //     },
                                            // },
                                            // {
                                            //     accessor: 'bill_copy',
                                            //     title: 'Upload Payment Document,
                                            //     sortable: true,
                                            //     render: (rowData) => {
                                            //         const isMobileView = window.innerWidth <= 768;
                                            //         const billcopy=()=> (
                                            //         rowData.bill_copy ? (
                                            //             <a href={rowData.bill_copy} download style={{color:'blue'}}>
                                            //                 Download
                                            //             </a>
                                            //         ) : null
                                            //     )
                                            //         if (isMobileView) {
                                            //           return (
                                            //             <div className="table-row">
                                            //               <span className="label">Employee Email </span>
                                            //               <span className="data">{billcopy()}</span>
                                            //             </div>
                                            //           );
                                            //         } else {
                                            //           return billcopy(); // or return an empty string, or a different JSX element
                                            //         }
                                            //       },
                                            // },
                                        ]}
                                        totalRecords={filteredPartialrecords.length}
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
                            {/* </div> */}
                        </Tab.Panel>
                        <Tab.Panel>
                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-2">
                                <div className="ltr:ml-auto rtl:mr-auto">
                                    <input type="text" className="form-input w-auto shadow" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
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
                                        records={paidbillsRecordsData}
                                        columns={[
                                            {
                                                accessor: 'bill_reference_no',
                                                title: 'Bill Reference No',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Bill Reference No </span>
                                                                <span className="data">{row.bill_reference_no}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.bill_reference_no; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'tax_invoice_id',
                                                title: 'Taxi Invoice Id',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Tax Invoice Id </span>
                                                                <span className="data">{row.tax_invoice_id}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.tax_invoice_id; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'billing_period',
                                                title: 'Service Period',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Service Period</span>
                                                                <span className="data">{formatDateRange(row.billing_period)}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return formatDateRange(row.billing_period); // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'services_billed',
                                                title: 'Services Billed',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Services Billed</span>
                                                                <span className="data">{row.services_billed}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.services_billed; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'reimbursement_amount',
                                                title: 'Reimbursement Amount',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Reimbursement Amount </span>
                                                                <span className="data">{row.reimbursement_amount}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.reimbursement_amount; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'basic_value',
                                                title: 'Base Taxable Amount',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Base Taxable Amount </span>
                                                                <span className="data">{row.basic_value}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.basic_value; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },

                                            {
                                                accessor: 'gst',
                                                title: 'GST',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">GST </span>
                                                                <span className="data">{row.gst}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.gst; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'bill_amount',
                                                title: 'Total Amount',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Total Amount </span>
                                                                <span className="data">{row.bill_amount}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.bill_amount; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'bill_date',
                                                title: 'Bill Date',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Bill Date </span>
                                                                <span className="data">{formatDate(row.bill_date)}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return formatDate(row.bill_date); // or return an empty string, or a different JSX element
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
                                                accessor: 'bill_data',
                                                title: 'Supporting Excel sheet',
                                                sortable: true,
                                                render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const Data = () =>
                                                        rowData.bill_data ? (
                                                            <a href={rowData.bill_data} download style={{ color: 'blue' }}>
                                                                Download
                                                            </a>
                                                        ) : null;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Supporting Excel sheet </span>
                                                                <span className="data">{Data()}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return Data(); // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'bill_copy',
                                                title: 'GST  E-Invoice ',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const GST = () =>
                                                        row.bill_copy ? (
                                                            <a href={row.bill_copy} download style={{ color: 'blue' }}>
                                                                Download
                                                            </a>
                                                        ) : null;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">GST E-Invoice </span>
                                                                <span className="data">{GST()}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return GST(); // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'bill_voucher',
                                                title: 'Bill Voucher',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const Voucher = () =>
                                                        row.bill_voucher ? (
                                                            <a href={row.bill_voucher} download style={{ color: 'blue' }}>
                                                                Download
                                                            </a>
                                                        ) : null;
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Bill Voucher</span>
                                                                <span className="data">{Voucher()}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return Voucher(); // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'billing_period',
                                                title: 'Verfied By | Time',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const Verified = () => {
                                                        if (row.verified_by && Number(row.verified_by) !== 0) {
                                                            return (
                                                                <>
                                                                    {' '}
                                                                    {row.taxivaxi_verified_by} | {formatDate(row.taxivaxi_verified_at)}
                                                                </>
                                                            );
                                                        } else if (row.approver_id && Number(row.approver_id) !== 0) {
                                                            return (
                                                                <>
                                                                    {' '}
                                                                    {row.client_verified_by} | {formatDate(row.client_verified_at)}
                                                                </>
                                                            );
                                                        }
                                                    };
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Verified By | Time </span>
                                                                <span className="data">{Verified()}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return Verified(); // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            {
                                                accessor: 'status',
                                                title: 'Payment Status',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    let statusLabel = '';
                                                    let statusStyle = {};
                                                    // Convert the status to a number (coercing if it's a string)
                                                    const status = Number(row.payment_status);

                                                    // Check the status and set the appropriate label
                                                    if (status === 1) {
                                                        statusLabel = 'PAID';
                                                        statusStyle = { color: 'green' };
                                                    } else if (status === 2) {
                                                        statusLabel = 'PARTIAL';
                                                        statusStyle = { color: 'blue' };
                                                    } else {
                                                        statusLabel = 'PENDING';
                                                        statusStyle = { color: 'orange' };
                                                    }

                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Payment Status </span>
                                                                <span className="data" style={statusStyle}>
                                                                    {statusLabel}
                                                                </span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return <span style={statusStyle}>{statusLabel}</span>; // or return an empty string or a different JSX element
                                                    }
                                                },
                                            },
                                        ]}
                                        totalRecords={filteredPaidrecords.length}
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
                            {/* </div> */}
                        </Tab.Panel>
                    </Tab.Panels>
                </Tab.Group>
            </div>
            {/* )} */}
        </div>
    );
};

export default Bills;
