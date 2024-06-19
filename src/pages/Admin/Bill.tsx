import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../store';
import { setPageTitle } from '../../store/themeConfigSlice';
import IconBell from '../../components/Icon/IconBell';
import { useNavigate } from 'react-router-dom';
import IconCode from '../../components/Icon/IconCode';
import { Tab } from '@headlessui/react';
import IconUser from '../../components/Icon/IconUser';
import IconPhone from '../../components/Icon/IconPhone';
import IconInfoCircle from '../../components/Icon/IconInfoCircle';
import IconHome from '../../components/Icon/IconHome';
import IconLoader from '../../components/Icon/IconLoader';
import { API_BASE_URL } from '../API';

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

const Bills = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Unpaid Bills'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState<RowData[]>([]);
    const [recordsData, setRecordsData] = useState<RowData[]>([]);
    const [paidData , setPaidData] = useState<RowData[]>([]);
    const [finalRecords , setFinalRecords] = useState<RowData[]>([]);

    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'reference_no', direction: 'asc' });
    const access_token = localStorage.getItem("access_token");

    const [loading, setLoading] = useState(true); // State to track loading
    useEffect(() => {
        loderData();
    }, []);
    const loderData = async () => {
        try {
            setLoading(true); // Set loading state to true while fetching data

            if (access_token) {
                // If access_token exists, proceed with making the API call
                // / const access_token = '453c2fec05e5f842dfa1a4bd4f9ec38a';
                const user= 'Admin';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user', user);
                
            
                const response = await fetch(`${API_BASE_URL}/getAllBillss`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

            setLoading(false); // Set loading state to false when data fetching is complete
        }
    } catch (error) {
            console.error('Error fetching data:', error);
            setLoading(false); // Ensure loading state is set to false in case of error
        }
    };
    useEffect(() => {
        // Fetch data from API
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            if(access_token){
            // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token
            const user ='Admin';
            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
            formData.append('user', user);
            // Fetch data from API

            const response = await fetch(`${API_BASE_URL}/getAllBills`, {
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
            const bookings = data.Bills.filter((booking: any) => booking.is_paid='0');
            // console.log(bookings);

            if (Array.isArray(bookings)) {
                setInitialRecords(bookings);
                setRecordsData(bookings.slice(0, pageSize));
            } else {
                console.error('Error: Response data is not an array');
            }
        }
     } catch (error) {
            console.error('Error fetching data');
        }
    };
useEffect(() => {
        // Fetch data from API
        fetchData2();
    }, []);

    const fetchData2 = async () => {
        try {
            if(access_token){
            // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token
            const user ='Admin';
            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
            formData.append('user', user);
            // Fetch data from API

            const response = await fetch(`${API_BASE_URL}/getAllBills`, {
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
            const Paids = data.Bills.filter((Paids: any) => Paids.is_paid='1');
            // console.log(bookings);

            if (Array.isArray(Paids)) {
                setInitialRecords(Paids);
                setRecordsData(Paids.slice(0, pageSize));
            } else {
                console.error('Error: Response data is not an array');
            }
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
        const filteredData = initialRecords.filter((item) => Object.values(item).some((value) => value.toLowerCase().includes(search.toLowerCase())));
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
//Paid Bills
    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setPaidData([...finalRecords.slice(from, to)]);
    }, [page, pageSize, finalRecords]);

    useEffect(() => {
        const filteredData = finalRecords.filter((item) => Object.values(item).some((value) => value.toLowerCase().includes(search.toLowerCase())));
        setPaidData(filteredData.slice(0, pageSize));
        setPage(1);
    }, [search]);

    useEffect(() => {
        const sortedData = [...finalRecords].sort((a, b) => {
            if (a[sortStatus.columnAccessor] < b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? -1 : 1;
            }
            if (a[sortStatus.columnAccessor] > b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });
        setPaidData(sortedData.slice(0, pageSize));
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

    // const handleActionClick = (rowData: RowData) => {
    //     // Navigate to home page with data
    //     navigate(`/admin/taxi-bookings/active-assigned/view/${rowData.id}`, { state: { rowData } });
    // };

    return (
        <div>
            {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (
            <div className="panel ">
            {/* <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
            <h5 className="font-semibold text-lg dark:text-white-light text-xs">Bills</h5>
            </div> */}
                <Tab.Group>
                <Tab.List className="mt-3 flex flex-wrap justify-center border-b border-white-light dark:border-[#191e3a]">
                        <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                    className={`${
                                        selected ? '!border-white-light !border-b-white text-primary !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''
                                    } ' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white dark:hover:border-[#191e3a] dark:hover:border-b-black`}
                                >
                                                Unpaid Bills
                                            </button>
                                        )}
                                    </Tab>
                                    <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                    className={`${
                                        selected ? '!border-white-light !border-b-white text-primary !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''
                                    } dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white dark:hover:border-[#191e3a]`}
                                >
                                                
                                                Paid Bills
                                            </button>
                                        )}
                                    </Tab>
                        
                        
                    </Tab.List>
                    <Tab.Panels>
                        <Tab.Panel>
                            {/* <div className="panel mt-6"> */}
                                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-2">
                                    {/* <h5 className="font-semibold text-lg dark:text-white-light">Unpaid Bills</h5> */}
                                    <div className="ltr:ml-auto rtl:mr-auto">
                                        <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                    </div>
                                </div>
                                <div className="datatables">
                                    <DataTable
                                        highlightOnHover
                                        className={`${isRtl ? 'whitespace-wrap table-hover' : 'whitespace-wrap table-hover'}`}
                                        records={recordsData}
                                        columns={[
                                            { accessor: 'bill_reference_no', title: 'Bill ID', sortable: true },
                                            { accessor: 'bill_date', title: 'Bill Date', sortable: true , render: (rowData: RowData) => formatDate(rowData.bill_date)},
                                            { accessor: 'bill_type_str', title: 'Bill type', sortable: true },
                                            { accessor: 'invoice_count', title: 'Invoice Count', sortable: true },
                                            { accessor: 'bill_amount', title: 'Bill Amount', sortable: true },
                                            { accessor: '', title: 'Download Bill', sortable: true, render: (rowData: RowData) => formatDate(rowData.booking_date) },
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
                            {/* </div> */}
                        </Tab.Panel>
                        <Tab.Panel>
                        {/* <div className="panel mt-6"> */}
                                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-2">
                                    {/* <h5 className="font-semibold text-lg dark:text-white-light">Unpaid Bills</h5> */}
                                    <div className="ltr:ml-auto rtl:mr-auto">
                                        <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                    </div>
                                </div>
                                <div className="datatables">
                                    <DataTable
                                        highlightOnHover
                                        className={`${isRtl ? 'whitespace-wrap table-hover' : 'whitespace-wrap table-hover'}`}
                                        records={recordsData}
                                        columns={[
                                            { accessor: 'bill_reference_no', title: 'Bill ID', sortable: true },
                                            { accessor: 'bill_date', title: 'Bill Date', sortable: true , render: (rowData: RowData) => formatDate(rowData.bill_date)},
                                            { accessor: 'bill_type_str', title: 'Bill type', sortable: true },
                                            { accessor: 'bill_amount', title: 'Bill Amount', sortable: true },
                                            { accessor: 'payment_date', title: 'Payment Date', sortable: true , render: (rowData: RowData) => formatDate(rowData.bill_date)},
                                            { accessor: 'payment_amount', title: 'Payment Amount', sortable: true },
                                            { accessor: 'payment_mode', title: 'Payment Mode', sortable: true},
                                            { accessor: 'payment_account_no', title: 'Account Number', sortable: true},
                                            { accessor: '', title: 'Download Bill', sortable: true},
                                        ]}
                                        totalRecords={finalRecords.length}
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
                            {/* </div> */}
                        </Tab.Panel>
                    </Tab.Panels>
                </Tab.Group>
            </div>
            )}
        </div>
    );
};

export default Bills;
