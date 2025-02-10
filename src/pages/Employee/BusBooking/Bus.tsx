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
interface SpocDetails {
    spoc_name: string;
  }
  
  interface RowData {
    [key: string]: any;
    spoc_details: SpocDetails;
  }
interface RowData {
    // [key: string]: string;
    bookingId: string;
    id:string;
    spocName: string;
    pickupDate: string;
    pickupLocation: string;
    departureLocation: string;
    companyStatus: string;
    created_type:string;
    taxivaxiStatus: string;
    spoc_cancel_time:string;
    taxivaxi_accept_time:string;
    taxivaxi_reject_time:string;
    taxivaxi_assign_time:string;
    auth_reject_time:string;
    auth_accept_time:string;
   
}


const Bus : React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Bus Booking'));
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
    const [currentData, setCurrentRecordsData] = useState<RowData[]>([]);
    const [upcomingData, setUpcomingRecordsData] = useState<RowData[]>([]);
    const [archivedData, setArchivedRecordsData] = useState<RowData[]>([]);
    const [cancelledData, setCancelledRecordsData] = useState<RowData[]>([]);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'booking_date', direction: 'desc' });
    const [JourneysortStatus, setJourneySortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'pickup_datetime', direction: 'asc' });
    const access_token = localStorage.getItem('employee_access_token');
    const employee_has_employee_booking_access = localStorage.getItem('employee_has_employee_booking_access');
    const employee_admin_id = localStorage.getItem('employee_admin_id');
    const currentRole = localStorage.getItem('currentRole');
    const is_bus = localStorage.getItem(`${currentRole}_is_bus`) ;
    const { state } = location || {};
    const selectedIndex = state?.selectedIndex ?? 0;
    // console.log(is_bus)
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
        loderData();
    }, []);
    const loderData = async () => {
        try {
            setloading(true); // Set loading state to true while fetching data

            if (access_token) {
               const type = 'bus';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                formData.append('type', type);
            
                const response = await fetch(`${API_BASE_URL}/employee/getAllEmployeeBookings`, {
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
   
    //current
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
                const type = 'bus';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('status', status);
                formData.append('type', type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/employee/getAllEmployeeBookings`, {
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
                    setCurrentRecordsData(bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
            setloading(false);
        } catch (error) {
            // console.error('Error fetching data');
        }
    };

    const parseDate = (dateStr: string | undefined | null): number => {
      if (!dateStr || typeof dateStr !== 'string') return 0; // Ensure the input is a valid string
  
      const parts = dateStr.split(' - '); // Ensure proper splitting
      if (parts.length !== 2) return 0; // Validate if both date and time parts exist
  
      const [datePart, timePart] = parts;
  
      return new Date(`${datePart} ${timePart}`).getTime() || 0; // Ensure valid date conversion
  };
  useEffect(() => {
    // Ensure the data is sorted initially and when data updates
    const sortedData = [...currentRecords].sort((a, b) =>
      parseDate(b.pickup_datetime) - parseDate(a.pickup_datetime)
    );
    setCurrentRecordsData(sortedData.slice(0, pageSize));
  }, [currentRecords]);
  
  useEffect(() => {
    const from = (page - 1) * pageSize;
    const to = from + pageSize;
  
    const sortedData = [...currentRecords].sort((a, b) =>
      JourneysortStatus.direction === 'asc'
        ? parseDate(a[JourneysortStatus.columnAccessor])- parseDate(b[JourneysortStatus.columnAccessor])
        : parseDate(b[JourneysortStatus.columnAccessor]) - parseDate(a[JourneysortStatus.columnAccessor])
    );
  
    setCurrentRecordsData(sortedData.slice(from, to));
  }, [page, pageSize, currentRecords, JourneysortStatus]);
  
  useEffect(() => {
    const filteredData = currentRecords.filter((item) =>
      Object.values(item).some((value) =>
        value?.toString().toLowerCase().includes(search.toLowerCase())
      )
    );
  
    const sortedData = [...filteredData].sort((a, b) =>
      JourneysortStatus.direction === 'asc'
        ? parseDate(a[JourneysortStatus.columnAccessor]) - parseDate(b[JourneysortStatus.columnAccessor])
        : parseDate(b[JourneysortStatus.columnAccessor]) - parseDate(a[JourneysortStatus.columnAccessor])
    );
  
    setCurrentRecordsData(sortedData.slice(0, pageSize));
    setPage(1);
  }, [search, currentRecords, JourneysortStatus]);


    const handleActionClick = (rowData: RowData) => {
      // Navigate to home page with data
      // console.log(rowData.booking_id);
      navigate(`/Employee/Bus/view/${rowData.booking_id}`, { state: { rowData } });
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
                const status = 'upcoming'; // Replace this with your actual status
                const type = 'bus';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('status', status);
                formData.append('type', type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/employee/getAllEmployeeBookings`, {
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
                const bookings = responseData.response.Bookings;
                // console.log(bookings);
               

                if (Array.isArray(bookings)) {
                    setUpcomingRecords(bookings);
                    setUpcomingRecordsData(bookings.slice(0, pageSize));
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
      // Ensure the data is sorted initially and when data updates
      const sortedData = [...upcomingRecords].sort((a, b) =>
        parseDate(b.pickup_datetime) - parseDate(a.pickup_datettime)
      );
      setUpcomingRecordsData(sortedData.slice(0, pageSize));
    }, [upcomingRecords]);
    
    useEffect(() => {
      const from = (page - 1) * pageSize;
      const to = from + pageSize;
    
      const sortedData = [...upcomingRecords].sort((a, b) =>
        JourneysortStatus.direction === 'asc'
          ? parseDate(a[JourneysortStatus.columnAccessor])- parseDate(b[JourneysortStatus.columnAccessor])
          : parseDate(b[JourneysortStatus.columnAccessor]) - parseDate(a[JourneysortStatus.columnAccessor])
      );
    
      setUpcomingRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, upcomingRecords, JourneysortStatus]);
    
    useEffect(() => {
      const filteredData = upcomingRecords.filter((item) =>
        Object.values(item).some((value) =>
          value?.toString().toLowerCase().includes(search.toLowerCase())
        )
      );
    
      const sortedData = [...filteredData].sort((a, b) =>
        JourneysortStatus.direction === 'asc'
          ? parseDate(a[JourneysortStatus.columnAccessor]) - parseDate(b[JourneysortStatus.columnAccessor])
          : parseDate(b[JourneysortStatus.columnAccessor]) - parseDate(a[JourneysortStatus.columnAccessor])
      );
    
      setUpcomingRecordsData(sortedData.slice(0, pageSize));
      setPage(1);
    }, [search, upcomingRecords, JourneysortStatus]);

    const handleActionClick1= (rowData: RowData) => {
        // Navigate to home page with data
        // console.log(rowData.booking_id);
        navigate(`/Employee/Bus/view/${rowData.booking_id}`, { state: { rowData } });
    };

    // Archived
    useEffect(() => {
        // Fetch data from API
        fetchData2();
    }, []);
    const fetchData2 = async () => {
        try {

            if (access_token) {
                //const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token
                const status = 'completed'; // Replace this with your actual status
                const type = 'bus';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('status', status);
                formData.append('type', type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/employee/getAllEmployeeBookings`, {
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
                //console.log(responseData);

                if (Array.isArray(bookings)) {
                    setArchivedRecords(bookings);
                    setArchivedRecordsData(bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
            setloading(false);
        } catch (error) {
            // console.error('Error fetching data');
        }
    };

    
      //Archived
      useEffect(() => {
        // Ensure the data is sorted initially and when data updates
        const sortedData = [...archivedRecords].sort((a, b) =>
          parseDate(b.booking_date) - parseDate(a.booking_date)
        );
        setArchivedRecordsData(sortedData.slice(0, pageSize));
      }, [archivedRecords]);
      
      useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
      
        const sortedData = [...archivedRecords].sort((a, b) =>
          sortStatus.direction === 'asc'
            ? parseDate(a[sortStatus.columnAccessor]) - parseDate(b[sortStatus.columnAccessor])
            : parseDate(b[sortStatus.columnAccessor]) - parseDate(a[sortStatus.columnAccessor])
        );
      
        setArchivedRecordsData(sortedData.slice(from, to));
      }, [page, pageSize, archivedRecords, sortStatus]);
      
      useEffect(() => {
        const filteredData = archivedRecords.filter((item) =>
          Object.values(item).some((value) =>
            value?.toString().toLowerCase().includes(search.toLowerCase())
          )
        );
      
        const sortedData = [...filteredData].sort((a, b) =>
          sortStatus.direction === 'asc'
            ? parseDate(a[sortStatus.columnAccessor])- parseDate(b[sortStatus.columnAccessor])
            : parseDate(b[sortStatus.columnAccessor]) - parseDate(a[sortStatus.columnAccessor])
        );
      
        setArchivedRecordsData(sortedData.slice(0, pageSize));
        setPage(1);
      }, [search, archivedRecords, sortStatus]);

    const handleActionClick2 = (rowData: RowData) => {
      // Navigate to home page with data
      // console.log(rowData.booking_id);
      navigate(`/Employee/Bus/view/${rowData.booking_id}`, { state: { rowData } });
  };

    //Cancelled

    useEffect(() => {
        // Fetch data from API
        fetchData3();
    }, []);
    const fetchData3 = async () => {
        try {
            setloading(true);
            if (access_token) {
                //const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token
                const status = 'cancelled'; // Replace this with your actual status
                const type = 'bus';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('status', status);
                formData.append('type', type);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/employee/getAllEmployeeBookings`, {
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
                    // console.error('Error: Response data is not an array');
                }
            }
        } catch (error) {
            // console.error('Error fetching data');
        }
    };

    useEffect(() => {
      // Ensure the data is sorted initially and when data updates
      const sortedData = [...cancelledRecords].sort((a, b) =>
        parseDate(b.booking_date) - parseDate(a.booking_date)
      );
      setCancelledRecordsData(sortedData.slice(0, pageSize));
    }, [cancelledRecords]);
    
    useEffect(() => {
      const from = (page - 1) * pageSize;
      const to = from + pageSize;
    
      const sortedData = [...cancelledRecords].sort((a, b) =>
        sortStatus.direction === 'asc'
          ? parseDate(a[sortStatus.columnAccessor]) - parseDate(b[sortStatus.columnAccessor])
          : parseDate(b[sortStatus.columnAccessor]) - parseDate(a[sortStatus.columnAccessor])
      );
    
      setCancelledRecordsData(sortedData.slice(from, to));
    }, [page, pageSize, cancelledRecords, sortStatus]);
    
    useEffect(() => {
      const filteredData = cancelledRecords.filter((item) =>
        Object.values(item).some((value) =>
          value?.toString().toLowerCase().includes(search.toLowerCase())
        )
      );
    
      const sortedData = [...filteredData].sort((a, b) =>
        sortStatus.direction === 'asc'
          ? parseDate(a[sortStatus.columnAccessor]) - parseDate(b[sortStatus.columnAccessor])
          : parseDate(b[sortStatus.columnAccessor]) - parseDate(a[sortStatus.columnAccessor])
      );
    
      setCancelledRecordsData(sortedData.slice(0, pageSize));
      setPage(1);
    }, [search, cancelledRecords, sortStatus]);

    const handleActionClick3 = (rowData: RowData) => {
      // Navigate to home page with data
      // console.log(rowData.booking_id);
      navigate(`/Employee/Bus/view/${rowData.booking_id}`, { state: { rowData } });
  };

   
    const handleAdd =()=>{
        navigate(`/Employee/Bus/AddBusBooking`);
    }
    const formatDate = (dateString: string) => {
      const date = new Date(dateString);

      if (isNaN(date.getTime())) {
          return 'Invalid date'; // Handle invalid date strings
      }

      const dateOptions: Intl.DateTimeFormatOptions = {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
      };

      const timeOptions: Intl.DateTimeFormatOptions = {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true, // 12-hour format with AM/PM
      };

      // Format the date and time
      const formattedDate = date.toLocaleDateString('en-GB', dateOptions).replace(',', '');
      const formattedTime = date.toLocaleTimeString('en-GB', timeOptions);

      // Regex to check if the input string has the correct date and time format
      const dateRegex = /^\d{2}\s\w{3}\s\d{4}$/; // e.g., 09 Aug 2024
      const timeRegex = /^\d{2}:\d{2}\s(?:AM|PM)$/i; // e.g., 12:36 PM
      const dateTimeRegex = /^\d{2}\s\w{3}\s\d{4}\s-\s\d{2}:\d{2}\s(?:AM|PM)$/i; // e.g., 09 Aug 2024 - 12:36 PM

      // Convert the input date string to the expected format
      const inputDate = new Date(dateString);
      const inputFormattedDate = inputDate.toLocaleDateString('en-GB', dateOptions).replace(',', '');
      const inputFormattedTime = inputDate.toLocaleTimeString('en-GB', timeOptions);

      // If the entire string is properly formatted, return it
      if (dateTimeRegex.test(`${inputFormattedDate} - ${inputFormattedTime}`)) {
          return `${inputFormattedDate} | ${inputFormattedTime}`;
      }

      // If only the date part is formatted correctly
      const [datePart, timePart] = dateString.split(' ');

      if (dateRegex.test(formattedDate)) {
          // If time is properly formatted, return the date with the given time
          if (timePart && timeRegex.test(formattedTime)) {
              return `${formattedDate} | ${formattedTime}`;
          } else {
              // Otherwise, return the date with the corrected time
              return `${formattedDate}| ${formattedTime}`;
          }
      }

      // If neither date nor time are in the correct format, return the fully formatted date and time
      return `${formattedDate} | ${formattedTime}`;
  };
  const capitalizeFirstLetter = (text: string | null | undefined) => {
    if (!text) return 'NA'; // Handle null/undefined cases
    return text.charAt(0).toUpperCase() + text.slice(1);
}
const formatDateTime=(str:any) =>{
  return str.replace(/-/g, '|');
}
 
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
                       
                    </div>
            <div className="mb-5"> 
              {employee_admin_id =='76' && is_bus &&(
            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                 <div className="ltr:ml-auto rtl:mr-auto">
                        <button className="btn btn-success button_color test2 mr-2 w-auto" onClick={handleAdd}>
                                                        Add Bus Booking
                        </button>
                 </div>
            </div>
              )}
              <Tab.Group defaultIndex={selectedIndex}>
                    <Tab.List className="mt-3 font-bold flex flex-wrap border-b border-white-light dark:border-[#191e3a] justify-center">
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
                                    className={`${selected ? '!border-white-light !border-b-white nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black ' : ''}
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
                            <div>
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
                                            className='responsive-table whitespace-nowrap table-striped table-hover table-bordered table-compact'
                                            records={currentData}
                                            columns={[
                                                { accessor: 'reference_no', title: 'Booking ID', sortable: true , render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Booking ID</span>
                                                          <span className="data "> {' '}
                                  <a className=" cursor-pointer hover:underline text-[#785eff]" onClick={() => handleActionClick(rowData)}>
                                    {rowData.reference_no}
                                  </a></span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return     <span className="data "> {' '}
                                                      <a className=" cursor-pointer hover:underline text-[#785eff]" onClick={() => handleActionClick(rowData)}>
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
                                                                    <span className="data">{capitalizeFirstLetter(capitalizeFirstLetter(row.created_type|| 'NA'))}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return capitalizeFirstLetter(row.created_type|| 'NA'); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                { accessor: 'spoc_details.spoc_name', title: 'Spoc Name', sortable: true  , render: (row:RowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const spocName = row.spoc_details?.spoc_name || 'Unknown';
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Spoc Name</span>
                                                          <span className="data">{spocName}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return spocName; // or return an empty string, or a different JSX element
                                                    }
                                                  }, },
                                                  { accessor: 'booking_date', title: 'Booking Date|Time', sortable: true , render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Booking Date|Time</span>
                                                          <span className="data">{formatDateTime(row.booking_date)}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return formatDateTime(row.booking_date); // or return an empty string, or a different JSX element
                                                    }
                                                  }, },
                                                { accessor: 'pickup_datetime', title: 'Journey Date|Time', sortable: true , render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Journey Date|Time </span>
                                                          <span className="data">{row.pickup_datetime}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return row.pickup_datetime; // or return an empty string, or a different JSX element
                                                    }
                                                  },},
                                                { accessor: 'pickup_location', title: 'From City', sortable: true , render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">From City</span>
                                                          <span className="data">{formatDateTime(row.pickup_location)}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return formatDateTime(row.pickup_location); // or return an empty string, or a different JSX element
                                                    }
                                                  }, },
                                                  { accessor: 'drop_location', title: 'To City', sortable: true , render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">To City</span>
                                                          <span className="data">{row.drop_location}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return row.drop_location; // or return an empty string, or a different JSX element
                                                    }
                                                  }, },
                                                { accessor: 'status_company', title: 'Client Approval Status ', sortable: true,render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const companystatus=()=> {
                                                        if (rowData.status_company === 'Approved') {
                                                          return <><span style={{ color: 'green' }}>Approved</span><p>({rowData.auth_accept_time === '0000-00-00 00:00:00' || rowData.auth_accept_time === 'NA' || rowData.auth_accept_time === null ? 'NA' : formatDate(rowData.auth_accept_time)})</p></>;
                                                        
                                                        } else if (rowData.status_company === 'Approval Pending') {
                                                            return <span style={{ color: 'orange' }}>Approval | Pending</span>;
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
                                                  },  },
                                                { accessor: 'status_tv', title: 'Cotrav Status', sortable: true ,render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const cotravstatus=()=> {
                                                        if (rowData.status_tv === 'Assigned') {
                                                          return <><span style={{ color: 'green' }}>Assigned</span><p>({rowData.taxivaxi_assign_time === '0000-00-00 00:00:00' || rowData.taxivaxi_assign_time === 'NA' || rowData.taxivaxi_assign_time === null ? 'NA' : formatDate(rowData.taxivaxi_assign_time)})</p></>;
                                                        
                                                        } else if (rowData.status_tv === 'Pending') {
                                                            return <span style={{ color: 'Orange' }}>Pending</span>;
                                                        } 
                                                        else if (rowData.status_tv === 'Accepted') {
                                                          return <><span style={{ color: 'blue' }}>Accepted</span><p>({rowData.auth_accept_time === '0000-00-00 00:00:00' || rowData.taxivaxi_accept_time === 'NA' || rowData.taxivaxi_accept_time === null ? 'NA' : formatDate(rowData.taxivaxi_accept_time)})</p></>;
                                                        } else if (rowData.status_tv === 'NA') {
                                                            return <span style={{ color: 'orange' }}>Pending</span>;
                                                        } 
                                                        
                                                    }
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Cotrav Status </span>
                                                          <span className="data">{cotravstatus()}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return cotravstatus(); // or return an empty string, or a different JSX element
                                                    }
                                                  }, 
                                                   },
                                                {
                                                    accessor: 'Details',
                                                    title: 'Detail',
                                                    sortable: false,
                                                     render: (rowData) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">Detail </span>
                                                              <span className="data"> <button className="btn btn-primary datatable-icon details-button" style={{backgroundColor:'#785eff'}} onClick={() => handleActionClick(rowData)}>
                                                            Details
                                                        </button></span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return  <button className="btn btn-primary details-button" style={{backgroundColor:'#785eff'}} onClick={() => handleActionClick(rowData)}>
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
                                            sortStatus={JourneysortStatus}
                                            onSortStatusChange={setJourneySortStatus}
                                            minHeight={200}
                                            paginationText={({ from, to, totalRecords }) => `Showing ${from} to ${to} of ${totalRecords} entries`}
                                        />
                                    </div>  )}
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
                                    {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (
                                    <div className="datatables">
                                        <DataTable
                                            highlightOnHover
                                            className='responsive-table whitespace-nowrap table-striped table-hover table-bordered table-compact'
                                            records={upcomingData}
                                            columns={[
                                                { accessor: 'reference_no', title: 'Booking ID', sortable: true  , render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Booking ID</span>
                                                          <span className="data "> {' '}
                                  <a className=" cursor-pointer hover:underline text-[#785eff]" onClick={() => handleActionClick(rowData)}>
                                    {rowData.reference_no}
                                  </a></span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return     <span className="data "> {' '}
                                                      <a className=" cursor-pointer hover:underline text-[#785eff]" onClick={() => handleActionClick(rowData)}>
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
                                                                    <span className="data">{capitalizeFirstLetter(row.created_type|| 'NA')}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return capitalizeFirstLetter(row.created_type|| 'NA'); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                { accessor: 'spoc_details.spoc_name', title: 'Spoc Name', sortable: true , render: (row:RowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const spocName = row.spoc_details?.spoc_name || 'Unknown';
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Spoc Name</span>
                                                          <span className="data">{spocName}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return spocName; // or return an empty string, or a different JSX element
                                                    }
                                                  },},
                                                  { accessor: 'booking_date', title: 'Booking Date|Time', sortable: true , render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Booking Date|Time</span>
                                                          <span className="data">{formatDateTime(row.booking_date)}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return formatDateTime(row.booking_date); // or return an empty string, or a different JSX element
                                                    }
                                                  }, },
                                                { accessor: 'pickup_datetime', title: 'Journey Date|Time', sortable: true , render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Journey Date|Time </span>
                                                          <span className="data">{formatDateTime(row.pickup_datetime)}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return formatDateTime(row.pickup_datetime); // or return an empty string, or a different JSX element
                                                    }
                                                  },},
                                                { accessor: 'pickup_location', title: 'From City', sortable: true , render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">From City </span>
                                                          <span className="data">{row.pickup_location}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return row.pickup_location; // or return an empty string, or a different JSX element
                                                    }
                                                  }, },
                                                  { accessor: 'drop_location', title: 'To City', sortable: true , render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">To City</span>
                                                          <span className="data">{row.drop_location}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return row.drop_location; // or return an empty string, or a different JSX element
                                                    }
                                                  }, },
                                                { accessor: 'status_company', title: 'Client Approval Status ', sortable: true,render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const companystatus=()=> {
                                                        if (rowData.status_company === 'Approved') {
                                                          return <><span style={{ color: 'green' }}>Approved</span><p>({rowData.auth_accept_time === '0000-00-00 00:00:00' || rowData.auth_accept_time === 'NA' || rowData.auth_accept_time === null ? 'NA' : formatDate(rowData.auth_accept_time)})</p></>;
                                                        
                                                        } else if (rowData.status_company === 'Approval Pending') {
                                                            return <span style={{ color: 'orange' }}>Approval | Pending</span>;
                                                        } 
                                                        
                                                    }
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Client Approval Status  </span>
                                                          <span className="data">{companystatus()}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return companystatus(); // or return an empty string, or a different JSX element
                                                    }
                                                  }, 
                                                 },
                                                { accessor: 'status_tv', title: 'Cotrav Status', sortable: true ,render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const cotravstatus=()=> {
                                                        if (rowData.status_tv === 'Assigned') {
                                                          return <><span style={{ color: 'green' }}>Assigned</span><p>({rowData.taxivaxi_assign_time === '0000-00-00 00:00:00' || rowData.taxivaxi_assign_time === 'NA' || rowData.taxivaxi_assign_time === null ? 'NA' : formatDate(rowData.taxivaxi_assign_time)})</p></>;
                                                        
                                                        } else if (rowData.status_tv === 'Pending') {
                                                            return <span style={{ color: 'Orange' }}>Pending</span>;
                                                        } 
                                                        else if (rowData.status_tv === 'Accepted') {
                                                          return <><span style={{ color: 'blue' }}>Accepted</span><p>({rowData.taxivaxi_accept_time === '0000-00-00 00:00:00' || rowData.taxivaxi_accept_time === 'NA' || rowData.taxivaxi_accept_time === null ? 'NA' : formatDate(rowData.taxivaxi_assign_time)})</p></>;
                                                        } else if (rowData.status_tv === 'NA') {
                                                            return <span style={{ color: 'orange' }}>Pending</span>;
                                                        } 
                                                        
                                                    }
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Cotrav Status </span>
                                                          <span className="data">{cotravstatus()}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return cotravstatus(); // or return an empty string, or a different JSX element
                                                    }
                                                  }, 
                                                   
                                                },
                                                {
                                                    accessor: 'Details',
                                                    title: 'Detail',
                                                    sortable: false,
                                                    render: (rowData) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">Detail </span>
                                                              <span className="data"><button className="btn btn-primary datatable-icon details-button" style={{backgroundColor:'#785eff'}} onClick={() => handleActionClick1(rowData)}>
                                                            Details
                                                        </button></span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return <button className="btn btn-primary details-button" style={{backgroundColor:'#785eff'}} onClick={() => handleActionClick1(rowData)}>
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
                                            sortStatus={JourneysortStatus}
                                            onSortStatusChange={setJourneySortStatus}
                                            minHeight={200}
                                            paginationText={({ from, to, totalRecords }) => `Showing ${from} to ${to} of ${totalRecords} entries`}
                                        />
                                    </div>  )}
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
                                    {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (
                                    <div className="datatables">
                                        <DataTable
                                            highlightOnHover
                                            className='responsive-table whitespace-nowrap table-striped table-hover table-bordered table-compact'
                                            records={archivedData}
                                            columns={[
                                                { accessor: 'reference_no', title: 'Booking ID', sortable: true  , render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Booking ID</span>
                                                          <span className="data "> {' '}
                                  <a className=" cursor-pointer hover:underline text-[#785eff]" onClick={() => handleActionClick(rowData)}>
                                    {rowData.reference_no}
                                  </a></span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return     <span className="data "> {' '}
                                                      <a className=" cursor-pointer hover:underline text-[#785eff]" onClick={() => handleActionClick(rowData)}>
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
                                                                    <span className="data">{capitalizeFirstLetter(row.created_type|| 'NA')}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return capitalizeFirstLetter(row.created_type|| 'NA'); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                               
                                                { accessor: 'spoc_details.spoc_name', title: 'Spoc Name', sortable: true , render: (row:RowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const spocName = row.spoc_details?.spoc_name || 'Unknown';
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Spoc Name</span>
                                                          <span className="data">{spocName}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return spocName; // or return an empty string, or a different JSX element
                                                    }
                                                  }, },
                                                  { accessor: 'booking_date', title: 'Booking Date|Time', sortable: true , render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Booking Date|Time</span>
                                                          <span className="data">{formatDateTime(row.booking_date)}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return formatDateTime(row.booking_date); // or return an empty string, or a different JSX element
                                                    }
                                                  }, },
                                                { accessor: 'pickup_datetime', title: 'Journey Date|Time', sortable: true, render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Journey Date|Time </span>
                                                          <span className="data">{formatDateTime(row.pickup_datetime)}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return formatDateTime(row.pickup_datetime); // or return an empty string, or a different JSX element
                                                    }
                                                  }, },
                                                { accessor: 'pickup_location', title: 'From City', sortable: true , render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">From City </span>
                                                          <span className="data">{row.pickup_location}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return row.pickup_location; // or return an empty string, or a different JSX element
                                                    }
                                                  }, },
                                                  { accessor: 'drop_location', title: 'To City', sortable: true , render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">To City</span>
                                                          <span className="data">{row.drop_location}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return row.drop_location; // or return an empty string, or a different JSX element
                                                    }
                                                  }, },
                                                { accessor: 'status_company', title: 'Client Approval Status ', sortable: true,render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const companystatus=()=> {
                                                        if (rowData.status_company === 'Approved') {
                                                          return <><span style={{ color: 'green' }}>Approved</span><p>({rowData.auth_accept_time === '0000-00-00 00:00:00' || rowData.auth_accept_time === 'NA' || rowData.auth_accept_time === null ? 'NA' : formatDate(rowData.auth_accept_time)})</p></>;
                                                        
                                                        }else if (rowData.status_company === 'Approval Pending') {
                                                            return <span style={{ color: 'orange' }}>Pending | Approver</span>;
                                                        } else if (rowData.status_company === 'Cancelled | Approver') {
                                                            return <span style={{ color: 'red' }}>Cancelled|Approver</span>;
                                                        } else if (rowData.status_company === 'Cancelled | SPOC') {
                                                            return <span style={{ color: 'red' }}>Cancelled | SPOC</span>;
                                                        } 
                                                        return 'NA';
                                                        
                                                    }
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Client Approval Status  </span>
                                                          <span className="data">{companystatus()}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return companystatus(); // or return an empty string, or a different JSX element
                                                    }
                                                  }, 
                                                   
                                                 },
                                                { accessor: 'status_tv', title: 'Cotrav Status', sortable: true,render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const cotravstatus=()=> {
                                                        if (rowData.status_tv === 'Assigned') {
                                                          return <><span style={{ color: 'green' }}>Assigned</span><p>({rowData.taxivaxi_assign_time === '0000-00-00 00:00:00' || rowData.taxivaxi_assign_time === 'NA' || rowData.taxivaxi_assign_time === null ? 'NA' : formatDate(rowData.taxivaxi_assign_time)})</p></>;
                                                        
                                                        }else if (rowData.status_tv === 'Pending') {
                                                            return <span style={{ color: 'orange' }}>Pending</span>;
                                                        }  else if (rowData.status_tv === 'Accepted') {
                                                          return <><span style={{ color: 'blue' }}>Accepted</span><p>({rowData.auth_accept_time === '0000-00-00 00:00:00' || rowData.taxivaxi_accept_time === 'NA' || rowData.taxivaxi_accept_time === null ? 'NA' : formatDate(rowData.taxivaxi_accept_time)})</p></>;
                                                      }else if (rowData.status_tv === 'NA') {
                                                            return <span style={{ color: 'orange' }}>Pending</span>;
                                                        } 
                                                        
                                                        
                                                    }
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Cotrav Status </span>
                                                          <span className="data">{cotravstatus()}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return cotravstatus(); // or return an empty string, or a different JSX element
                                                    }
                                                  }, 
                                                   
                                                    
                                                 },
                                                {
                                                    accessor: 'Dtails',
                                                    title: 'Detail',
                                                    sortable: false,
                                                    render: (rowData) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">Detail </span>
                                                              <span className="data"><button className="btn btn-primary datatable-icon details-button" style={{backgroundColor:'#785eff'}} onClick={() => handleActionClick2(rowData)}>
                                                            Details
                                                        </button></span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return <button className="btn btn-primary details-button" style={{backgroundColor:'#785eff'}} onClick={() => handleActionClick2(rowData)}>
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
                                    {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : (
                                    <div className="datatables">
                                        <DataTable
                                            highlightOnHover
                                            className='responsive-table whitespace-nowrap table-striped table-hover table-bordered table-compact'
                                            records={cancelledData}
                                            columns={[
                                                { accessor: 'reference_no', title: 'Booking ID', sortable: true  , render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Booking ID</span>
                                                          <span className="data "> {' '}
                                  <a className=" cursor-pointer hover:underline text-[#785eff]" onClick={() => handleActionClick(rowData)}>
                                    {rowData.reference_no}
                                  </a></span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return     <span className="data "> {' '}
                                                      <a className=" cursor-pointer hover:underline text-[#785eff]" onClick={() => handleActionClick(rowData)}>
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
                                                                    <span className="data">{capitalizeFirstLetter(row.created_type|| 'NA')}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return capitalizeFirstLetter(row.created_type|| 'NA'); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                { accessor: 'spoc_details.spoc_name', title: 'Spoc Name', sortable: true , render: (row:RowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const spocName = row.spoc_details?.spoc_name || 'Unknown';
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Spoc Name</span>
                                                          <span className="data">{spocName}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return spocName; // or return an empty string, or a different JSX element
                                                    }
                                                  },},
                                                  { accessor: 'booking_date', title: 'Booking Date|Time', sortable: true , render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Booking Date|Time</span>
                                                          <span className="data">{formatDateTime(row.booking_date)}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return formatDateTime(row.booking_date); // or return an empty string, or a different JSX element
                                                    }
                                                  }, },
                                                { accessor: 'pickup_datetime', title: 'Journey Date|Time', sortable: true, render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Journey Date|Time </span>
                                                          <span className="data">{formatDateTime(row.pickup_datetime)}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return formatDateTime(row.pickup_datetime); // or return an empty string, or a different JSX element
                                                    }
                                                  }, },
                                                { accessor: 'pickup_location', title: 'From City', sortable: true, render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">From City </span>
                                                          <span className="data">{row.pickup_location}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return row.pickup_location; // or return an empty string, or a different JSX element
                                                    }
                                                  }, },
                                                  { accessor: 'drop_location', title: 'To City', sortable: true , render: (row) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">To City</span>
                                                          <span className="data">{row.drop_location}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return row.drop_location; // or return an empty string, or a different JSX element
                                                    }
                                                  }, },
                                                { accessor: 'status_company', title: 'Client Approval Status ', sortable: true,render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const companystatus=()=> {
                                                        if (rowData.status_company === 'Approved') {
                                                          return <><span style={{ color: 'green' }}>Approved</span><p>({rowData.auth_accept_time === '0000-00-00 00:00:00' || rowData.auth_accept_time === 'NA' || rowData.auth_accept_time === null ? 'NA' : formatDate(rowData.auth_accept_time)})</p></>;
                                                        
                                                        } else if (rowData.status_company === 'Rejected | Approver') {
                                                          return <><span style={{ color: 'Red' }}>Rejected | Approver</span><p>({rowData.auth_reject_time === '0000-00-00 00:00:00' || rowData.auth_reject_time === 'NA' || rowData.auth_reject_time === null ? 'NA' : formatDate(rowData.auth_reject_time)})</p></>;
                                                        } else if (rowData.status_company === 'Cancelled | SPOC') {
                                                          return <><span style={{ color: 'red' }}>Cancelled | SPOC</span><p>({rowData.spoc_cancel_time === '0000-00-00 00:00:00' || rowData.spoc_cancel_time === 'NA' || rowData.auth_accept_time === null ? 'NA' : formatDate(rowData.spoc_cancel_time)})</p></>;
                                                        } 
                                                        return 'NA';
                                                        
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
                                                { accessor: 'status_tv', title: 'Cotrav Status', sortable: true ,render: (rowData) => {
                                                    const isMobileView = window.innerWidth <= 768;
                                                    const cotravstatus=()=> {
                                                        if (rowData.status_tv === 'Assigned') {
                                                          return <><span style={{ color: 'green' }}>Approved</span><p>({rowData.taxivaxi_reject_time === '0000-00-00 00:00:00' || rowData.taxivaxi_assign_time === 'NA' || rowData.taxivaxi_assign_time === null ? 'NA' : formatDate(rowData.taxivaxi_assign_time)})</p></>;
                                                        
                                                        } else if (rowData.status_tv === "Rejected") {
                                                          return <><span style={{ color: 'red' }}>Rejected</span><p>({rowData.taxivaxi_reject_time === '0000-00-00 00:00:00' || rowData.taxivaxi_reject_time === 'NA' || rowData.taxivaxi_reject_time === null ? 'NA' : formatDate(rowData.taxivaxi_reject_time)})</p></>;
                                                        } 
                                                        return <span style={{color:'orange'}}>Pending</span>;
                                                        
                                                        
                                                    }
                                                    if (isMobileView) {
                                                      return (
                                                        <div className="table-row">
                                                          <span className="label">Cotrav Status </span>
                                                          <span className="data">{cotravstatus()}</span>
                                                        </div>
                                                      );
                                                    } else {
                                                      return cotravstatus(); // or return an empty string, or a different JSX element
                                                    }
                                                  }, 
                                                   
                                                    
                                                 },
                                                {
                                                    accessor: 'Details',
                                                    title: 'Details',
                                                    sortable: false,
                                                    render: (rowData) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                          return (
                                                            <div className="table-row">
                                                              <span className="label">Detail </span>
                                                              <span className="data"> <button className="btn btn-primary datatable-icon details-button" style={{backgroundColor:'#785eff'}} onClick={() => handleActionClick3(rowData)}>
                                                            Details
                                                        </button></span>
                                                            </div>
                                                          );
                                                        } else {
                                                          return  <button className="btn btn-primary details-button" style={{backgroundColor:'#785eff'}} onClick={() => handleActionClick3(rowData)}>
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

export default Bus;