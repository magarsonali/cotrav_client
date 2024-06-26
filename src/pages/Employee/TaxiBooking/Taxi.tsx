import React, { useEffect, useState } from 'react';
import { Tab } from '@headlessui/react';
import { Fragment } from 'react';
import IconCode from '../../../components/Icon/IconCode';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setPageTitle } from '../../../store/themeConfigSlice';
import { IRootState } from '../../../store';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import IconLoader from '../../../components/Icon/IconLoader';
import {API_BASE_URL} from '../../API';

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

const Taxi = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Archived Taxi Booking'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState<RowData[]>([]);
    const [archivedRecords, setArchivedRecords] = useState<RowData[]>([]);
    const [upcomingRecords, setUpcomingRecords] = useState<RowData[]>([]);
    const [cancelledRecords, setCancelledRecords] = useState<RowData[]>([]);

    const [initialrecordsData, setInitialRecordsData] = useState<RowData[]>([]);
    const [archivedrecordsData, setArchivedRecordsData] = useState<RowData[]>([]);
    const [upcomingrecordsData, setUpcomingRecordsData] = useState<RowData[]>([]);
    const [cancelledrecordsData, setCancelledRecordsData] = useState<RowData[]>([]);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'reference_no', direction: 'asc' });
    const access_token = localStorage.getItem('access_token');
    const [loading, setloading] = useState(true);
    // const API_URL='http://demo.taxivaxi.com/mapi/v2_1';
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

                const response = await fetch(`https://demo.taxivaxi.com/mapi/v2_1/getAllEmployeeBookings`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                setloading(false); // Set loading state to false when data fetching is complete
            }
        } catch (error) {
            console.error('Error fetching data:', error);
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
                const response = await fetch(`https://demo.taxivaxi.com/mapi/v2_1/getAllEmployeeBookings`, {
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
                const bookings = data.Bookings;

                if (Array.isArray(bookings)) {
                    setInitialRecords(bookings);
                    setInitialRecordsData(bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
        } catch (error) {
            console.error('Error fetching data');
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
                //const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token
                const status = 'upcoming'; // Replace this with your actual status
                const type = 'cab';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('status', status);
                formData.append('type', type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`https://demo.taxivaxi.com/mapi/v2_1/getAllEmployeeBookings`, {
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
                const bookings = data.Bookings;

                if (Array.isArray(bookings)) {
                    setUpcomingRecords(bookings);
                    setUpcomingRecordsData(bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
        } catch (error) {
            console.error('Error fetching data');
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
                const response = await fetch(`https://demo.taxivaxi.com/mapi/v2_1/getAllEmployeeBookings`, {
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
                const bookings = data.Bookings;

                if (Array.isArray(bookings)) {
                    setArchivedRecords(bookings);
                    setArchivedRecordsData(bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
        } catch (error) {
            console.error('Error fetching data');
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
                const response = await fetch(`https://demo.taxivaxi.com/mapi/v2_1/getAllEmployeeBookings`, {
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
                const bookings = data.Bookings;
                // console.log(responseData);

                if (Array.isArray(bookings)) {
                    setCancelledRecords(bookings);
                    setCancelledRecordsData(bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
        } catch (error) {
            console.error('Error fetching data');
        }
    };

    //current

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setInitialRecordsData([...initialRecords.slice(from, to)]);
    }, [page, pageSize, initialRecords]);

    useEffect(() => {
        const filteredData = initialRecords.filter((item) => {
            return Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase()));
          });
        setInitialRecordsData(filteredData.slice(0, pageSize));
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
        setInitialRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus]);

    //Upcoming
    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setUpcomingRecordsData([...upcomingRecords.slice(from, to)]);
    }, [page, pageSize, upcomingRecords]);

    useEffect(() => {
        const filteredData = upcomingRecords.filter((item) =>{
            return Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase()));
          });
        setUpcomingRecordsData(filteredData.slice(0, pageSize));
        setPage(1);
    }, [search]);

    useEffect(() => {
        const sortedData = [...upcomingRecords].sort((a, b) => {
            if (a[sortStatus.columnAccessor] < b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? -1 : 1;
            }
            if (a[sortStatus.columnAccessor] > b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });
        setUpcomingRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus]);

    //Archived
    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setArchivedRecordsData([...archivedRecords.slice(from, to)]);
    }, [page, pageSize, archivedRecords]);

    useEffect(() => {
        const filteredData = archivedRecords.filter((item) => {
            return Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase()));
          });
        setUpcomingRecordsData(filteredData.slice(0, pageSize));
        setPage(1);
    }, [search]);

    useEffect(() => {
        const sortedData = [...archivedRecords].sort((a, b) => {
            if (a[sortStatus.columnAccessor] < b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? -1 : 1;
            }
            if (a[sortStatus.columnAccessor] > b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });
        setArchivedRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus]);

    //Cancelled
    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setCancelledRecordsData([...cancelledRecords.slice(from, to)]);
    }, [page, pageSize, cancelledRecords]);

    useEffect(() => {
        const filteredData = cancelledRecords.filter((item) => {
            return Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase()));
          });
        setCancelledRecordsData(filteredData.slice(0, pageSize));
        setPage(1);
    }, [search]);

    useEffect(() => {
        const sortedData = [...cancelledRecords].sort((a, b) => {
            if (a[sortStatus.columnAccessor] < b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? -1 : 1;
            }
            if (a[sortStatus.columnAccessor] > b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });
        setCancelledRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus]);

    const handleActionClick = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/Employee/Taxi/Current/view/${rowData.id}`, { state: { rowData } });
    };

    const handleActionClick1 = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/Employee/Taxi/Upcoming/view/${rowData.id}`, { state: { rowData } });
    };
    const handleActionClick2 = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/Employee/Taxi/Archived/view/${rowData.id}`, { state: { rowData } });
    };
    const handleActionClick3 = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/Employee/Taxi/Cancelled/view/${rowData.id}`, { state: { rowData } });
    };
    const handleAdd = () => {
        // Navigate to home page with data
        navigate(`/Employee/Taxi/AddTaxiBooking`);
    };

    return (
        <div>
            {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (
                <div className="panel" id="simple">
                    <div className="mb-5">
                     <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                         <div className="ltr:ml-auto rtl:mr-auto">
                            <button className="btn btn-success test2 mr-2 w-auto" onClick={handleAdd}>
                                     Add Taxi Booking
                            </button>
                         </div>
                   </div>
                    
                        <Tab.Group>
                            <Tab.List className="mt-3 flex flex-wrap border-b border-white-light dark:border-[#191e3a]">
                                <Tab as={Fragment}>
                                    {({ selected }) => (
                                        <button
                                            className={`${selected ? '!border-white-light !border-b-white  text-primary !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
                                  dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:text-primary`}
                                        >
                                            Current
                                        </button>
                                    )}
                                </Tab>
                                <Tab as={Fragment}>
                                    {({ selected }) => (
                                        <button
                                            className={`${selected ? '!border-white-light !border-b-white  text-primary !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
                                  dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:text-primary`}
                                        >
                                            Upcoming
                                        </button>
                                    )}
                                </Tab>
                                <Tab as={Fragment}>
                                    {({ selected }) => (
                                        <button
                                            className={`${selected ? '!border-white-light !border-b-white  text-primary !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
                                  dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:text-primary`}
                                        >
                                            Archived
                                        </button>
                                    )}
                                </Tab>
                                <Tab as={Fragment}>
                                    {({ selected }) => (
                                        <button
                                            className={`${selected ? '!border-white-light !border-b-white  text-primary !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
                                  dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:text-primary`}
                                        >
                                            Cancelled
                                        </button>
                                    )}
                                </Tab>
                            </Tab.List>
                            <Tab.Panels>
                                <Tab.Panel>
                                    <div>
                                        <div className="panel mt-6">

                                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                                                <div className="ltr:ml-auto rtl:mr-auto">
                                                    <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                                </div>
                                            </div>
                                            <div className="datatables">
                                                <DataTable
                                                    highlightOnHover
                                                    className={`${isRtl ? 'whitespace-wrap table-hover' : 'whitespace-wrap table-hover'}`}
                                                    records={initialrecordsData}
                                                    columns={[
                                                        { accessor: 'reference_no', title: 'Booking ID', sortable: true },
                                                        { accessor: 'spoc_details.spoc_name', title: 'Spoc Name', sortable: true },
                                                        { accessor: 'pickup_datetime', title: 'Pickup Date', sortable: true },
                                                        { accessor: 'pickup_location', title: 'Pickup Location', sortable: true },
                                                        { accessor: 'status_company', title: 'Company Status', sortable: true },
                                                        { accessor: 'status_tv', title: 'Taxivaxi Status', sortable: true },
                                                        {
                                                            accessor: 'actions',
                                                            title: 'Action',
                                                            sortable: false,
                                                            render: (rowData: RowData) => (
                                                                <button className="btn btn-primary" onClick={() => handleActionClick(rowData)}>
                                                                    Details
                                                                </button>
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
                                        </div>
                                    </div>
                                </Tab.Panel>
                                <Tab.Panel>
                                    <div>
                                        <div className="panel mt-6">
                                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                                                <div className="ltr:ml-auto rtl:mr-auto">
                                                    <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                                </div>
                                            </div>
                                            <div className="datatables">
                                                <DataTable
                                                    highlightOnHover
                                                    className={`${isRtl ? 'whitespace-wrap table-hover' : 'whitespace-wrap table-hover'}`}
                                                    records={upcomingrecordsData}
                                                    columns={[
                                                        { accessor: 'reference_no', title: 'Booking ID', sortable: true },
                                                        { accessor: 'spoc_details.spoc_name', title: 'Spoc Name', sortable: true },
                                                        { accessor: 'pickup_datetime', title: 'Pickup Date', sortable: true },
                                                        { accessor: 'pickup_location', title: 'Pickup Location', sortable: true },
                                                        { accessor: 'status_company', title: 'Company Status', sortable: true },
                                                        { accessor: 'status_tv', title: 'Taxivaxi Status', sortable: true },
                                                        {
                                                            accessor: 'actions',
                                                            title: 'Action',
                                                            sortable: false,
                                                            render: (rowData: RowData) => (
                                                                <button className="btn btn-primary" onClick={() => handleActionClick1(rowData)}>
                                                                    Details
                                                                </button>
                                                            ),
                                                        },
                                                    ]}
                                                    totalRecords={upcomingRecords.length}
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
                                        </div>{' '}
                                    </div>
                                </Tab.Panel>
                                <Tab.Panel>
                                    <div>
                                        <div className="panel mt-6">
                                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                                                <div className="ltr:ml-auto rtl:mr-auto">
                                                    <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                                </div>
                                            </div>
                                            <div className="datatables">
                                                <DataTable
                                                    highlightOnHover
                                                    className={`${isRtl ? 'whitespace-wrap table-hover' : 'whitespace-wrap table-hover'}`}
                                                    records={archivedrecordsData}
                                                    columns={[
                                                        { accessor: 'reference_no', title: 'Booking ID', sortable: true },
                                                        { accessor: 'spoc_details.spoc_name', title: 'Spoc Name', sortable: true },
                                                        { accessor: 'pickup_datetime', title: 'Pickup Date', sortable: true },
                                                        { accessor: 'pickup_location', title: 'Pickup Location', sortable: true },
                                                        { accessor: 'status_company', title: 'Company Status', sortable: true },
                                                        { accessor: 'status_tv', title: 'Taxivaxi Status', sortable: true },
                                                        {
                                                            accessor: 'actions',
                                                            title: 'Action',
                                                            sortable: false,
                                                            render: (rowData: RowData) => (
                                                                <button className="btn btn-primary" onClick={() => handleActionClick2(rowData)}>
                                                                    Details
                                                                </button>
                                                            ),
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
                                        </div>
                                    </div>
                                </Tab.Panel>
                                <Tab.Panel>
                                    <div>
                                        <div className="panel mt-6">
                                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                                                <div className="ltr:ml-auto rtl:mr-auto">
                                                    <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                                </div>
                                            </div>
                                            <div className="datatables">
                                                <DataTable
                                                    highlightOnHover
                                                    className={`${isRtl ? 'whitespace-wrap table-hover' : 'whitespace-wrap table-hover'}`}
                                                    records={cancelledrecordsData}
                                                    columns={[
                                                        { accessor: 'reference_no', title: 'Booking ID', sortable: true },
                                                        { accessor: 'spoc_details.spoc_name', title: 'Spoc Name', sortable: true },
                                                        { accessor: 'pickup_datetime', title: 'Pickup Date', sortable: true },
                                                        { accessor: 'pickup_location', title: 'Pickup Location', sortable: true },
                                                        { accessor: 'status_company', title: 'Company Status', sortable: true },
                                                        { accessor: 'status_tv', title: 'Taxivaxi Status', sortable: true },
                                                        {
                                                            accessor: 'actions',
                                                            title: 'Action',
                                                            sortable: false,
                                                            render: (rowData: RowData) => (
                                                                <button className="btn btn-primary" onClick={() => handleActionClick3(rowData)}>
                                                                    Details
                                                                </button>
                                                            ),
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
                                        </div>
                                    </div>
                                </Tab.Panel>
                            </Tab.Panels>
                        </Tab.Group>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Taxi;
