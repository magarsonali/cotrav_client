import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState } from 'react';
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
    date: string;
}
const SerchTaxi: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Search Taxi'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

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
    });
    const handleInputChange = async (fieldName: keyof InputState, value: string) => {
        setInputValues((prevValues) => ({ ...prevValues, [fieldName]: value }));
    };
    const location = useLocation();
    useEffect(() => {
        if (location.state && location.state.InputValues) {
            setInputValues(location.state.InputValues);
            console.log(InputValues);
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
        if (InputValues.reference_no || InputValues.pickup_location || InputValues.date || InputValues.spoc_name) {
            fetchData();
        }
    }, [InputValues]);
    // console.log(access_token);
    const fetchData = async () => {
        try {
            setLoading(true); // Set loading state to true while fetching data
            if (access_token) {
                const user = 'cadmin';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user', user);
                formData.append('booking_id', InputValues.reference_no);
                formData.append('pickup_date', InputValues.date);
                formData.append('spoc_name', InputValues.spoc_name);
                formData.append('pickup_location', InputValues.pickup_location);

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
                const data = responseData.response.Bookings;
                // console.log(data);
                const bookings = data;

                if (Array.isArray(bookings)) {
                    setInitialRecords(bookings);
                    setRecordsData(bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
                setLoading(false); // Set loading state to true while fetching data
            }
        } catch (error) {
            console.error('Error fetching data');
        }
    };

    const handleSearch = async () => {
        try {
            setLoading(true); // Set loading state to true while fetching data
            if (access_token) {
                const user = 'cadmin';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user', user);
                formData.append('booking_id', InputValues.reference_no);
                formData.append('pickup_date', InputValues.date);
                formData.append('spoc_name', InputValues.spoc_name);
                formData.append('pickup_location', InputValues.pickup_location);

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
                const data = responseData.response.Bookings;
                // console.log(data);
                const bookings = data;

                if (Array.isArray(bookings)) {
                    setInitialRecords(bookings);
                    setRecordsData(bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
                setLoading(false); // Set loading state to true while fetching data
            }
        } catch (error) {
            console.error('Error fetching data');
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

    const handleSearchDeatils = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/Admin/Taxi/view/${rowData.id}`, { state: { rowData } });
    };
    return (
        <div>
            <div className="panel mt-6">
                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                    <h5 className="font-semibold text-sm dark:text-white-light test">Search Taxi Bookings</h5>

                    <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                        <input type="text" className="form-input" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                    </div>
                </div>
                <div className="ltr:ml-auto rtl:mr-auto flex gap-2 mb-2">
                    <div className="grid lg:grid-cols-5 ltr:ml-auto rtl:mr-auto gap-2">
                        <input
                            id="horizontalCode_desc"
                            type="text"
                            className="form-input w-auto"
                            placeholder="Booking ID"
                            value={InputValues.reference_no}
                            onChange={(e) => handleInputChange('reference_no', e.target.value)}
                        />
                        <input
                            id="horizontalCode_desc"
                            type="text"
                            className="form-input w-auto"
                            placeholder="Pickup Location"
                            value={InputValues.pickup_location}
                            onChange={(e) => handleInputChange('pickup_location', e.target.value)}
                        />
                        <input
                            id="horizontalCode_desc"
                            type="text"
                            className="form-input w-auto"
                            placeholder="Spoc Name"
                            value={InputValues.spoc_name}
                            onChange={(e) => handleInputChange('spoc_name', e.target.value)}
                        />
                        {/* <select
                    id="ctnSelect1"
                    className="form-select text-white-dark w-full"
                    value={InputValues.spoc_name}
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

                        <Flatpickr
                            data-enable-time
                            options={{
                                enableTime: false, // Since you are using the 'YYYY-MM-DD' format, you probably want to disable time selection
                                dateFormat: 'Y-m-d',
                                position: isRtl ? 'auto right' : 'auto left',
                            }}
                            value={InputValues.date}
                            onChange={(date: Date[]) => {
                                // Format the date before updating the state
                                const formattedDate = format(date[0], 'yyyy-MM-dd'); // format using 'yyyy-MM-dd'
                                handleInputChange('date', formattedDate); // Pass the formatted date to your handler
                            }}
                            placeholder="yyyy-mm-dd"
                            className="form-input text-white-dark"
                        />

                        <button className="btn btn-success button_color" onClick={handleSearch}>
                            Search
                        </button>
                    </div>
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
                            { accessor: 'reference_no', title: 'Booking ID', sortable: true },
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
                                accessor: 'status_company',
                                title: 'Client Approval Status',
                                sortable: true,
                                render: (rowData: RowData) => {
                                    if (rowData.status_user == '2') {
                                        return <span style={{ color: 'red' }}>Cancelled | SPOC</span>;
                                    } else if (rowData.status_auth1 == '0' && rowData.status_auth2 == '0') {
                                        return <span style={{ color: 'orange' }}>Pending | Approver</span>;
                                    } else if (rowData.status_auth1 == '2' || rowData.status_auth2 == '2') {
                                        return <span style={{ color: 'red' }}>Rejected | Approver</span>;
                                    } else {
                                        <span style={{ color: 'green' }}>Approved</span>;
                                    }
                                },
                            },
                            {
                                accessor: 'status_auth_taxivaxi',
                                title: ' TaxiVaxi Status',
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
                                accessor: 'spoc_name',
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
