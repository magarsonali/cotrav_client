
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../../store';
import { setPageTitle } from '../../../store/themeConfigSlice';
import IconBell from '../../../components/Icon/IconBell';
import { useNavigate } from 'react-router-dom';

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

const CurrentBusDetail = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Current Hotel Booking'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState<RowData[]>([]);
    const [recordsData, setRecordsData] = useState<RowData[]>([]);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'bookingId', direction: 'asc' });

    useEffect(() => {
        // Fetch data from API
        fetchData();
    }, []);
    const fetchData = async () => {
        try {
            const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token
         
            const type='2';
            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
           
            formData.append('type', type);

  //console.log(JSON.stringify({ access_token, status }));
  const response = await fetch('http://demo.taxivaxi.com/mapi/v2_1/hotels/getAllEmployeeHotelBookings', {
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
                setRecordsData(bookings.slice(0, pageSize));
            } else {
                console.error('Error: Response data is not an array');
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

    const handleActionClick = (rowData: RowData) => {
        // Navigate to home page with data
        navigate('/hotelBookings/CurrentHotelDetail', { state: { rowData } });
    };

    return (
        <div>
            <div className="panel mt-6">
                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                    <h5 className="font-semibold text-lg dark:text-white-light">Current Hotel Booking</h5>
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
                            { accessor: 'reference_no', title: 'Booking ID', sortable: true },
                            { accessor: 'user_name', title: 'Spoc Name', sortable: true },
                            { accessor: 'city', title: 'City', sortable: true },
                            { accessor: 'arrival_datetime', title: 'Check In', sortable: true },
                            { accessor: 'dep_datetime', title: 'Check Out', sortable: true },
                            { accessor: 'status_company', title: 'Company Status', sortable: true },
                            { accessor: 'status_tv', title: 'Taxivaxi Status', sortable: true },
                            {
                                accessor: 'actions',
                                title: 'Action',
                                sortable: false,
                                render: (rowData: RowData) => (
                                    <button className="btn btn-primary" onClick={() => handleActionClick(rowData)}>
                                        More Details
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
    );
};

export default CurrentBusDetail;