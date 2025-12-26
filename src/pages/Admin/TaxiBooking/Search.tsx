import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../../store';
import { setPageTitle } from '../../../store/themeConfigSlice';
import IconBell from '../../../components/Icon/IconBell';
import { useLocation, useNavigate } from 'react-router-dom';
import IconSearch from '../../../components/Icon/IconSearch';
import { API_BASE_URL } from '../../API';
import useAuth from '../../UseAuth';
import Flatpickr from 'react-flatpickr';
import { format } from 'date-fns'; // Import date-fns to handle date formatting
import 'flatpickr/dist/flatpickr.css';
import IconLoader from '../../../components/Icon/IconLoader';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '../../../components/Icon/IconX';
import Swal from 'sweetalert2';

interface RowData {
    [key: string]: string;
    reference_no: string;
    pickup_location: string;
    pickup_datetime: string;
}
interface Spoc {
    id: number;
    user_name: string;
    subgroup_name: string;
}
interface InputState {
    reference_no: string;
    pickup_location: string;
    pickup_datetime: string;
    spoc_name: string;
    invoice_status: any;
    date: string;
    reference_no2: string;
    pickup_location2: string;
    pickup_datetime2: string;
    spoc_name2: string;
    date2: string;
}
const SerchTaxi: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Search Taxi'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');
    const [modal2, setModal2] = useState(false);
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState<RowData[]>([]);
    const [recordsData, setRecordsData] = useState<RowData[]>([]);
    const [search, setSearch] = useState('');
    const access_token = localStorage.getItem('admin_access_token');
    const [loading, setLoading] = useState(true); // State to track loading
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'reference_no', direction: 'asc' });

    const [spoc, setSpoc] = useState<Spoc[]>([]);
    const [InputValues, setInputValues] = useState<InputState>({
        reference_no: '',
        pickup_datetime: '',
        spoc_name: '',
        pickup_location: '',
        date: '',
        reference_no2: '',
        invoice_status: '',
        pickup_datetime2: '',
        spoc_name2: '',
        pickup_location2: '',
        date2: '',
    });
    const handleInputChange = async (fieldName: keyof InputState, value: string) => {
        setInputValues((prevValues) => ({ ...prevValues, [fieldName]: value }));
    };
    const location = useLocation();
    useEffect(() => {
        if (location.state && location.state.InputValues) {
            setInputValues(location.state.InputValues);
            // console.log(InputValues);
        }
    }, [location.state]);
    useEffect(() => {
        // Fetch data from API
        fetchspocData();
    }, []);
    // console.log(access_token);
    const fetchspocData = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // Fetch data from API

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
                // console.log(data);
                setSpoc(data);
            }
        } catch (error) {
            console.error('Error fetching data');
        }
    };

    useEffect(() => {
        if (InputValues.reference_no || InputValues.pickup_location || InputValues.invoice_status || InputValues.date || InputValues.spoc_name) {
            fetchData();
        }
    }, [InputValues]);
    // console.log(access_token);

    const fetchData = async () => {
        try {
            // Ensure access_token exists before proceeding
            if (!access_token) {
                Swal.fire({
                    title: 'Authentication Error',
                    text: 'Access token is missing or invalid.',
                    customClass: 'sweet-alerts',
                    confirmButtonText: 'OK',
                });
                return;
            }

            setLoading(true); // Start loading state

            const user = 'cadmin';
            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
            formData.append('user', user);
            formData.append('booking_id', InputValues.reference_no);
            formData.append('pickup_date', InputValues.date);
            formData.append('spoc_name', InputValues.spoc_name);
            formData.append('pickup_location', InputValues.pickup_location);
            formData.append('invoice_status', InputValues.invoice_status);


            // console.log(formData.toString());
            const response = await fetch(`${API_BASE_URL}/search/searchTaxiBookings`, {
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
            if (responseData.success === '1') {
                const bookings = responseData.response.Bookings;

                if (Array.isArray(bookings)) {
                    setInitialRecords(bookings); // Set all fetched records
                    setRecordsData(bookings.slice(0, pageSize)); // Set data for the current page
                } else {
                    console.error('Error: Response data is not an array');
                }
            } else {
                Swal.fire({
                    title: 'No Results Found',
                    text: responseData.error || 'No matching bookings found. Please try different criteria.',
                    customClass: 'sweet-alerts',
                    confirmButtonText: 'OK',
                });
            }
        } catch (error) {
            console.error('Error fetching data:', error);
            Swal.fire({
                title: 'Error',
                text: 'An error occurred while fetching data. Please try again later.',
                customClass: 'sweet-alerts',
                confirmButtonText: 'OK',
            });
        } finally {
            setLoading(false); // Ensure loading state is reset
        }
    };

    // console.log(InputValues.reference_no2);
    const handleSearch = async () => {
        try {
            // Check if all fields are empty before making the API request
            const { reference_no2, pickup_location2, date2, spoc_name2 } = InputValues;
            if (!reference_no2 && !pickup_location2 && !date2 && !spoc_name2) {
                Swal.fire({
                    title: 'Field Required',
                    text: 'Please fill in at least one field to proceed.',
                    customClass: 'sweet-alerts',
                    confirmButtonText: 'OK',
                });
                return; // Stop further execution
            }

            if (!access_token) {
                Swal.fire({
                    title: 'Authentication Error',
                    text: 'Access token is missing or invalid.',
                    customClass: 'sweet-alerts',
                    confirmButtonText: 'OK',
                });
                return;
            }

            setLoading(true); // Set loading state to true while fetching data

            const user = 'cadmin';
            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
            formData.append('user', user);
            formData.append('booking_id', InputValues.reference_no2);
            formData.append('pickup_date', InputValues.date2);
            formData.append('spoc_name', InputValues.spoc_name2);
            formData.append('pickup_location', InputValues.pickup_location2);
            formData.append('invoice_status', InputValues.invoice_status);


            // console.log(formData.toString());
            const response = await fetch(`${API_BASE_URL}/search/searchTaxiBookings`, {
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

            if (response.ok && responseData.success === '1') {
                const bookings = responseData.response.Bookings;

                if (Array.isArray(bookings)) {
                    setInitialRecords(bookings);
                    setRecordsData(bookings.slice(0, pageSize)); // Adjust page size as needed
                } else {
                    console.error('Error: Response data is not an array');
                }

                // Reset modal and input values after successful fetch
                setModal2(false);
                setInputValues({
                    reference_no: '',
                    pickup_datetime: '',
                    spoc_name: '',
                    pickup_location: '',
                    date: '',
                    invoice_status: '',
                    reference_no2: '',
                    pickup_datetime2: '',
                    spoc_name2: '',
                    pickup_location2: '',
                    date2: '',
                });
            } else {
                Swal.fire({
                    title: 'No result found',
                    text: responseData.error || 'Something went wrong. Please try again later.',
                    customClass: 'sweet-alerts',
                    confirmButtonText: 'OK',
                });
            }
        } catch (error) {
            console.error('Error fetching data:', error);
            Swal.fire({
                title: 'Error',
                text: 'An error occurred while fetching data. Please try again later.',
                customClass: 'sweet-alerts',
                confirmButtonText: 'OK',
            });
        } finally {
            setLoading(false); // Ensure loading is stopped in both success and error cases
        }
    };
    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData([...initialRecords.slice(from, to)]);
    }, [page, pageSize, initialRecords]);
    useEffect(() => {
        const filteredData = initialRecords.filter((item) => Object.values(item).some((value) => value && typeof value === 'string' && value.toLowerCase().includes(search.toLowerCase())));
        setRecordsData(filteredData.slice(0, pageSize));
        setPage(1);
    }, [search]);

    useEffect(() => {
        const sortedData = [...initialRecords].sort((a, b) => {
            if (a[sortStatus.columnAccessor] < b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? -1 : 1;
            }
            if (a[sortStatus.columnAccessor] > b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });
        setRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus]);

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const options: Intl.DateTimeFormatOptions = {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
        };
        const formattedDate = date.toLocaleDateString('en-GB', options).replace(',', '');
        return formattedDate;
    };
    const handle = (fieldName: keyof InputState, value: string) => {
        setInputValues((prevValues) => ({
            ...prevValues,
            [fieldName]: value,
        }));
    };
    const handleClear = () => {
        setModal2(false);
        setInputValues({
            reference_no: '',
            pickup_datetime: '',
            spoc_name: '',
            pickup_location: '',
            date: '',
            invoice_status: '',
            reference_no2: '',
            pickup_datetime2: '',
            spoc_name2: '',
            pickup_location2: '',
            date2: '',
        });
    };
    const handleSearchDeatils = (rowData: RowData) => {
        // Navigate to home page with data
        const url = `/Admin/Taxi/view/${rowData.id}`;
        window.open(url, '_blank');
    };
    return (
        <div>
            <div className="panel mt-6">
                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                    <h5 className="font-semibold text-sm dark:text-white-light test">Search Taxi Bookings</h5>

                    <div className="ltr:ml-auto rtl:mr-auto flex">
                        <input type="text" className="form-input" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                    </div>
                    <button className="btn btn-dark test2  btn-sm" onClick={() => setModal2(true)}>
                        Advance Search
                    </button>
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
                                                <div className="text-sm font-bold">Search Taxi Booking</div>
                                                <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={handleClear}>
                                                    <IconX />
                                                </button>
                                            </div>
                                            <div className="p-5">
                                                <form className="space-y-5 ml-2 item-center ">
                                                    <div className="flex sm:flex-row flex-col">
                                                        <label htmlFor="horizontalEmail" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Booking ID
                                                        </label>
                                                        <input
                                                            id="Booing_id"
                                                            type="text"
                                                            placeholder="Booking ID"
                                                            className="form-input text-white-dark"
                                                            value={InputValues.reference_no2}
                                                            onChange={(e) => handleInputChange('reference_no2', e.target.value)}
                                                        />
                                                    </div>
                                                    <div className="flex sm:flex-row flex-col">
                                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Pickup Location
                                                        </label>
                                                        <input
                                                            id="horizontalPassword"
                                                            type="text"
                                                            placeholder="pickup location"
                                                            className="form-input text-white-dark"
                                                            value={InputValues.pickup_location2}
                                                            onChange={(e) => handleInputChange('pickup_location2', e.target.value)}
                                                        />
                                                    </div>
                                                    <div className="flex sm:flex-row flex-col">
                                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Pickup Date
                                                        </label>
                                                        <Flatpickr
                                                            data-enable-time
                                                            options={{
                                                                enableTime: false, // Disable time selection
                                                                dateFormat: 'd-m-Y', // Show as DD-MM-YYYY
                                                                position: isRtl ? 'auto right' : 'auto left',
                                                            }}
                                                            value={InputValues.date2 ? new Date(InputValues.date2) : ''} // Ensure value is a valid Date or an empty string
                                                            onChange={(date: Date[]) => {
                                                                // Format the date as 'YYYY-MM-DD' and update the state
                                                                const formattedDate = format(date[0], 'yyyy-MM-dd'); // Convert to 'YYYY-MM-DD'
                                                                handleInputChange('date2', formattedDate); // Pass the formatted date to the handler
                                                            }}
                                                            placeholder="dd-mm-yyyy"
                                                            className="form-input text-white-dark"
                                                        />
                                                    </div>
                                                    <div className="flex sm:flex-row flex-col">
                                                        <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Select Spoc
                                                        </label>
                                                        <input
                                                            id="horizontalPassword"
                                                            type="text"
                                                            placeholder="Spoc Name"
                                                            className="form-input text-white-dark"
                                                            value={InputValues.spoc_name2}
                                                            onChange={(e) => handleInputChange('spoc_name2', e.target.value)}
                                                        />
                                                        {/* <select
                                            id="ctnSelect1"
                                            className="form-select text-white-dark"
                                            value={inputValues.spoc_name}
                                            onChange={(e) => handleInputChange('spoc_name', e.target.value)}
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
                                                    {/* <div className="flex sm:flex-row flex-col">
                          <label htmlFor="horizontalPassword" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                            Operator Name
                          </label>
                          <input
                            id="horizontalPassword"
                            type="text"
                            placeholder="Operation Name"
                            className="form-input text-white-dark"
                          // value={inputValues.operation_name}
                          // onChange={(e) => handleInputChange('operation_name', e.target.value)}
                          />
                        </div> */}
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
                {/* {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (  */}
                <div className="datatables">
                    <DataTable
                        highlightOnHover
                        className={`${isRtl ? 'whitespace-wrap table-hover' : 'whitespace-wrap table-hover'}`}
                        records={recordsData}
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
                                                    <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleSearchDeatils(rowData)}>
                                                        {rowData.reference_no}
                                                    </a>
                                                </span>
                                            </div>
                                        );
                                    } else {
                                        return (
                                            <span className="data ">
                                                {' '}
                                                <a className=" cursor-pointer hover:underline  color-text" onClick={() => handleSearchDeatils(rowData)}>
                                                    {rowData.reference_no}
                                                </a>
                                            </span>
                                        ); // or return an empty string, or a different JSX element
                                    }
                                },
                            },
                            {
                                accessor: 'tour_type_name',
                                title: 'Tour Type (Requested Taxi)',
                                sortable: true,
                                render: (rowData: RowData) => {
                                    if (rowData.tour_type == '1') {
                                        return <span>Local({rowData.taxi_type_name})</span>;
                                    } else if ((rowData.tour_type = '2')) {
                                        return <span>OutStation({rowData.taxi_type_name})</span>;
                                    }
                                },
                            },
                            { accessor: 'city_name', title: 'City', sortable: true },
                            { accessor: 'spoc_name', title: 'Spoc Name', sortable: true },
                            { accessor: 'pickup_location', title: 'Pickup Location', sortable: true },
                            { accessor: 'drop_location', title: 'Drop Location', sortable: true },
                            { accessor: 'booking_date', title: 'Booking Date|Time', sortable: true, render: (rowData: RowData) => formatDate(rowData.booking_date) },
                            { accessor: 'pickup_datetime', title: 'Pickup Date|Time', sortable: true, render: (rowData: RowData) => formatDate(rowData.pickup_datetime) },
                            {
                                accessor: 'status_auth1',
                                title: 'Client Approval Status',
                                sortable: true,
                                render: (rowData: RowData) => {
                                    if (rowData.status_auth1 == '2') {
                                        return <span style={{ color: 'red' }}>Cancelled | SPOC</span>;
                                    } else if (rowData.status_auth1 == '0' && rowData.status_auth1 == '0') {
                                        return <span style={{ color: 'orange' }}>Pending | Approver</span>;
                                    } else if (rowData.status_auth1 == '2' || rowData.status_auth1 == '2') {
                                        return <span style={{ color: 'red' }}>Rejected | Approver</span>;
                                    } else {
                                        <span style={{ color: 'green' }}>Approved</span>;
                                    }
                                },
                            },
                            {
                                accessor: 'status_auth_taxivaxi',
                                title: ' Cotrav Status',
                                sortable: true,
                                render: (rowData: RowData) => {
                                    if (rowData.status_auth_taxivaxi === '0') {
                                        return <span style={{ color: 'orange' }}>Pending</span>;
                                    } else if (rowData.status_auth_taxivaxi === '1') {
                                        return <span style={{ color: 'blue' }}>Accepted</span>;
                                    } else if (rowData.status_auth_taxivaxi === '2') {
                                        return <span style={{ color: 'red' }}>Rejected</span>;
                                    } else {
                                        return <span style={{ color: 'green' }}>Assigned</span>;
                                    }
                                    return null; // Return null or a default value if the status is not 0 or 1
                                },
                            },
                            {
                                accessor: 'driver',
                                title: ' Taxi/Driver Details',
                                sortable: true,
                                render: (rowData: RowData) => {
                                    if (rowData.is_assign == '1') {
                                        return (
                                            <span>
                                                {rowData.driver_name}
                                                <br />({rowData.driver_contact})
                                            </span>
                                        );
                                    }
                                },
                            },
                            {
                                accessor: 'spoc details',
                                title: 'SPOC Details',
                                sortable: true,
                                render: (rowData: RowData) => (
                                    <span>
                                        {rowData.spoc_name}
                                        <br />({rowData.spoc_contact})
                                    </span>
                                ),
                            },
                            {
                                accessor: 'employee_name',
                                title: 'Passenger Details',
                                sortable: true,
                                render: (rowData: RowData) => (
                                    <span>
                                        {rowData.employee_name}
                                        <br />({rowData.employee_contact})
                                    </span>
                                ),
                            },
                            {
                                accessor: '',
                                title: 'Details',
                                sortable: true,
                                render: (rowData: RowData) => {
                                    return (
                                        <div onClick={() => handleSearchDeatils(rowData)}>
                                            {' '}
                                            <IconSearch />
                                        </div>
                                    );
                                },
                            },
                        ]}
                        totalRecords={initialRecords.length}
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
                {/* )} */}
            </div>
        </div>
    );
};

export default SerchTaxi;
