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
    city_name: string;
    package_name: string;
    taxi_type: string;
    tour_type: string;
    kms: string;
    booking_datetime: string;
    status_company: string;
    status_tv: string;
    booking_type: string;
}
interface Spoc {
    id: number;
    user_name: string;
    subgroup_name: string;
}
interface InputState {
    reference_no3: string;
    // pickup_location2: string;
    // pickup_datetime2: string;
    spoc_name3: string;
    prn_no2: string;
    city2: string;
    date3: string;
}

const searchHotel: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Search Hotel'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState<RowData[]>([]);
    const [recordsData, setRecordsData] = useState<RowData[]>([]);
    const [search, setSearch] = useState('');
    const access_token = localStorage.getItem('spoc_access_token');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'reference_no', direction: 'asc' });
    const [loading, setLoading] = useState(true); // State to track loading
    const [spoc, setSpoc] = useState<Spoc[]>([]);
    const [InputValues, setInputValues] = useState<InputState>({
        reference_no3: '',
        // pickup_datetime2: '',
        spoc_name3: '',
        city2: '',
        prn_no2: '',
        date3: '',
    });
    const handleInputChange = async (fieldName: keyof InputState, value: string) => {
        setInputValues((prevValues) => ({ ...prevValues, [fieldName]: value }));
    };
    const location = useLocation();
    useEffect(() => {
        if (location.state && location.state.InputValues) {
            setInputValues(location.state.InputValues);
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
        if (InputValues.reference_no3 || InputValues.prn_no2 || InputValues.date3 || InputValues.spoc_name3 || InputValues.city2) {
            fetchData();
        }
    }, [InputValues]);
    // console.log(access_token);
    const fetchData = async () => {
        try {
            setLoading(true); // Set loading state to true while fetching data
            if (access_token) {
                const user = 'spoc';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user', user);
                formData.append('booking_id', InputValues.reference_no3);
                formData.append('pickup_date', InputValues.date3);
                // formData.append('spoc_name', InputValues.spoc_name3);
                formData.append('pnr_no', InputValues.prn_no2);
                formData.append('city', InputValues.city2);

                // console.log(formData.toString());
                const response = await fetch(
                    `${API_BASE_URL}/search/searchSpocHotelBookings
 `,
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    }
                );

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
                const user = 'spoc';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user', user);
                formData.append('booking_id', InputValues.reference_no3);
                formData.append('pickup_date', InputValues.date3);
                // formData.append('spoc_name', InputValues.spoc_name3);
                formData.append('pnr_no', InputValues.prn_no2);
                formData.append('city', InputValues.city2);

                // console.log(formData.toString());
                const response = await fetch(
                    `${API_BASE_URL}/search/searchSpocHotelBookings
 `,
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    }
                );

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

    const handleSearchDeatils = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/Spoc/Hotel/view/${rowData.id}`, { state: { rowData } });
    };

    return (
        <div>
            <div className="panel mt-6">
                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                    <h5 className="font-semibold text-xs dark:text-white-light test">Search Hotel Bookings</h5>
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
                            value={InputValues.reference_no3}
                            onChange={(e) => handleInputChange('reference_no3', e.target.value)}
                        />
                        <input
                            id="horizontalCode_desc"
                            type="text"
                            className="form-input w-auto"
                            placeholder="PRN NO"
                            value={InputValues.prn_no2}
                            onChange={(e) => handleInputChange('prn_no2', e.target.value)}
                        />
                        <input
                            id="horizontalCode_desc"
                            type="text"
                            className="form-input w-auto"
                            placeholder="Pickup Location"
                            value={InputValues.city2}
                            onChange={(e) => handleInputChange('city2', e.target.value)}
                        />
                        {/* <input
                            id="horizontalCode_desc"
                            type="text"
                            className="form-input w-auto"
                            placeholder="Spoc Name"
                            value={InputValues.spoc_name3}
                            onChange={(e) => handleInputChange('spoc_name3', e.target.value)}
                        /> */}
                        {/* <select
                            id="ctnSelect1"
                            className="form-select text-white-dark w-full"
                            value={InputValues.spoc_name3}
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
                        <Flatpickr
                            data-enable-time
                            options={{
                                enableTime: false, // Since you are using the 'YYYY-MM-DD' format, you probably want to disable time selection
                                dateFormat: 'Y-m-d',
                                position: isRtl ? 'auto right' : 'auto left',
                            }}
                            value={InputValues.date3}
                            onChange={(date: Date[]) => {
                                // Format the date before updating the state
                                const formattedDate = format(date[0], 'yyyy-MM-dd'); // format using 'yyyy-MM-dd'
                                handleInputChange('date3', formattedDate); // Pass the formatted date to your handler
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
                    ) : ( */}
                <div className="datatables">
                    <DataTable
                        highlightOnHover
                        className={`${isRtl ? 'whitespace-wrap table-hover' : 'whitespace-wrap table-hover'}`}
                        records={recordsData}
                        columns={[
                            { accessor: 'reference_no', title: 'ID', sortable: true },
                            { accessor: 'city', title: 'Location', sortable: true },
                            { accessor: 'preferred_hotel', title: 'Preferred/Assigned Hotel', sortable: true },
                            { accessor: 'booking_date', title: 'Booking Date Time', sortable: true, render: (rowData: RowData) => formatDate(rowData.booking_date) },
                            { accessor: 'arrival_datetime', title: 'CheckIn DateTime', sortable: true, render: (rowData: RowData) => formatDate(rowData.arrival_datetime) },
                            { accessor: 'dep_datetime', title: 'CheckOut DateTime', sortable: true, render: (rowData: RowData) => formatDate(rowData.dep_datetime) },
                            // { accessor: 'days', title: 'Room Night', sortable: true },
                            {
                                accessor: 'room_type',
                                title: 'Room Type Requested',
                                sortable: true,
                                render: (rowData: RowData) => {
                                    if (rowData.room_type === '1') {
                                        return <span>Bucket 1</span>;
                                    } else if (rowData.status === '0') {
                                        return <span>Bucket 0</span>;
                                    }
                                    return null; // Return null or a default value if the status is not 0 or 1
                                },
                            },
                            { accessor: '', title: 'Room Type Assigned', sortable: true },

                            {
                                accessor: 'status',
                                title: 'Booking Status',
                                sortable: true,
                                render: (rowData: RowData) => {
                                    if (rowData.status === 'Approved') {
                                        return <span style={{ color: 'green' }}>Approved</span>;
                                    } else if (rowData.status === 'Pending for Approval') {
                                        return <span style={{ color: 'orange' }}>Pending for Approval</span>;
                                    } else if (rowData.status === 'Rejected By TaxiVaxi') {
                                        return <span style={{ color: 'red' }}>Rejected By TaxiVaxi</span>;
                                    } else if (rowData.status === 'Cancelled By SPOC') {
                                        return <span style={{ color: 'red' }}>Cancelled By SPOC</span>;
                                    }
                                    return null; // Return null or a default value if the status is not 0 or 1
                                },
                            },

                            {
                                accessor: 'actions',
                                title: 'Details',
                                sortable: false,
                                render: (rowData: RowData) => (
                                    <div onClick={() => handleSearchDeatils(rowData)}>
                                        <IconSearch />
                                    </div>
                                ),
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

export default searchHotel;
