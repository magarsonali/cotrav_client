import React, { Fragment, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { setPageTitle } from '../../../store/themeConfigSlice';
import { IRootState } from '../../../store';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Tab } from '@headlessui/react';
import IconLoader from '../../../components/Icon/IconLoader';
import {API_BASE_URL} from '../../API';
import useAuth from '../../UseAuth';
interface RowData {
    [key: string]: string;
    bookingId: string;
    spocName: string;
    pickupDate: string;
    pickupLocation: string;
    departureLocation: string;
    companyStatus: string;
    taxivaxiStatus: string;
    created_type:string;
}
const Train : React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle(' Train Booking'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [currentRecords, setCurrentRecords] = useState<RowData[]>([]);
    const [upcomingRecords, setUpcomingRecords] = useState<RowData[]>([]);
    const [archivedRecords, setArchivedRecords] = useState<RowData[]>([]);
    const [cancelledRecords, setCancelledRecords] = useState<RowData[]>([]);
    const location = useLocation();
    const [message, setMessage] = useState('');
   const [message2, setMessage2] = useState('');
   const [fadeOut, setFadeOut] = useState(false);
    const [currentData, setCurrentData] = useState<RowData[]>([]);
    const [upcomingData, setUpcomingData] = useState<RowData[]>([]);
    const [archivedData, setArchivedData] = useState<RowData[]>([]);
    const [cancelledData, setCancelledData] = useState<RowData[]>([]);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'bookingId', direction: 'asc' });
    const access_token = localStorage.getItem('employee_access_token');
    const employee_has_employee_booking_access = localStorage.getItem('employee_has_employee_booking_access');
    const employee_admin_id = localStorage.getItem('employee_admin_id');
    const currentRole = localStorage.getItem('currentRole');
    const is_train =localStorage.getItem(`${currentRole}_is_train`);
    const { state } = location || {};
    const selectedIndex = state?.selectedIndex ?? 0;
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
    const [loading, setloading] = useState(true);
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
            setloading(true); // Set loading state to true while fetching data

            if (access_token) {
               const type = '1';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                formData.append('type', type);
            
                const response = await fetch(`${API_BASE_URL}/employee/getAllEmployeeTrainBookings`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

            setloading(false); // Set loading state to false when data fetching is complete
        }
    } catch (error) {
            // console.error('Error fetching data:', error);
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
                //const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token

                const type = '1';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                formData.append('type', type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/employee/getAllEmployeeTrainBookings`, {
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
                    setCurrentRecords(bookings);
                    setCurrentData(bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
            setloading(false);
        } catch (error) {
            // console.error('Error fetching data');
        }
    };

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setCurrentData([...currentRecords.slice(from, to)]);
    }, [page, pageSize, currentRecords]);

    useEffect(() => {
        const filteredData = currentRecords.filter((item) => {
            return Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase()));
          });
        setCurrentData(filteredData.slice(0, pageSize));
        setPage(1);
    }, [search]);

    useEffect(() => {
        const sortedData = [...currentRecords].sort((a, b) => {
            if (a[sortStatus.columnAccessor] < b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? -1 : 1;
            }
            if (a[sortStatus.columnAccessor] > b[sortStatus.columnAccessor]) {
                return sortStatus.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });
        setCurrentData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus]);

    const handleActionClick = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/Employee/Train/view/${rowData.id}`, { state: { rowData } });
    };

    //Upcoming
    useEffect(() => {
        // Fetch data from API
        fetchData1();
    }, []);
    const fetchData1 = async () => {
        try {
            setloading(true);
            if (access_token) {
                // const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token

                const type = '2';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                formData.append('type', type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/employee/getAllEmployeeTrainBookings`, {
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
                    setUpcomingData(bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
            setloading(false);
        } catch (error) {
            // console.error('Error fetching data');
        }
    };

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setUpcomingData([...upcomingRecords.slice(from, to)]);
    }, [page, pageSize, upcomingRecords]);

    useEffect(() => {
        const filteredData = upcomingRecords.filter((item) =>{
            return Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase()));
          });
        setUpcomingData(filteredData.slice(0, pageSize));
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
        setUpcomingData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus]);

    const handleActionClick1 = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/Employee/Train/view/${rowData.id}`, { state: { rowData } });
    };

    //Archived
    useEffect(() => {
        // Fetch data from API
        fetchData2();
    }, []);
    const fetchData2 = async () => {
        try { 
          setloading(true);
          if(access_token){
           // const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token

            const type = '3';
            const formData = new URLSearchParams();
            formData.append('access_token', access_token);

            formData.append('type', type);

            //console.log(JSON.stringify({ access_token, status }));
            const response = await fetch(`${API_BASE_URL}/employee/getAllEmployeeTrainBookings`, {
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
            // console.log(bookings)
            if (Array.isArray(bookings)) {
                setArchivedRecords(bookings);
                setArchivedData(bookings.slice(0, pageSize));
                // console.log(archivedData );
            } else {
                console.error('Error: Response data is not an array');
            }
          }
          setloading(false);
        } catch (error) {
            // console.error('Error fetching data');
        }
    };

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setArchivedData([...archivedRecords.slice(from, to)]);
    }, [page, pageSize, archivedRecords]);

    useEffect(() => {
        const filteredData = archivedRecords.filter((item) => {
            return Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase()));
          });
        setArchivedData(filteredData.slice(0, pageSize));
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
        setArchivedData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus]);

    const handleActionClick2 = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/Employee/Train/view/${rowData.id}`, { state: { rowData } });
    };

    //Cancelled
    useEffect(() => {
        // Fetch data from API
        fetchData3();
    }, []);
    const fetchData3 = async () => {
        try {
          setloading(true);
          if(access_token){
            //const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token

            const type = '4';
            const formData = new URLSearchParams();
            formData.append('access_token', access_token);

            formData.append('type', type);

            //console.log(JSON.stringify({ access_token, status }));
            const response = await fetch(`${API_BASE_URL}/employee/getAllEmployeeTrainBookings`, {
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
                setCancelledRecords(bookings);
                setCancelledData(bookings.slice(0, pageSize));
            } else {
                console.error('Error: Response data is not an array');
            }
        }
        setloading(false);
        } catch (error) {
            // console.error('Error fetching data');
        }
    };

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setCancelledData([...cancelledRecords.slice(from, to)]);
    }, [page, pageSize, cancelledRecords]);

    useEffect(() => {
        const filteredData = cancelledRecords.filter((item) => {
            return Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase()));
          });
        setCancelledData(filteredData.slice(0, pageSize));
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
        setCancelledData(sortedData.slice(0, pageSize));
        setPage(1);
    }, [sortStatus]);

    const handleActionClick3 = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/Employee/Train/view/${rowData.id}`, { state: { rowData } });
    };

    const handleAdd = () => {
        // Navigate to home page with data
        navigate(`/Employee/Train/AddTrainBooking`, );
    };
    // console.log(archivedData);
    return ( 
    <div>
        {/* {loading ? ( // Display loader if loading state is true
            <div className="loader custom-loader item-center justify-center">
                <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
            </div>
        ) : ( */}
        <div className="panel" id="simple">
             <div>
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
                        {/* The rest of your component */}
                    </div>
            <div className="mb-5">
            {employee_admin_id =='76' && is_train == '1' && (
            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                 <div className="ltr:ml-auto rtl:mr-auto">
                     <button className="btn btn-success test2 mr-2 w-auto button_color" onClick={handleAdd}>
                            Add Train Booking
                      </button>
                 </div>
            </div>
            )}
                 <Tab.Group defaultIndex={selectedIndex}>
                    <Tab.List className="mt-3 font-bold justify-center flex flex-wrap border-b border-white-light dark:border-[#191e3a]">
                        <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                    className={`${selected ? '!border-white-light !border-b-white nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
                                 font-bold dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white text-xs`}
                                >
                                    Current
                                </button>
                            )}
                        </Tab>
                        <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                    className={`${selected ? '!border-white-light !border-b-white nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
                                 font-bold dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white text-xs`}
                                >
                                    Upcoming
                                </button>
                            )}
                        </Tab>
                        <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                    className={`${selected ?'!border-white-light !border-b-white nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
                                 font-bold dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white text-xs`}
                                >
                                    Archived
                             </button>
                            )}
                        </Tab>
                        <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                    className={`${selected ? '!border-white-light !border-b-white nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
                                 font-bold dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white text-xs`}
                                >
                                    Cancelled
                                </button>
                            )}
                        </Tab>
                    </Tab.List>
                    <Tab.Panels>
                        <Tab.Panel>
                            <div className="panel mt-6">
                                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                                    <div className="ltr:ml-auto rtl:mr-auto">
                                        <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                    </div>
                                </div>
                                {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (
                                <div className="datatables">
                                    <DataTable
                                        highlightOnHover
                                      className='whitespace-nowrap responsive-table table-striped table-hover table-bordered table-compact'
                                        records={currentData}
                                        columns={[
                                            { accessor: 'reference_no', title: 'Booking ID', sortable: true, render: (rowData) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">Booking ID </span>
                                                      <span className="data "> {' '}
                                  <a className=" cursor-pointer hover:underline hover:font-bold text-[#785eff]" onClick={() => handleActionClick(rowData)}>
                                    {rowData.reference_no}
                                  </a></span>
                                                    </div>
                                                  );
                                                } else {
                                                  return     <span className="data "> {' '}
                                                  <a className=" cursor-pointer hover:underline hover:font-bold text-[#785eff]" onClick={() => handleActionClick(rowData)}>
                                                    {rowData.reference_no}
                                                  </a></span>; // or return an empty string, or a different JSX element
                                                }
                                              }, },
                                              {
                                                accessor: 'created_type',
                                                title: 'Raised by	',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Rasied by</span>
                                                                <span className="data">{row.created_type|| 'NA'}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.created_type|| 'NA'; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            { accessor: 'user_name', title: 'Spoc Name', sortable: true, render: (row) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">Spoc Name </span>
                                                      <span className="data">{row.user_name}</span>
                                                    </div>
                                                  );
                                                } else {
                                                  return row.user_name; // or return an empty string, or a different JSX element
                                                }
                                              }, },
                                            { accessor: 'from_city', title: 'From City', sortable: true , render: (row) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">From City </span>
                                                      <span className="data">{row.from_city}</span>
                                                    </div>
                                                  );
                                                } else {
                                                  return row.from_city; // or return an empty string, or a different JSX element
                                                }
                                              }, },
                                            { accessor: 'to_city', title: 'To City', sortable: true , render: (row) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">To City </span>
                                                      <span className="data">{row.to_city}</span>
                                                    </div>
                                                  );
                                                } else {
                                                  return row.to_city; // or return an empty string, or a different JSX element
                                                }
                                              }, },
                                            { accessor: 'booking_datetime', title: 'Booking Date|Time', sortable: true , render: (row) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">Booking Date|Time </span>
                                                      <span className="data">{row.booking_datetime}</span>
                                                    </div>
                                                  );
                                                } else {
                                                  return row.booking_datetime; // or return an empty string, or a different JSX element
                                                }
                                              }, },
                                              { accessor: 'date_of_journey', title: 'Journey Date|Time', sortable: true , render: (row) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">Journey Date|Time </span>
                                                      <span className="data">{row.date_of_journey}</span>
                                                    </div>
                                                  );
                                                } else {
                                                  return row.date_of_journey; // or return an empty string, or a different JSX element
                                                }
                                              }, },
                                            { accessor: 'status_company', title: 'Client Approval Status', sortable: true,
                                                render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const companystatus=() => {
                                                        if (rowData.status_company === 'Approved') {
                                                            return <span style={{ color: 'green' }}>Approved</span>;
                                                        
                                                        } else if (rowData.status_company === 'Cancelled | Approver') {
                                                            return <span style={{ color: 'red' }}>Cancelled|Approver</span>;
                                                        } else if (rowData.status_company === 'Cancelled | SPOC') {
                                                            return <span style={{ color: 'red' }}>Cancelled | SPOC</span>;
                                                        } else if (rowData.status_company === 'NA') {
                                                            return <span style={{ color: 'Black' }}>NA</span>;
                                                        }
                                                    }
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Client Approval Status </span>
                                                          <span className="data">{companystatus()}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return companystatus(); // or return an empty string, or a different JSX element
                                                    }
                                                  }, 
                                                
                                             },
                                            { accessor: 'status_tv', title: 'Cotrav Status', sortable: true,
                                                render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const cotravstatus=() => {
                                                        if (rowData.status_tv === 'Assigned') {
                                                            return <span style={{ color: 'green' }}>Assigned</span>;
                                                        
                                                        } else if (rowData.status_tv === 'NA') {
                                                            return <span style={{ color: 'orange' }}>Pending</span>;
                                                        }
                                                    }
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Client Approval Status </span>
                                                          <span className="data">{cotravstatus()}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return cotravstatus(); // or return an empty string, or a different JSX element
                                                    }
                                                  },
                                             },
                                            {
                                                accessor: 'details',
                                                title: 'Details',
                                                sortable: false,
                                                render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Detail </span>
                                                          <span className="data"><button className="btn btn-primary datatable-icon" style={{backgroundColor:'#785eff'}} onClick={() => handleActionClick(rowData)}>
                                                        Details
                                                    </button></span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return<button className="btn btn-primary" style={{backgroundColor:'#785eff'}} onClick={() => handleActionClick(rowData)}>
                                                      Details
                                                  </button>; // or return an empty string, or a different JSX element
                                                    }
                                                  },
                                               
                                            },
                                        ]}
                                        totalRecords={currentRecords.length}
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
                                </div>  )}
                            </div>
                        </Tab.Panel>
                        <Tab.Panel>
                            <div className="panel mt-6">
                                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                                    <div className="ltr:ml-auto rtl:mr-auto">
                                        <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                    </div>
                                </div>
                                {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (
                                <div className="datatables">
                                    <DataTable
                                        highlightOnHover
                                      className='whitespace-nowrap responsive-table table-striped table-hover table-bordered table-compact'
                                        records={upcomingData}
                                        columns={[
                                            { accessor: 'reference_no', title: 'Booking ID', sortable: true, render: (rowData) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">Booking ID </span>
                                                      <span className="data "> {' '}
                                  <a className=" cursor-pointer hover:underline hover:font-bold text-[#785eff]" onClick={() => handleActionClick(rowData)}>
                                    {rowData.reference_no}
                                  </a></span>
                                                    </div>
                                                  );
                                                } else {
                                                  return     <span className="data "> {' '}
                                                  <a className=" cursor-pointer hover:underline hover:font-bold text-[#785eff]" onClick={() => handleActionClick(rowData)}>
                                                    {rowData.reference_no}
                                                  </a></span>; // or return an empty string, or a different JSX element
                                                }
                                              }, },
                                              {
                                                accessor: 'created_type',
                                                title: 'Raised by	',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Rasied by</span>
                                                                <span className="data">{row.created_type|| 'NA'}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.created_type|| 'NA'; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            { accessor: 'user_name', title: 'Spoc Name', sortable: true , render: (row) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">Spoc Name </span>
                                                      <span className="data">{row.user_name}</span>
                                                    </div>
                                                  );
                                                } else {
                                                  return row.user_name; // or return an empty string, or a different JSX element
                                                }
                                              }, },
                                            { accessor: 'from_city', title: 'From City', sortable: true , render: (row) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">From City </span>
                                                      <span className="data">{row.from_city}</span>
                                                    </div>
                                                  );
                                                } else {
                                                  return row.from_city; // or return an empty string, or a different JSX element
                                                }
                                              }, },
                                            { accessor: 'to_city', title: 'To City', sortable: true, render: (row) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">To City </span>
                                                      <span className="data">{row.to_city}</span>
                                                    </div>
                                                  );
                                                } else {
                                                  return row.to_city; // or return an empty string, or a different JSX element
                                                }
                                              }, },
                                            { accessor: 'booking_datetime', title: 'Booking Date|Time', sortable: true, render: (row) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">Booking Date|Time </span>
                                                      <span className="data">{row.booking_datetime}</span>
                                                    </div>
                                                  );
                                                } else {
                                                  return row.booking_datetime; // or return an empty string, or a different JSX element
                                                }
                                              },  },
                                              { accessor: 'date_of_journey', title: 'Journey Date|Time', sortable: true , render: (row) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">Journey Date|Time </span>
                                                      <span className="data">{row.date_of_journey}</span>
                                                    </div>
                                                  );
                                                } else {
                                                  return row.date_of_journey; // or return an empty string, or a different JSX element
                                                }
                                              }, },
                                            { accessor: 'status_company', title: 'Client Approval Status', sortable: true,
                                                render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const companystatus=() => {
                                                        if (rowData.status_company === 'Approved') {
                                                            return <span style={{ color: 'green' }}>Approved</span>;
                                                        
                                                        } else if (rowData.status_company === 'Pending for Approval') {
                                                            return <span style={{ color: 'orange' }}>Approval | Pending</span>;
                                                        } else if (rowData.status_company === 'NA') {
                                                            return <span style={{ color: 'Black' }}>NA</span>;
                                                        }
                                                    }
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Client Approval Status </span>
                                                          <span className="data">{companystatus()}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return companystatus(); // or return an empty string, or a different JSX element
                                                    }
                                                  }, 
                                             },
                                            { accessor: 'status_tv', title: 'Cotrav Status', sortable: true,
                                                render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const cotravstatus=() => {
                                                        if (rowData.status_tv === 'Assigned') {
                                                            return <span style={{ color: 'green' }}>Assigned</span>;
                                                        
                                                        } else if (rowData.status_tv === 'Pending') {
                                                            return <span style={{ color: 'Orange' }}>Pending</span>;
                                                        } 
                                                        else if (rowData.status_tv === 'Accepted') {
                                                            return <span style={{ color: 'Blue' }}>Accepted</span>;
                                                        } else if (rowData.status_tv === 'NA') {
                                                            return <span style={{ color: 'orange' }}>Pending</span>;
                                                        } 
                                                        
                                                    }
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Client Approval Status </span>
                                                          <span className="data">{cotravstatus()}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return cotravstatus(); // or return an empty string, or a different JSX element
                                                    }
                                                  },
                                             },
                                            {
                                                accessor: 'details',
                                                title: 'Details',
                                                sortable: false,
                                                render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Detail </span>
                                                          <span className="data">   <button className="btn btn-primary datatable-icon" style={{backgroundColor:'#785eff'}} onClick={() => handleActionClick1(rowData)}>
                                                        Details
                                                    </button></span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return   <button className="btn btn-primary" style={{backgroundColor:'#785eff'}} onClick={() => handleActionClick1(rowData)}>
                                                      Details
                                                  </button>; // or return an empty string, or a different JSX element
                                                    }
                                                  },
                                               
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
                                </div>  )}
                            </div>
                        </Tab.Panel>
                        <Tab.Panel>
                            <div className="panel mt-6">
                                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                                    <div className="ltr:ml-auto rtl:mr-auto">
                                        <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                    </div>
                                </div>
                                {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (
                                <div className="datatables">
                                    <DataTable
                                        highlightOnHover
                                      className='whitespace-nowrap responsive-table table-striped table-hover table-bordered table-compact'
                                        
                                      records={archivedData} 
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
                                                          <span className="data "> {' '}
                                  <a className=" cursor-pointer hover:underline hover:font-bold text-[#785eff]" onClick={() => handleActionClick(rowData)}>
                                    {rowData.reference_no}
                                  </a></span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return     <span className="data "> {' '}
                                                      <a className=" cursor-pointer hover:underline hover:font-bold text-[#785eff]" onClick={() => handleActionClick(rowData)}>
                                                        {rowData.reference_no}
                                                      </a></span>; // or return an empty string, or a different JSX element
                                                    }
                                                  },
                                               
                                            },
                                            {
                                              accessor: 'created_type',
                                              title: 'Raised by	',
                                              sortable: true,
                                              render: (row) => {
                                                  const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                  if (isMobileView) {
                                                      return (
                                                          <div className="table-row">
                                                              <span className="label">Rasied by</span>
                                                              <span className="data">{row.created_type|| 'NA'}</span>
                                                          </div>
                                                      );
                                                  } else {
                                                      return row.created_type|| 'NA'; // or return an empty string, or a different JSX element
                                                  }
                                              },
                                          },
                                            { accessor: 'user_name', title: 'Spoc Name', sortable: true, render: (row) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">Spoc Name </span>
                                                      <span className="data">{row.user_name}</span>
                                                    </div>
                                                  );
                                                } else {
                                                  return row.user_name; // or return an empty string, or a different JSX element
                                                }
                                              },  },
                                            { accessor: 'from_city', title: 'From City', sortable: true , render: (row) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">From City </span>
                                                      <span className="data">{row.from_city}</span>
                                                    </div>
                                                  );
                                                } else {
                                                  return row.from_city; // or return an empty string, or a different JSX element
                                                }
                                              }, },
                                            { accessor: 'to_city', title: 'To City', sortable: true, render: (row) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">To City </span>
                                                      <span className="data">{row.to_city}</span>
                                                    </div>
                                                  );
                                                } else {
                                                  return row.to_city; // or return an empty string, or a different JSX element
                                                }
                                              }, },
                                            { accessor: 'booking_datetime', title: 'Booking Date|Time', sortable: true , render: (row) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">Booking Date|Time </span>
                                                      <span className="data">{row.booking_datetime}</span>
                                                    </div>
                                                  );
                                                } else {
                                                  return row.booking_datetime; // or return an empty string, or a different JSX element
                                                }
                                              }, },
                                              { accessor: 'date_of_journey', title: 'Journey Date|Time', sortable: true , render: (row) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">Journey Date|Time </span>
                                                      <span className="data">{row.date_of_journey}</span>
                                                    </div>
                                                  );
                                                } else {
                                                  return row.date_of_journey; // or return an empty string, or a different JSX element
                                                }
                                              }, },
                                            { accessor: 'status_company', title: 'Client Approval Status', sortable: true,
                                                render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const companystatus=() => {
                                                        if (rowData.status_company === 'Approved') {
                                                            return <span style={{ color: 'green' }}>Approved</span>;
                                                        
                                                        }else if (rowData.status_company === 'Pending for Approval') {
                                                            return <span style={{ color: 'orange' }}>Approval Pending</span>;
                                                        } else if (rowData.status_company === 'Cancelled | Approver') {
                                                            return <span style={{ color: 'red' }}>Cancelled|Approver</span>;
                                                        } else if (rowData.status_company === 'Cancelled | SPOC') {
                                                            return <span style={{ color: 'red' }}>Cancelled | SPOC</span>;
                                                        }else if (rowData.status_company === 'NA') {
                                                            return <span style={{ color: 'Black' }}>NA</span>;
                                                        }
                                                    }
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Client Approval Status </span>
                                                          <span className="data">{companystatus()}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return companystatus(); // or return an empty string, or a different JSX element
                                                    }
                                                  }, 
                                                
                                               
                                             },
                                            { accessor: 'status_tv', title: 'Cotrav Status', sortable: true,
                                                render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const cotravstatus=() => {
                                                        if (rowData.status_tv === 'Assigned') {
                                                            return <span style={{ color: 'green' }}>Assigned</span>;
                                                        
                                                        }
                                                        else if (rowData.status_tv === 'Accepted') {
                                                          return <span style={{ color: 'Blue' }}>Accepted</span>;
                                                      } else if (rowData.status_tv === 'Pending') {
                                                            return <span style={{ color: 'orange' }}>Pending</span>;
                                                        } else if (rowData.status_tv === 'NA') {
                                                            return <span style={{ color: 'orange' }}>pending</span>;
                                                        } 
                                                        return null;
                                                       
                                                        
                                                    }
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Client Approval Status </span>
                                                          <span className="data">{cotravstatus()}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return cotravstatus(); // or return an empty string, or a different JSX element
                                                    }
                                                  }, 
                                                
                                             },
                                            {
                                                accessor: 'details',
                                                title: 'Details',
                                                sortable: false,
                                                render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Detail </span>
                                                          <span className="data"><button className="btn btn-primary datatable-icon" style={{backgroundColor:'#785eff'}} onClick={() => handleActionClick2(rowData)} key={`${rowData.reference_no}-details`}>
                                                        Details
                                                    </button></span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return<button className="btn btn-primary" style={{backgroundColor:'#785eff'}} onClick={() => handleActionClick2(rowData)} key={`${rowData.reference_no}-details`}>
                                                      Details
                                                  </button>; // or return an empty string, or a different JSX element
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
                                </div>  )}
                            </div>
                        </Tab.Panel>
                        <Tab.Panel>
                            <div className="panel mt-6">
                                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                                    <div className="ltr:ml-auto rtl:mr-auto">
                                        <input type="text" className="form-input w-auto" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                                    </div>
                                </div>
                                {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (
                                <div className="datatables">
                                    <DataTable
                                        highlightOnHover
                                      className='whitespace-nowrap responsive-table table-striped table-hover table-bordered table-compact'
                                        records={cancelledData}
                                        columns={[
                                            { accessor: 'reference_no', title: 'Booking ID', sortable: true , render: (rowData) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">Booking ID </span>
                                                      <span className="data "> {' '}
                                  <a className=" cursor-pointer hover:underline hover:font-bold text-[#785eff]" onClick={() => handleActionClick(rowData)}>
                                    {rowData.reference_no}
                                  </a></span>
                                                    </div>
                                                  );
                                                } else {
                                                  return     <span className="data "> {' '}
                                                  <a className=" cursor-pointer hover:underline hover:font-bold text-[#785eff]" onClick={() => handleActionClick(rowData)}>
                                                    {rowData.reference_no}
                                                  </a></span>; // or return an empty string, or a different JSX element
                                                }
                                              },},
                                              {
                                                accessor: 'created_type',
                                                title: 'Raised by	',
                                                sortable: true,
                                                render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                    if (isMobileView) {
                                                        return (
                                                            <div className="table-row">
                                                                <span className="label">Rasied by</span>
                                                                <span className="data">{row.created_type|| 'NA'}</span>
                                                            </div>
                                                        );
                                                    } else {
                                                        return row.created_type|| 'NA'; // or return an empty string, or a different JSX element
                                                    }
                                                },
                                            },
                                            { accessor: 'user_name', title: 'Spoc Name', sortable: true, render: (row) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">Spoc Name </span>
                                                      <span className="data">{row.user_name}</span>
                                                    </div>
                                                  );
                                                } else {
                                                  return row.user_name; // or return an empty string, or a different JSX element
                                                }
                                              },  },
                                            { accessor: 'from_city', title: 'From City', sortable: true , render: (row) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">From City </span>
                                                      <span className="data">{row.from_city}</span>
                                                    </div>
                                                  );
                                                } else {
                                                  return row.from_city; // or return an empty string, or a different JSX element
                                                }
                                              }, },
                                            { accessor: 'to_city', title: 'To City', sortable: true, render: (row) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">To City </span>
                                                      <span className="data">{row.to_city}</span>
                                                    </div>
                                                  );
                                                } else {
                                                  return row.to_city; // or return an empty string, or a different JSX element
                                                }
                                              }, },
                                            { accessor: 'booking_datetime', title: 'Booking Date|Time', sortable: true, render: (row) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">Booking Date|Time </span>
                                                      <span className="data">{row.booking_datetime}</span>
                                                    </div>
                                                  );
                                                } else {
                                                  return row.booking_datetime; // or return an empty string, or a different JSX element
                                                }
                                              }, },
                                              { accessor: 'date_of_journey', title: 'Journey Date|Time', sortable: true , render: (row) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                  return (
                                                    <div className="table-row">
                                                      <span className="label">Journey Date|Time </span>
                                                      <span className="data">{row.date_of_journey}</span>
                                                    </div>
                                                  );
                                                } else {
                                                  return row.date_of_journey; // or return an empty string, or a different JSX element
                                                }
                                              }, },
                                            { accessor: 'status_company', title: 'Client Approval Status', sortable: true,
                                                render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const companystatus=() => {
                                                        if (rowData.status_company === 'Approved') {
                                                            return <span style={{ color: 'green' }}>Approved</span>;
                                                        
                                                        }  else if (rowData.status_company === 'Rejected | Approver') {
                                                            return <span style={{ color: 'red' }}>Rejected | Approver</span>;
                                                        }else if (rowData.status_company === 'Cancelled | Approver') {
                                                            return <span style={{ color: 'red' }}>Cancelled|Approver</span>;
                                                        } else if (rowData.status_company === 'Cancelled | SPOC') {
                                                            return <span style={{ color: 'red' }}>Cancelled | SPOC</span>;
                                                        } else if (rowData.status_company === 'NA') {
                                                            return <span style={{ color: 'Black' }}>NA</span>;
                                                        }
                                                    }
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Client Approval Status </span>
                                                          <span className="data">{companystatus()}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return companystatus(); // or return an empty string, or a different JSX element
                                                    }
                                                  }, 
                                                
                                             },
                                            { accessor: 'status_tv', title: 'Cotrav Status', sortable: true,
                                                render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const cotravstatus=() => {
                                                        if (rowData.status_tv === 'Assigned') {
                                                            return <span style={{ color: 'green' }}>Assigned</span>;
                                                        
                                                        } else if (rowData.status_tv === "Cancelled | TaxiVaxi") {
                                                            return <span style={{ color: 'Red' }}>Cancelled | TaxiVaxi</span>;
                                                        } else if (rowData.status_tv === 'NA') {
                                                            return <span style={{ color: 'Black' }}>Pending</span>;
                                                        }else if (rowData.status_tv === 'Pending') {
                                                            return <span style={{ color: 'orange' }}>Pending</span>;
                                                        }
                                                        else if (rowData.status_tv === 'Rejected') {
                                                          return <span style={{ color: 'Red' }}>Rejected</span>;
                                                      }
                                                       
                                                        
                                                    }
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Client Approval Status </span>
                                                          <span className="data">{cotravstatus()}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return cotravstatus(); // or return an empty string, or a different JSX element
                                                    }
                                                  }, 
                                                
                                               
                                             },
                                            {
                                                accessor: 'details',
                                                title: 'Details',
                                                sortable: false,
                                                render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Detail </span>
                                                          <span className="data"> <button className="btn btn-primary datatable-icon" style={{backgroundColor:'#785eff'}} onClick={() => handleActionClick3(rowData)}>
                                                        Details
                                                    </button></span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return <button className="btn btn-primary" style={{backgroundColor:'#785eff'}} onClick={() => handleActionClick3(rowData)}>
                                                      Details
                                                  </button>; // or return an empty string, or a different JSX element
                                                    }
                                                  },
                                                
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
                                </div>  )}
                            </div>
                        </Tab.Panel>
                    </Tab.Panels>
                </Tab.Group>
            </div>
    
        </div>
        {/* )} */}
        </div>
    );
};

export default Train;
