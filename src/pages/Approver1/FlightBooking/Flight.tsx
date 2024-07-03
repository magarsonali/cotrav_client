import { Tab } from '@headlessui/react';
import React, { Fragment, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setPageTitle } from '../../../store/themeConfigSlice';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { formatDate } from '@fullcalendar/core';
import { IRootState } from '../../../store';
import IconLoader from '../../../components/Icon/IconLoader';
import { API_BASE_URL } from '../../API';
import { sortBy } from 'lodash';
import { CSVLink } from 'react-csv';
import Swal from 'sweetalert2';
interface InputState {
    fromdate: string;
    todate: string;
    bookingtype: string;
}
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
function Hotel() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    useEffect(() => {
        dispatch(setPageTitle('Flight Booking'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);

    const [assignedRecords, setassignedRecords] = useState<RowData[]>([]);
    const [unassignedRecords, setUnassignedRecords] = useState<RowData[]>([]);
    const [archivedRecords, setArchivedRecords] = useState<RowData[]>([]);
    const [cancelledRecords, setCancelledRecords] = useState<RowData[]>([]);
    const [spocapproRecords, setSpocapproRecords] = useState<RowData[]>([]);
    const [adminapproRecords, setAdminapproRecords] = useState<RowData[]>([]);
    const [unbilledRecords, setUnbilledRecords] = useState<RowData[]>([]);
    const [pendingRecords, setPendingRecords] = useState<RowData[]>([]);
    const [billunpaidRecords, setBillunpaidRecords] = useState<RowData[]>([]);
    const [billpaidRecords, setBillpaidRecords] = useState<RowData[]>([]);

    const [assignedrecordsData, setAssignedRecordsData] = useState<RowData[]>([]);
    const [unassignedrecordsData, setUnassignedRecordsData] = useState<RowData[]>([]);
    const [archivedrecordsData, setArchivedRecordsData] = useState<RowData[]>([]);
    const [cancelledrecordsData, setCancelledRecordsData] = useState<RowData[]>([]);
    const [unbilledrecordsData, setUnbilledRecordsData] = useState<RowData[]>([]);
    const [spocapprorecordsData, setSpocapproRecordsData] = useState<RowData[]>([]);
    const [adminapprorecordsData, setAdminapproRecordsData] = useState<RowData[]>([]);
    const [pendingrecordsData, setPendingRecordsData] = useState<RowData[]>([]);
    const [billunpaidrecordsData, setBillunpaidRecordsData] = useState<RowData[]>([]);
    const [billpaidrecordsData, setBillpaidRecordsData] = useState<RowData[]>([]);
    const [loading, setloading] = useState(true);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'reference_no', direction: 'asc' });
    const access_token = localStorage.getItem('access_token');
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
    //LOADER
    useEffect(() => {
        loderData();
    }, []);
    const loderData = async () => {
        try {
            setloading(true); // Set loading state to true while fetching data

            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/flights/getAllAuthoneFlightBookings`, {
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

    //Unassigned
    useEffect(() => {
        // Fetch data from API
        fetchData();
    }, []);
    const fetchData = async () => {
        try {
            if (access_token) {
                // const access_token = '6b397908e5cd5e8ae6ccc113fbfbf6c2'; // Replace this with your actual access token
                // const booking_type = 'unassigned'; // Replace this with your actual status

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // formData.append('booking_type', booking_type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/flights/getAllAuthoneFlightBookings`, {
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
                // const bookings = data.Bookings;
                const Unassignedbookings = data.Bookings.filter((booking: any) => booking.booking_type === 'unassigned');

                if (Array.isArray(Unassignedbookings)) {
                    setUnassignedRecords(Unassignedbookings);
                    setUnassignedRecordsData(Unassignedbookings.slice(0, pageSize));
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
        const filteredData = unassignedRecords.filter((item) => {
            return Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase()));
          });
        setUnassignedRecordsData(filteredData.slice(0, pageSize));
        setPage(1);
    }, [search]);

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
        setUnassignedRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus]);
    const handleActionClick1 = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/Approver_1/Flight/ActiveUnAssigned/view/${rowData.id}`, { state: { rowData } });
    };

    //Assigned
    useEffect(() => {
        // Fetch data from API
        fetchData1();
    }, []);
    const fetchData1 = async () => {
        try {
            if (access_token) {
                // const access_token = '6b397908e5cd5e8ae6ccc113fbfbf6c2'; // Replace this with your actual access token
                // const booking_type = 'assigned'; // Replace this with your actual status

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // formData.append('booking_type', booking_type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/flights/getAllAuthoneFlightBookings`, {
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
                const bookings = data.Bookings.filter((booking: any) => booking);
                const assignedbookings = data.Bookings.filter((booking: any) => booking.booking_type == 'assigned');
                setOne(bookings);

                if (Array.isArray(assignedbookings)) {
                    setassignedRecords(assignedbookings);
                    setAssignedRecordsData(assignedbookings.slice(0, pageSize));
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
        setAssignedRecordsData([...assignedRecords.slice(from, to)]);
    }, [page, pageSize, assignedRecords]);
    
    useEffect(() => {
        const filteredData = assignedRecords.filter((item) => {
            return Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase()));
          });
        setAssignedRecordsData(filteredData.slice(0, pageSize));
        setPage(1);
    }, [search]);

    useEffect(() => {
        const sortedData = [...assignedRecords].sort((a, b) => {
            if (a[sortStatus.columnAccessor] < b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? -1 : 1;
            }
            if (a[sortStatus.columnAccessor] > b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });
        setAssignedRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus]);

    const handleActionClick = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/Approver_1/Flight/ActiveAssigned/view/${rowData.id}`, { state: { rowData } });
    };

    //Archived
    useEffect(() => {
        // Fetch data from API
        fetchData2();
    }, []);
    const fetchData2 = async () => {
        try {
            if (access_token) {
                // const access_token = '6b397908e5cd5e8ae6ccc113fbfbf6c2'; // Replace this with your actual access token
                // const booking_type = 'archived'; // Replace this with your actual status

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // formData.append('booking_type', booking_type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/flights/getAllAuthoneFlightBookings`, {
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
                // const bookings = data.Bookings;
                const archivedbookings = data.Bookings.filter((booking: any) => booking.booking_type === 'archived');

                if (Array.isArray(archivedbookings)) {
                    setArchivedRecords(archivedbookings);
                    setArchivedRecordsData(archivedbookings.slice(0, pageSize));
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
        setArchivedRecordsData([...archivedRecords.slice(from, to)]);
    }, [page, pageSize, archivedRecords]);

    useEffect(() => {
        const filteredData = archivedRecords.filter((item) => {
            return Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase()));
          });
        setArchivedRecordsData(filteredData.slice(0, pageSize));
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
    const handleActionClick2 = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/Approver_1/Flight/Archived/view/${rowData.id}`, { state: { rowData } });
    };

    //Cancelled
    useEffect(() => {
        // Fetch data from API
        fetchData3();
    }, []);
    const fetchData3 = async () => {
        try {
            if (access_token) {
                // const access_token = '6b397908e5cd5e8ae6ccc113fbfbf6c2'; // Replace this with your actual access token
                // const booking_type = 'rejected'; // Replace this with your actual status

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // formData.append('booking_type', booking_type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/flights/getAllAuthoneFlightBookings`, {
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
                // const bookings = data.Bookings;
                const rejectedbookings = data.Bookings.filter((booking: any) => booking.booking_type === 'rejected');

                if (Array.isArray(rejectedbookings)) {
                    setCancelledRecords(rejectedbookings);
                    setCancelledRecordsData(rejectedbookings.slice(0, pageSize));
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

    const handleActionClick3 = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/Approver_1/Flight/Cancelled/view/${rowData.id}`, { state: { rowData } });
    };

    //Spocapproval
    useEffect(() => {
        // Fetch data from API
        SpocData();
    }, []);

    const SpocData = async () => {
        try {
            if (access_token) {
                // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // Fetch data from API

                const response = await fetch(`${API_BASE_URL}/flights/getAllAuthoneFlightBookings`, {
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
                const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'unbilled');

                // console.log(pendingBookings);
                if (Array.isArray(pendingBookings)) {
                    setSpocapproRecords(pendingBookings);
                    setSpocapproRecordsData(pendingBookings.slice(0, pageSize));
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
        setSpocapproRecordsData([...spocapproRecords.slice(from, to)]);
    }, [page, pageSize, spocapproRecords]);

    useEffect(() => {
        const filteredData = spocapproRecords.filter((item) => {
            return Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase()));
          });
          setSpocapproRecordsData(filteredData.slice(0, pageSize));
        setPage(1);
    }, [search]);

    useEffect(() => {
        const sortedData = [...spocapproRecords].sort((a, b) => {
            if (a[sortStatus.columnAccessor] < b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? -1 : 1;
            }
            if (a[sortStatus.columnAccessor] > b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });
        setSpocapproRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus]);

    const handleActionClick4 = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/Approver_1/Flight/Pending_spoc/view/${rowData.id}`, { state: { rowData } });
    };

    //ADMIN Approval
    useEffect(() => {
        // Fetch data from API
        AdminData();
    }, []);

    const AdminData = async () => {
        try {
            if (access_token) {
                // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // Fetch data from API

                const response = await fetch(`${API_BASE_URL}/flights/getAllAuthoneFlightBookings`, {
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
                const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_admin_approval');

                // console.log(pendingBookings);
                if (Array.isArray(pendingBookings)) {
                    setAdminapproRecords(pendingBookings);
                    setAdminapproRecordsData(pendingBookings.slice(0, pageSize));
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
        setAdminapproRecordsData([...adminapproRecords.slice(from, to)]);
    }, [page, pageSize, adminapproRecords]);

    useEffect(() => {
        const filteredData = adminapproRecords.filter((item) => {
            return Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase()));
          });
        setAdminapproRecordsData(filteredData.slice(0, pageSize));
        setPage(1);
    }, [search]);

    useEffect(() => {
        const sortedData = [...adminapproRecords].sort((a, b) => {
            if (a[sortStatus.columnAccessor] < b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? -1 : 1;
            }
            if (a[sortStatus.columnAccessor] > b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });
        setAdminapproRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus]);

    const handleActionClick5 = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/Approver_1/Flight/Pending_Admin/view/${rowData.id}`, { state: { rowData } });
    };

    //clearForBilling
    useEffect(() => {
        // Fetch data from API
        clearedData();
    }, []);

    const clearedData = async () => {
        try {
            if (access_token) {
                // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token
                const user_type = 'approver1';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user_type', user_type);
                // Fetch data from API

                const response = await fetch(`${API_BASE_URL}/flights/getAllAuthoneFlightBookings`, {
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
                const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'cleared_for_billing');

                // console.log(pendingBookings);
                if (Array.isArray(pendingBookings)) {
                    setUnbilledRecords(pendingBookings);
                    setUnbilledRecordsData(pendingBookings.slice(0, pageSize));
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
        setUnbilledRecordsData([...unbilledRecords.slice(from, to)]);
    }, [page, pageSize, unbilledRecords]);

    useEffect(() => {
        const filteredData = unbilledRecords.filter((item) =>{
            return Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase()));
          });
        setUnbilledRecordsData(filteredData.slice(0, pageSize));
        setPage(1);
    }, [search]);

    useEffect(() => {
        const sortedData = [...unbilledRecords].sort((a, b) => {
            if (a[sortStatus.columnAccessor] < b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? -1 : 1;
            }
            if (a[sortStatus.columnAccessor] > b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });
        setUnbilledRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus]);

    const handleActionClick6 = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/Approver_1/Flight/ClearedForBilling/view/${rowData.id}`, { state: { rowData } });
    };

    //Undercorreaction
    useEffect(() => {
        // Fetch data from API
        pendingData();
    }, []);

    const pendingData = async () => {
        try {
            if (access_token) {
                // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token
                const user_type = 'approver1';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user_type', user_type);
                // Fetch data from API

                const response = await fetch(`${API_BASE_URL}/flights/getAllAuthoneFlightBookings`, {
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
                const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'pending_correactions');

                // console.log(pendingBookings);
                if (Array.isArray(pendingBookings)) {
                    setPendingRecords(pendingBookings);
                    setPendingRecordsData(pendingBookings.slice(0, pageSize));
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
        setPendingRecordsData([...pendingRecords.slice(from, to)]);
    }, [page, pageSize, pendingRecords]);

    useEffect(() => {
        const filteredData = pendingRecords.filter((item) => {
            return Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase()));
          });
        setPendingRecordsData(filteredData.slice(0, pageSize));
        setPage(1);
    }, [search]);

    useEffect(() => {
        const sortedData = [...pendingRecords].sort((a, b) => {
            if (a[sortStatus.columnAccessor] < b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? -1 : 1;
            }
            if (a[sortStatus.columnAccessor] > b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });
        setPendingRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus]);

    const handleActionClick7 = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/Approver_1/Flight/Undercorrelation/view/${rowData.id}`, { state: { rowData } });
    };

    //BilledUNpaid
    useEffect(() => {
        // Fetch data from API
        unpaidData();
    }, []);

    const unpaidData = async () => {
        try {
            if (access_token) {
                // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token
                const user_type = 'approver1';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user_type', user_type);
                // Fetch data from API

                const response = await fetch(`${API_BASE_URL}/flights/getAllAuthoneFlightBookings`, {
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
                const billedBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'billed');

                // console.log(pendingBookings);
                if (Array.isArray(billedBookings)) {
                    setBillunpaidRecords(billedBookings);
                    setBillunpaidRecordsData(billedBookings.slice(0, pageSize));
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
        setBillunpaidRecordsData([...billunpaidRecords.slice(from, to)]);
    }, [page, pageSize, billunpaidRecords]);

    useEffect(() => {
        const filteredData = billunpaidRecords.filter((item) => {
            return Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase()));
          });
        setBillunpaidRecordsData(filteredData.slice(0, pageSize));
        setPage(1);
    }, [search]);

    useEffect(() => {
        const sortedData = [...billunpaidRecords].sort((a, b) => {
            if (a[sortStatus.columnAccessor] < b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? -1 : 1;
            }
            if (a[sortStatus.columnAccessor] > b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });
        setBillunpaidRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus]);

    const handleActionClick8 = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/Approver_1/Flight/Unpaid/view/${rowData.id}`, { state: { rowData } });
    };

    //Billpaid
    useEffect(() => {
        // Fetch data from API
        paidData();
    }, []);

    const paidData = async () => {
        try {
            if (access_token) {
                // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token
                const user_type = 'approver1';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user_type', user_type);
                // Fetch data from API

                const response = await fetch(`${API_BASE_URL}/flights/getAllAuthoneFlightBookings`, {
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
                const pendingBookings = data.Bookings.filter((booking: any) => booking.booking_type === 'paid');

                // console.log(pendingBookings);
                if (Array.isArray(pendingBookings)) {
                    setBillpaidRecords(pendingBookings);
                    setBillpaidRecordsData(pendingBookings.slice(0, pageSize));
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
        setBillpaidRecordsData([...billpaidRecords.slice(from, to)]);
    }, [page, pageSize, billpaidRecords]);

    useEffect(() => {
        const filteredData = billpaidRecords.filter((item) => {
            return Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase()));
          });
        setBillpaidRecordsData(filteredData.slice(0, pageSize));
        setPage(1);
    }, [search]);

    useEffect(() => {
        const sortedData = [...billpaidRecords].sort((a, b) => {
            if (a[sortStatus.columnAccessor] < b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? -1 : 1;
            }
            if (a[sortStatus.columnAccessor] > b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });
        setBillpaidRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus]);

    const handleActionClick9 = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/Approver_1/Flight/Paid/view/${rowData.id}`, { state: { rowData } });
    };

    //canncel Booking
    const [cancelledIds, setCancelledIds] = useState<string[]>([]);
    const handleCancel = async (rowData: RowData) => {
        try {
            if (access_token) {
                const id = rowData.id;
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('booking_id', id);

                // Show confirmation dialog
                const confirmation = await Swal.fire({
                    title: 'Confirm Cancellation',
                    text: 'Are you sure you want to cancel this booking?',
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes, cancel it!',
                    customClass:'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    // Proceed with cancellation
                    const response = await fetch(`${API_BASE_URL}/flights/rejectAuthoneFlightBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();
                    if (response.ok) {
                        // Display success message
                        Swal.fire({
                            title: 'Booking Cancelled',
                            text: 'The booking has been successfully cancelled.',
                            icon: 'success',
                            customClass:'sweet-alerts',
                        });

                        // Update UI to reflect cancellation
                        setCancelledIds((prevIds) => [...prevIds, id]);
                    } else {
                        // Handle error or display error message
                        Swal.fire({
                            title: 'Error',
                            text: 'Failed to cancel booking. Please try again later.',
                            icon: 'error',
                            customClass:'sweet-alerts',
                        });
                    }
                }
            }
        } catch (error) {
            console.error('Error cancelling booking:', error);
            // Handle error, e.g., display a generic error message
            Swal.fire({
                title: 'Error',
                text: 'An error occurred while processing your request. Please try again later.',
                icon: 'error',
            });
        }
    };

    //Accept Bookings
    const [acceptIds, setAcceptIds] = useState<string[]>([]);
    const [hiddenIds, setHiddenIds] = useState<string[]>([]);

    // Function to handle acceptance request
    const handleAccept = async (rowData: RowData) => {
        try {
            if (access_token) {
                const id = rowData.id;
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('booking_id', id);

                // Show confirmation dialog
                const confirmation = await Swal.fire({
                    title: 'Confirm Acceptance',
                    text: 'Are you sure you want to accept this booking?',
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#228B22',
                    cancelButtonColor: '#d33',
                    confirmButtonText: 'Yes, accept it!',
                    customClass:'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    // Immediately show "Accepted"
                    setAcceptIds((prevIds) => [...prevIds, id]);

                    // Proceed with acceptance
                    const response = await fetch(`${API_BASE_URL}/flights/acceptAuthoneFlightBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    if (response.ok) {
                        // Display success message

                        // Set a timeout to transition from "Accepted" to hidden after 2 seconds
                        setTimeout(() => {
                            setAcceptIds((prevIds) => prevIds.filter((acceptId) => acceptId !== id));
                            setHiddenIds((prevIds) => {
                                const newHiddenIds = [...prevIds, id];
                                localStorage.setItem('hiddenIds', JSON.stringify(newHiddenIds));
                                return newHiddenIds;
                            });
                        }, 2000);
                    } else {
                        // Handle error or display error message
                        Swal.fire({
                            title: 'Error',
                            text: 'Failed to accept booking. Please try again later.',
                            icon: 'error',
                            customClass:'sweet-alerts',
                        });
                    }
                }
            }
        } catch (error) {
            console.error('Error accepting booking:', error);
            // Handle error, e.g., display a generic error message
            Swal.fire({
                title: 'Error',
                text: 'An error occurred while processing your request. Please try again later.',
                icon: 'error',
            });
        }
    };

    // Function to render accept button with proper status
    const renderAcceptButton = (rowData: RowData) => {
        const id = rowData.id;
        const isAccepted = acceptIds.includes(id);
        const isHidden = hiddenIds.includes(id);
        const isApproved = rowData.status_company === 'Approved';
    
        if (isHidden || isApproved) {
            return null; // Render nothing if ID is in hiddenIds or status_company is 'approved'
        }

        return isAccepted ? (
            <p style={{ color: 'blue' }}>Approved</p>
        ) : (
            <button className="btn btn-success" onClick={() => handleAccept(rowData)}>
                Approve
            </button>
        );
    };
    useEffect(() => {
        // Retrieve hidden IDs from local storage on initial load
        const storedHiddenIds = localStorage.getItem('hiddenIds');
        if (storedHiddenIds) {
            setHiddenIds(JSON.parse(storedHiddenIds));
        }
    }, []);
    //DOWNLOAD BOOKING DETAILS
    const [fromDate, setFromDate] = useState([]);
    const [toDate, setToDate] = useState([]);
    const [selectedBookingType, setSelectedBookingType] = useState([]);
    const [one, setOne] = useState([]);
    const [InputValues, setInputValues] = useState({
        fromdate: '',
        todate: '',
        bookingtype: '',
    });
    const handleInputChange = async (fieldName: keyof InputState, value: any) => {
        setInputValues((prevValues) => ({
            ...prevValues,
            [fieldName]: value,
        }));
    };
    const handleSelectChange = (event: { target: { value: any } }) => {
        const value = event.target.value;
        setSelectedBookingType(value);
        setInputValues((prevValues) => ({
            ...prevValues,
            bookingtype: value,
        }));
    };
    const [DownloadData, setDownloadData] = useState([]);
    const [error, setError] = useState('');
    const Download = () => {
        //    console.log(one);
        let bookingData: any = [];

        if (InputValues.bookingtype === 'BookingDate') {
            let fromDate = new Date(InputValues.fromdate);
            let toDate = new Date(InputValues.todate);
            if (fromDate >= toDate) {
                setError('SELECT THE DATES PROPERLY');
                // console.log(error);
            } else {
                setError('');
                console.log(InputValues.bookingtype);
                // console.log(one);
                let filteredBookings = one.filter((booking: { booking_datetime: string }) => {
                    let bookingDate = new Date(booking.booking_datetime);
                    return bookingDate >= fromDate && bookingDate <= toDate;
                });

                filteredBookings.forEach((booking) => {
                    // console.log(booking);
                    bookingData.push(booking);
                    console.log(bookingData);
                });
                setDownloadData(bookingData);
            }
        }
        if (InputValues.bookingtype === 'ServiceDate') {
            let fromDate = new Date(InputValues.fromdate);
            let toDate = new Date(InputValues.todate);
            console.log(InputValues.bookingtype);
            if (fromDate >= toDate) {
                setError('SELECT THE DATES PROPERLY');
            } else {
                let filteredBookings = one.filter((booking: { date_of_journey: string }) => {
                    let serviceDate = new Date(booking.date_of_journey);
                    return serviceDate >= fromDate && serviceDate <= toDate;
                });

                filteredBookings.forEach((booking) => {
                    console.log(booking);
                    bookingData.push(booking);
                    // setArchivedData(booking);
                });
                setDownloadData(bookingData);
            }
        }
        // console.log(DownloadData);
    };

    return (
        <div>
            {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (
                <div className="panel">
                    {/* <h5 className="font-semibold text-xs dark:text-white-light">Taxi</h5> */}
                    <Tab.Group>
                        <Tab.List className="mt-3 flex flex-wrap justify-center border-b border-white-light dark:border-[#191e3a]">
                            <Tab as={Fragment}>
                                {({ selected }) => (
                                    <button
                                        className={`${
                                            selected ? '!border-white-light !border-b-white nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''
                                        } ' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white dark:hover:border-[#191e3a] dark:hover:border-b-black`}
                                    >
                                        Flight Bookings
                                    </button>
                                )}
                            </Tab>
                            <Tab as={Fragment}>
                                {({ selected }) => (
                                    <button
                                        className={`${
                                            selected ? '!border-white-light !border-b-white nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''
                                        } dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white dark:hover:border-[#191e3a]`}
                                    >
                                        Flight Invoice
                                    </button>
                                )}
                            </Tab>
                        </Tab.List>
                        <Tab.Panels>
                            <Tab.Panel>
                                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6 ">
                                    <div className="grid lg:grid-cols-4 ltr:ml-auto rtl:mr-auto display">
                                        <form className="display">
                                            <input
                                                type="date"
                                                className="form-input w-full"
                                                id="fromdate"
                                                value={InputValues.fromdate}
                                                onChange={(e) => handleInputChange('fromdate', e.target.value)}
                                            />
                                            &nbsp;&nbsp;
                                            <input type="date" className="form-input w-full" id="toDate" value={InputValues.todate} onChange={(e) => handleInputChange('todate', e.target.value)} />
                                            &nbsp;&nbsp;
                                            <select className="form-select text-white-dark" id="bookingType" required value={selectedBookingType} onChange={handleSelectChange} onBlur={Download}>
                                                <option>--By--</option>
                                                <option value={'BookingDate'}>BookingDate</option>
                                                <option value={'ServiceDate'}>ServiceDate</option>
                                            </select>
                                            &nbsp;&nbsp;
                                            <button className="btn btn-success" disabled={!!error}>
                                                {error ? (
                                                    'DownloadReport'
                                                ) : (
                                                    <CSVLink data={DownloadData} filename="FlightBookingReport" className="btn btn-success">
                                                        DownloadReport
                                                    </CSVLink>
                                                )}
                                            </button>
                                        </form>
                                    </div>
                                </div>
                                {error && (
                                    <p className=" ltr:ml-auto rtl:mr-auto error display" style={{ color: 'red' }}>
                                        {error}
                                    </p>
                                )}
                                <Tab.Group>
                                <Tab.List className="mt-3 flex flex-wrap border-b border-white-light dark:border-[#191e3a]">
                                        <Tab as={Fragment}>
                                            {({ selected }) => (
                                                <button
                                                    className={`${selected ? '!border-white-light !border-b-white  nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
                                                    dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white text-xs`}
                                                >
                                                    Active Bookings: UnAssigned
                                                </button>
                                            )}
                                        </Tab>
                                        <Tab as={Fragment}>
                                            {({ selected }) => (
                                                <button
                                                    className={`${selected ? '!border-white-light !border-b-white nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
                                                    dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white text-xs`}
                                                >
                                                    Active Bookings: Assigned
                                                </button>
                                            )}
                                        </Tab>
                                        <Tab as={Fragment}>
                                            {({ selected }) => (
                                                <button
                                                className={`${selected ? '!border-white-light !border-b-white nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
                                                dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white text-xs`}
                                            >    Archived Bookings
                                                </button>
                                            )}
                                        </Tab>
                                        <Tab as={Fragment}>
                                            {({ selected }) => (
                                                <button
                                                    className={`${selected ? '!border-white-light !border-b-white nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
                                                    dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white text-xs`}
                                                >
                                                    Cancelled / Rejected Bookings
                                                </button>
                                            )}
                                        </Tab>
                                    </Tab.List>
                                    <Tab.Panels>
                                        <Tab.Panel>
                                            {/* <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6 ">
                                        <div className="grid lg:grid-cols-4 ltr:ml-auto rtl:mr-auto gap-2">
                                            <input id="horizontalCode_desc" type="date" className="form-input w-auto" />
                                            <input id="horizontalCode_desc" type="date" className="form-input w-auto" />
                                            <select id="ctnSelect1" className="form-select text-white-dark" required>
                                                <option>--By--</option>
                                                <option>Booking Date</option>
                                                <option>Service Date</option>
                                            </select>
                                            <button className="btn btn-success">Download Booking Reports</button>
                                        </div>
                                    </div> */}
                                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                                <div className=" ltr:ml-auto rtl:mr-auto ">
                                                    <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                                </div>
                                            </div>
                                            <div className="datatables">
                                                <DataTable
                                                    highlightOnHover
                                                    className="whitespace-nowrap table-striped table-hover table-bordered table-compact"
                                                    records={unassignedrecordsData}
                                                    columns={[
                                                        { accessor: 'reference_no', title: 'Booking ID', sortable: true },
                                                        { accessor: 'user_name', title: 'Spoc Name', sortable: true },
                                                        { accessor: 'from_city', title: 'From City', sortable: true },
                                                        { accessor: 'to_city', title: 'To City', sortable: true },
                                                        { accessor: 'booking_datetime', title: 'Booking Date|Time	', sortable: true,render: (rowData: RowData) => formatDate(rowData.booking_datetime) },
                                                        { accessor: 'departure_date', title: 'Journey Date|Time	', sortable: true ,render: (rowData: RowData) => formatDate(rowData.departure_date) },
                                                        {
                                                            accessor: 'status_company',
                                                            title: 'Client Approval Status',
                                                            sortable: true,
                                                            render: (rowData: RowData) => (
                                                                <span style={{ color: rowData.status_company_color }}>
                                                                    {rowData.status_company}
                                                                </span>
                                                            ),
                                                        },
                                                        {
                                                            accessor: 'status_taxivaxi',
                                                            title: 'Cotrav Status',
                                                            sortable: true,
                                                            render: (rowData: RowData) => (
                                                                <span style={{ color: rowData.status_taxivaxi_color }}>
                                                                    {rowData.status_taxivaxi}
                                                                </span>
                                                            ),
                                                        },
                                                        {
                                                            accessor: 'actions',
                                                            title: 'Approve Booking',
                                                            sortable: false,
                                                            render: (rowData: RowData) => renderAcceptButton(rowData),
                                                        },
                                                        {
                                                            accessor: 'actions',
                                                            title: 'Reject Booking',
                                                            sortable: false,
                                                            render: (rowData: RowData) => {
                                                                const id = rowData.id;
                                                                const isCancelled = cancelledIds.includes(id);

                                                                return isCancelled ? (
                                                                    <p style={{ color: 'red' }}>Rejected</p>
                                                                ) : (
                                                                    <button className="btn btn-danger" onClick={() => handleCancel(rowData)}>
                                                                        Reject
                                                                    </button>
                                                                );
                                                            },
                                                        },
                                                        {
                                                            accessor: 'details',
                                                            title: 'Details',
                                                            sortable: false,
                                                            render: (rowData: RowData) => (
                                                                <button className="btn btn-primary" onClick={() => handleActionClick1(rowData)}>
                                                                    Details
                                                                </button>
                                                            ),
                                                        },
                                                    ]}
                                                    totalRecords={unassignedRecords.length}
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
                                        </Tab.Panel>
                                        <Tab.Panel>
                                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                                <div className="ltr:ml-auto rtl:mr-auto ">
                                                    <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                                </div>
                                            </div>
                                            <div className="datatables">
                                                <DataTable
                                                    highlightOnHover
                                                    className="whitespace-nowrap table-striped table-hover table-bordered table-compact"
                                                    records={assignedrecordsData}
                                                    columns={[
                                                        { accessor: 'reference_no', title: 'Booking ID', sortable: true },
                                                        { accessor: 'user_name', title: 'Spoc Name', sortable: true },
                                                        { accessor: 'from_city', title: 'From City', sortable: true },
                                                        { accessor: 'to_city', title: 'To City', sortable: true },
                                                        { accessor: 'booking_datetime', title: 'Booking Date|Time	', sortable: true,render: (rowData: RowData) => formatDate(rowData.booking_datetime) },
                                                        { accessor: 'departure_date', title: 'Journey Date|Time	', sortable: true ,render: (rowData: RowData) => formatDate(rowData.departure_date)},
                                                       
                                                        {
                                                            accessor: 'details',
                                                            title: 'Details',
                                                            sortable: false,
                                                            render: (rowData: RowData) => (
                                                                <button className="btn btn-primary" onClick={() => handleActionClick(rowData)}>
                                                                    Details
                                                                </button>
                                                            ),
                                                        },
                                                    ]}
                                                    totalRecords={assignedRecords.length}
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
                                        </Tab.Panel>
                                        <Tab.Panel>
                                            {/* <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6 ">
                                        <div className="grid lg:grid-cols-4 ltr:ml-auto rtl:mr-auto gap-2">
                                            <input id="horizontalCode_desc" type="date" className="form-input w-auto" />
                                            <input id="horizontalCode_desc" type="date" className="form-input w-auto" />
                                            <select id="ctnSelect1" className="form-select text-white-dark" required>
                                                <option>--By--</option>
                                                <option>Booking Date</option>
                                                <option>Service Date</option>
                                            </select>
                                            <button className="btn btn-success">Download Booking Reports</button>
                                        </div>
                                    </div> */}
                                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                                <div className="ltr:ml-auto rtl:mr-auto ">
                                                    <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                                </div>
                                            </div>
                                            <div className="datatables">
                                                <DataTable
                                                    highlightOnHover
                                                    className="whitespace-nowrap table-striped table-hover table-bordered table-compact"
                                                    records={archivedrecordsData}
                                                    columns={[
                                                        { accessor: 'reference_no', title: 'Booking ID', sortable: true },
                                                        { accessor: 'user_name', title: 'Spoc Name', sortable: true },
                                                        { accessor: 'from_city', title: 'From City', sortable: true },
                                                        { accessor: 'to_city', title: 'To City', sortable: true },
                                                        { accessor: 'booking_datetime', title: 'Booking Date|Time	', sortable: true ,render: (rowData: RowData) => formatDate(rowData.booking_datetime)},
                                                        { accessor: 'departure_date', title: 'Journey Date|Time	', sortable: true ,render: (rowData: RowData) => formatDate(rowData.departure_date)},
                                                        {
                                                            accessor: 'status_company',
                                                            title: 'Client Approval Status',
                                                            sortable: true,
                                                            render: (rowData: RowData) => (
                                                                <span style={{ color: rowData.status_company_color }}>
                                                                    {rowData.status_company}
                                                                </span>
                                                            ),
                                                        },
                                                        {
                                                            accessor: 'status_taxivaxi',
                                                            title: 'Cotrav Status',
                                                            sortable: true,
                                                            render: (rowData: RowData) => (
                                                                <span style={{ color: rowData.status_taxivaxi_color }}>
                                                                    {rowData.status_taxivaxi}
                                                                </span>
                                                            ),
                                                        },
                                                        {
                                                            accessor: 'details',
                                                            title: 'Details',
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
                                        </Tab.Panel>
                                        <Tab.Panel>
                                            {/* <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6 ">
                                        <div className="grid lg:grid-cols-4 ltr:ml-auto rtl:mr-auto gap-2">
                                            <input id="horizontalCode_desc" type="date" className="form-input w-auto" />
                                            <input id="horizontalCode_desc" type="date" className="form-input w-auto" />
                                            <select id="ctnSelect1" className="form-select text-white-dark" required>
                                                <option>--By--</option>
                                                <option>Booking Date</option>
                                                <option>Service Date</option>
                                            </select>
                                            <button className="btn btn-success">Download Booking Reports</button>
                                        </div>
                                    </div> */}
                                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                                                <div className="ltr:ml-auto rtl:mr-auto ">
                                                    <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                                </div>
                                            </div>
                                            <div className="datatables">
                                                <DataTable
                                                    highlightOnHover
                                                    className="whitespace-nowrap table-striped table-hover table-bordered table-compact"
                                                    records={cancelledrecordsData}
                                                    columns={[
                                                        { accessor: 'reference_no', title: 'Booking ID', sortable: true },
                                                        { accessor: 'user_name', title: 'Spoc Name', sortable: true },
                                                        { accessor: 'from_city', title: 'From City', sortable: true },
                                                        { accessor: 'to_city', title: 'To City', sortable: true },
                                                        { accessor: 'booking_datetime', title: 'Booking Date|Time	', sortable: true ,render: (rowData: RowData) => formatDate(rowData.booking_datetime)},
                                                        { accessor: 'departure_date', title: 'Journey Date|Time	', sortable: true ,render: (rowData: RowData) => formatDate(rowData.departure_date)},
                                                        {
                                                            accessor: 'status_company',
                                                            title: 'Client Approval Status',
                                                            sortable: true,
                                                            render: (rowData: RowData) => (
                                                                <span style={{ color: rowData.status_company_color }}>
                                                                    {rowData.status_company}
                                                                </span>
                                                            ),
                                                        },
                                                        {
                                                            accessor: 'status_taxivaxi',
                                                            title: 'Cotrav Status',
                                                            sortable: true,
                                                            render: (rowData: RowData) => (
                                                                <span style={{ color: rowData.status_taxivaxi_color }}>
                                                                    {rowData.status_taxivaxi}
                                                                </span>
                                                            ),
                                                        },
                                                        {
                                                            accessor: 'details',
                                                            title: 'Details',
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
                                        </Tab.Panel>
                                    </Tab.Panels>
                                </Tab.Group>
                            </Tab.Panel>
                            <Tab.Panel>
                                <Tab.Group>
                                <Tab.List className="mt-3 flex flex-wrap border-b border-white-light dark:border-[#191e3a]">
                                        <Tab as={Fragment}>
                                            {({ selected }) => (
                                                <button
                                                    className={`${selected ? '!border-white-light !border-b-white  nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
                                                    dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white text-xs`}
                                                >
                                                    Unbilled | Pending SPOC Approval
                                                </button>
                                            )}
                                        </Tab>
                                        <Tab as={Fragment}>
                                            {({ selected }) => (
                                                <button
                                                    className={`${selected ? '!border-white-light !border-b-white nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
                                                    dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white text-xs`}
                                                >
                                                    Unbilled | Pending Admin Approval
                                                </button>
                                            )}
                                        </Tab>
                                        <Tab as={Fragment}>
                                            {({ selected }) => (
                                                <button
                                                    className={`${selected ? '!border-white-light !border-b-white  nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
                                                    dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white text-xs`}
                                                >
                                                    Unbilled | Cleared For Billing
                                                </button>
                                            )}
                                        </Tab>
                                        <Tab as={Fragment}>
                                            {({ selected }) => (
                                                <button
                                                    className={`${selected ? '!border-white-light !border-b-white nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
                                                    dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white text-xs`}
                                                >
                                                    Pending | Under Correaction / Comments
                                                </button>
                                            )}
                                        </Tab>
                                        <Tab as={Fragment}>
                                            {({ selected }) => (
                                                <button
                                                    className={`${selected ? '!border-white-light !border-b-white  nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
                                                    dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white text-xs`}
                                                >
                                                    Billed|Unpaid
                                                </button>
                                            )}
                                        </Tab>
                                        <Tab as={Fragment}>
                                            {({ selected }) => (
                                                <button
                                                    className={`${selected ? '!border-white-light !border-b-white nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
                                                    dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white text-xs`}
                                                >
                                                    Billed|Paid
                                                </button>
                                            )}
                                        </Tab>
                                    </Tab.List>
                                    <Tab.Panels>
                                        <Tab.Panel>
                                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6 ">
                                                <div className=" ltr:ml-auto rtl:mr-auto ">
                                                    <button className="btn btn-success">Download Booking Report</button>
                                                </div>
                                            </div>
                                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6 ">
                                                <div className=" ltr:ml-auto rtl:mr-auto ">
                                                    <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                                </div>
                                            </div>
                                            <div className="datatables">
                                                <DataTable
                                                    highlightOnHover
                                                    className={`${isRtl ? 'whitespace-wrap table-hover' : 'whitespace-wrap table-hover'}`}
                                                    records={spocapprorecordsData}
                                                    columns={[
                                                        { accessor: 'reference_no', title: 'Booking ID', sortable: true },
                                                        { accessor: 'user_name', title: 'SPOC Name', sortable: true },
                                                        { accessor: 'from_city', title: 'Pickup location', sortable: true },
                                                        { accessor: 'to_city', title: 'Drop location', sortable: true },
                                                        { accessor: 'booking_datetime', title: 'Booking Date|Time	', sortable: true ,render: (rowData: RowData) => formatDate(rowData.booking_datetime) },
                                                        { accessor: 'departure_date', title: 'Pickup Date|Time	', sortable: true ,render: (rowData: RowData) => formatDate(rowData.departure_date)},
                                                        { accessor: 'invoice_created', title: 'Invoice Date', sortable: true ,render: (rowData: RowData) => formatDate(rowData.invoice_created)},
                                                        { accessor: 'sub_total', title: 'Invoice Amount', sortable: true },
                                                        {
                                                            accessor: 'details',
                                                            title: 'Details',
                                                            sortable: false,
                                                            render: (rowData: RowData) => (
                                                                <button className="btn btn-primary" onClick={() => handleActionClick4(rowData)}>
                                                                    Details
                                                                </button>
                                                            ),
                                                        },
                                                    ]}
                                                    totalRecords={spocapproRecords.length}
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
                                        </Tab.Panel>
                                        <Tab.Panel>
                                            <div className="flex md:items-center md:flex-row flex col mb-5 gap-5 mt-6">
                                                <div className="ltr:ml-auto rtl:mr-auto ">
                                                    <button className="btn btn-success">Download Booking Report</button>
                                                </div>
                                            </div>
                                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6 ">
                                                <div className=" ltr:ml-auto rtl:mr-auto ">
                                                    <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                                </div>
                                            </div>
                                            <div className="datatables">
                                                <DataTable
                                                    highlightOnHover
                                                    className={`${isRtl ? 'whitespace-wrap table-hover' : 'whitespace-wrap table-hover'}`}
                                                    records={adminapprorecordsData}
                                                    columns={[
                                                        { accessor: 'reference_no', title: 'Booking ID', sortable: true },
                                                        { accessor: 'user_name', title: 'SPOC Name', sortable: true },
                                                        { accessor: 'from_city', title: 'Pickup location', sortable: true },
                                                        { accessor: 'to_city', title: 'Drop location', sortable: true },
                                                        { accessor: 'booking_datetime', title: 'Booking Date|Time', sortable: true ,render: (rowData: RowData) => formatDate(rowData.booking_datetime)},
                                                        { accessor: 'departure_date', title: 'Pickup Date|Time', sortable: true,render: (rowData: RowData) => formatDate(rowData.departure_date) },
                                                        { accessor: 'invoice_created', title: 'Invoice Date| Time', sortable: true ,render: (rowData: RowData) => formatDate(rowData.invoice_created)},
                                                        { accessor: 'sub_total', title: 'Invoice Amount', sortable: true },
                                                        { accessor: 'spoc_accept_time', title: 'SPOC Clearance Date | Time', sortable: true ,render: (rowData: RowData) => formatDate(rowData.spoc_accept_time)},
                                                        { accessor: 'invoice_date', title: 'Approve', sortable: true },
                                                        { accessor: 'spoc_comment', title: 'Comment', sortable: true },
                                                        {
                                                            accessor: 'details',
                                                            title: 'Details',
                                                            sortable: false,
                                                            render: (rowData: RowData) => (
                                                                <button className="btn btn-primary" onClick={() => handleActionClick5(rowData)}>
                                                                    Details
                                                                </button>
                                                            ),
                                                        },
                                                    ]}
                                                    totalRecords={adminapproRecords.length}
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
                                        </Tab.Panel>
                                        <Tab.Panel>
                                            <div className="flex md:items-center md:flex-row flex col mb-5 gap-5 mt-6">
                                                <div className="ltr:ml-auto rtl:mr-auto ">
                                                    <button className="btn btn-success">Download Booking Report</button>
                                                </div>
                                            </div>
                                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6 ">
                                                <div className=" ltr:ml-auto rtl:mr-auto ">
                                                    <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                                </div>
                                            </div>
                                            <div className="datatables">
                                                <DataTable
                                                    highlightOnHover
                                                    className={`${isRtl ? 'whitespace-wrap table-hover' : 'whitespace-wrap table-hover'}`}
                                                    records={unbilledrecordsData}
                                                    columns={[
                                                        { accessor: 'reference_no', title: 'Booking ID', sortable: true },
                                                        { accessor: 'user_name', title: 'SPOC Name', sortable: true },
                                                        { accessor: 'from_city', title: 'Pickup location', sortable: true },
                                                        { accessor: 'to_city', title: 'Drop location', sortable: true },
                                                        { accessor: 'booking_datetime', title: 'Booking Date|Time	', sortable: true ,render: (rowData: RowData) => formatDate(rowData.booking_datetime)},
                                                        { accessor: 'departure_date', title: 'Pickup Date|Time	', sortable: true ,render: (rowData: RowData) => formatDate(rowData.departure_date)},
                                                        { accessor: 'invoice_created', title: 'Invoice Date| Time', sortable: true ,render: (rowData: RowData) => formatDate(rowData.invoice_created)},
                                                        { accessor: 'sub_total', title: 'Invoice Amount', sortable: true },
                                                        { accessor: 'spoc_accept_time', title: 'SPOC Clearance Date | Time', sortable: true ,render: (rowData: RowData) => formatDate(rowData.spoc_accept_time)},
                                                        { accessor: 'admin_accept_time', title: 'Admin Clearance Date | Time', sortable: true ,render: (rowData: RowData) => formatDate(rowData.admin_accept_time) },
                                                        {
                                                            accessor: 'details',
                                                            title: 'Details',
                                                            sortable: false,
                                                            render: (rowData: RowData) => (
                                                                <button className="btn btn-primary" onClick={() => handleActionClick6(rowData)}>
                                                                    Details
                                                                </button>
                                                            ),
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
                                        </Tab.Panel>
                                        <Tab.Panel>
                                            <div className="flex md:items-center md:flex-row flex col mb-5 gap-5 mt-6">
                                                <div className="ltr:ml-auto rtl:mr-auto ">
                                                    <button className="btn btn-success">Download Booking Report</button>
                                                </div>
                                            </div>
                                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6 ">
                                                <div className=" ltr:ml-auto rtl:mr-auto ">
                                                    <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                                </div>
                                            </div>
                                            <div className="datatables">
                                                <DataTable
                                                    highlightOnHover
                                                    className={`${isRtl ? 'whitespace-wrap table-hover' : 'whitespace-wrap table-hover'}`}
                                                    records={pendingrecordsData}
                                                    columns={[
                                                        { accessor: 'reference_no', title: 'Booking ID', sortable: true },
                                                        { accessor: 'user_name', title: 'SPOC Name', sortable: true },
                                                        { accessor: 'from_city', title: 'Pickup location', sortable: true },
                                                        { accessor: 'to_city', title: 'Drop location', sortable: true },
                                                        { accessor: 'booking_datetime', title: 'Booking Date|Time	', sortable: true ,render: (rowData: RowData) => formatDate(rowData.booking_datetime)},
                                                        { accessor: 'departure_date', title: 'Pickup Date|Time	', sortable: true ,render: (rowData: RowData) => formatDate(rowData.departure_date)},
                                                        { accessor: 'invoice_created', title: 'Invoice Date', sortable: true ,render: (rowData: RowData) => formatDate(rowData.invoice_created)},
                                                        { accessor: 'sub_total', title: 'Invoice Amount', sortable: true },
                                                        { accessor: 'comment_client', title: 'Admin Comment', sortable: true },
                                                        { accessor: 'rejected_by', title: 'Correction Requested By', sortable: true },
                                                        {
                                                            accessor: 'details',
                                                            title: 'Details',
                                                            sortable: false,
                                                            render: (rowData: RowData) => (
                                                                <button className="btn btn-primary" onClick={() => handleActionClick7(rowData)}>
                                                                    Details
                                                                </button>
                                                            ),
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
                                        </Tab.Panel>
                                        <Tab.Panel>
                                            <div className="flex md:items-center md:flex-row flex col mb-5 gap-5 mt-6">
                                                <div className="ltr:ml-auto rtl:mr-auto ">
                                                    <button className="btn btn-success">Download Booking Report</button>
                                                </div>
                                            </div>
                                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6 ">
                                                <div className=" ltr:ml-auto rtl:mr-auto ">
                                                    <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                                </div>
                                            </div>
                                            <div className="datatables">
                                                <DataTable
                                                    highlightOnHover
                                                    className={`${isRtl ? 'whitespace-wrap table-hover' : 'whitespace-wrap table-hover'}`}
                                                    records={billunpaidrecordsData}
                                                    columns={[
                                                        { accessor: 'reference_no', title: 'Booking ID', sortable: true },
                                                        {
                                                            accessor: 'bill_reference_no | bill_date',
                                                            title: 'Bill ID | Date',
                                                            sortable: true,
                                                            render: (rowData) => `${rowData.bill_reference_no} | ${rowData.bill_date}`,
                                                        },
                                                        { accessor: 'user_name', title: 'SPOC ID|Name', sortable: true },
                                                        { accessor: 'from_city', title: 'Pickup location', sortable: true },
                                                        { accessor: 'to_city', title: 'Drop location', sortable: true },
                                                        { accessor: 'booking_datetime', title: 'Booking Date|Time	', sortable: true,render: (rowData: RowData) => formatDate(rowData.booking_datetime) },
                                                        { accessor: 'departure_date', title: 'Pickup Date|Time	', sortable: true,render: (rowData: RowData) => formatDate(rowData.departure_date) },
                                                        { accessor: 'sub_total', title: 'Invoice Amount', sortable: true },
                                                        {
                                                            accessor: 'details',
                                                            title: 'Details',
                                                            sortable: false,
                                                            render: (rowData: RowData) => (
                                                                <button className="btn btn-primary" onClick={() => handleActionClick8(rowData)}>
                                                                    Details
                                                                </button>
                                                            ),
                                                        },
                                                    ]}
                                                    totalRecords={billunpaidRecords.length}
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
                                        </Tab.Panel>
                                        <Tab.Panel>
                                            <div className="flex md:items-center md:flex-row flex col mb-5 gap-5 mt-6">
                                                <div className="ltr:ml-auto rtl:mr-auto ">
                                                    <button className="btn btn-success">Download Booking Report</button>
                                                </div>
                                            </div>
                                            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6 ">
                                                <div className=" ltr:ml-auto rtl:mr-auto ">
                                                    <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                                </div>
                                            </div>
                                            <div className="datatables">
                                                <DataTable
                                                    highlightOnHover
                                                    className={`${isRtl ? 'whitespace-wrap table-hover' : 'whitespace-wrap table-hover'}`}
                                                    records={billpaidrecordsData}
                                                    columns={[
                                                        { accessor: 'reference_no', title: 'Booking ID', sortable: true },
                                                        {
                                                            accessor: 'bill_reference_no | bill_date',
                                                            title: 'Bill ID | Date',
                                                            sortable: true,
                                                            render: (rowData) => `${rowData.bill_reference_no} | ${rowData.bill_date}`,
                                                        },
                                                        { accessor: 'user_name', title: 'SPOC   Name', sortable: true },
                                                        { accessor: 'from_city', title: 'Pickup location', sortable: true },
                                                        { accessor: 'to_city', title: 'Drop location', sortable: true },
                                                        { accessor: 'booking_datetime', title: 'Booking Date|Time	', sortable: true ,render: (rowData: RowData) => formatDate(rowData.booking_datetime) },
                                                        { accessor: 'departure_date', title: 'Pickup Date|Time	', sortable: true ,render: (rowData: RowData) => formatDate(rowData.departure_date)},
                                                        { accessor: 'sub_total', title: 'Invoice Amount', sortable: true },
                                                        { accessor: 'payment_date', title: 'Payment Date', sortable: true ,render: (rowData: RowData) => formatDate(rowData.payment_date)},
                                                        {
                                                            accessor: 'details',
                                                            title: 'Details',
                                                            sortable: false,
                                                            render: (rowData: RowData) => (
                                                                <button className="btn btn-primary" onClick={() => handleActionClick9(rowData)}>
                                                                    Details
                                                                </button>
                                                            ),
                                                        },
                                                    ]}
                                                    totalRecords={billpaidRecords.length}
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
                                        </Tab.Panel>
                                    </Tab.Panels>
                                </Tab.Group>
                            </Tab.Panel>
                        </Tab.Panels>
                    </Tab.Group>
                </div>
            )}
        </div>
    );
}

export default Hotel;
