import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../../store';
import { setPageTitle } from '../../../store/themeConfigSlice';
import IconBell from '../../../components/Icon/IconBell';
import { useNavigate } from 'react-router-dom';
import IconSearch from '../../../components/Icon/IconSearch';
import { API_BASE_URL } from '../../API';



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

const SearhBus = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Rates'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState<RowData[]>([]);
    const [recordsData, setRecordsData] = useState<RowData[]>([]);
    const [search, setSearch] = useState('');
    const access_token = localStorage.getItem("access_token");
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'reference_no', direction: 'asc' });

    useEffect(() => {
        // Fetch data from API
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            if(access_token){
            // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token
            const user ='Cadmin';
            const booking_id='TVTEST83271';
            const pickup_date ='27/06/2022';
            const pickup_location='Baner,Pune Maharastra';
            const city_id ='103';
            const spoc_id='76';
            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
            formData.append('user', user);
            formData.append('booking_id', booking_id);
            formData.append('pickup_date', pickup_date);
            formData.append('pickup_location', pickup_location);
            formData.append('city_id', city_id);
            formData.append('spoc_id', spoc_id);
            // Fetch data from API
            
            const response = await fetch(`${API_BASE_URL}/bus/searchBusBookings`, {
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
            const data = responseData.response.Bookings;
            // console.log(data);
            const bookings = data;
            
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
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData([...initialRecords.slice(from, to)]);
    }, [page, pageSize, initialRecords]);

    useEffect(() => {
        const filteredData = initialRecords.filter((item) =>
            Object.values(item).some((value) => value.toLowerCase().includes(search.toLowerCase()))
        );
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

    // const handleActionClick = (rowData: RowData) => {
    //     // Navigate to home page with data
    //     navigate(`/admin/taxi-bookings/active-assigned/view/${rowData.id}`, { state: { rowData } });
    // };

    return (
        <div>
            <div className="panel mt-6">
                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5" >
                    <h5 className="font-semibold text-xs dark:text-white-light test" >Search Bus Bookings</h5>
                    <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                        
                        <input type="text" className="form-input" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                    </div>
                </div>
                <div className="datatables">
                    <DataTable 
                        highlightOnHover
                        className={`${isRtl ? 'whitespace-wrap table-hover' : 'whitespace-wrap table-hover'}`}
                        records={recordsData}
                        columns={[
                            { accessor: 'reference_no', title: 'ID', sortable: true },
                            { accessor: 'pickup_city', title: 'Pickup City', sortable: true },
                            { accessor: 'drop_city', title: 'Drop City', sortable: true },
                            { accessor: 'booking_datetime', title: 'Booking Date|Time', sortable: true,render: (rowData: RowData) => formatDate(rowData.booking_datetime) },
                            { accessor: 'boarding_point', title: 'Boarding Point', sortable: true},
                            { accessor: 'date_of_journey', title: 'Date Of Journey', sortable: true },
                            { accessor: 'bus_type_allocated', title: 'Bus Type Requested(Assigned)', sortable: true },
                            { accessor: 'user_name', title: 'SPOC Details', sortable: true },
                            { accessor: '()', title: 'Empolyee Details', sortable: true },
                            { accessor: 'status_auth_taxivaxi', title: ' TaxiVaxi Status', sortable: true },
                            {
                                accessor: '',
                                title: 'Details',
                                sortable: true,
                                render: (rowData: RowData) => {
                                    return (
                                        <div>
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
            </div>
        </div>
    );
};

export default SearhBus;
