import React, { Fragment, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { IRootState } from '../../../store';
import { API_BASE_URL } from '../../API';
import { Dialog, Tab, Transition } from '@headlessui/react';
import IconX from '../../../components/Icon/IconX';
import { allowedNodeEnvironmentFlags } from 'node:process';
import IconLoader from '../../../components/Icon/IconLoader';
import Swal from 'sweetalert2';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useDispatch } from 'react-redux';
import { setPageTitle } from '../../../store/themeConfigSlice';
import useAuth from '../../UseAuth';
interface RowData {
    id: string;
    master_booking_id: string;
    remark: string;
    first_journey_date: string;
    ass_code: string;
    all_references: string;
    bookings: [];
    [key: string]: any;
}
interface BookingDetails {
    remark: string;
    master_booking_id: string;
}
interface AllBookingsDetails {
    module: string;
    from_city: string;
    to_city: string;
    departure_date: string;
    pickup_location: string;
    pickup_datetime: string;
    pickup_city: string;
    drop_city: string;
    date_of_journey: string;
    pickup_time_to: string;
    from_station: string;
    to_station: string;
    Location: string;
    arrival_datetime: string;
    dep_datetime: string;
    status: string;
    drop_location: string;
    status_company: string;
    status_company_color: string;
    reference_no: string;
}
interface InputState {
    reason_cancel: string;
}
const MasterBooking = () => {
    useAuth();
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(setPageTitle('Trip Booking'));
    }, [dispatch]);
    const navigate = useNavigate();
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;
    const access_token = localStorage.getItem(`spoc_access_token`);
    const [message, setMessage] = useState('');
    const [search, setSearch] = useState('');
    const [fadeOut, setFadeOut] = useState(false);
    const [loading, setloading] = useState(false);
    const [Cancelpreview, setCancelPreview] = useState(false);
    const [Detailpreview, setDetailpreview] = useState(false);
    const [MasterActiveBooking, setMasterActiveBooking] = useState<RowData[]>([]);
    const [MasterActiveBookingData, setMasterActiveBookingData] = useState<RowData[]>([]);
    const [MasterArchiveBooking, setMasterArchiveBooking] = useState<RowData[]>([]);
    const [MasterArchiveBookingData, setMasterArchiveBookingData] = useState<RowData[]>([]);
    const [Bookingdetails, setBookingdetails] = useState<BookingDetails>();
    const [AllBookingDetails, setAllBookingdetails] = useState<AllBookingsDetails[]>([]);
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'first_journey_date', direction: 'asc' });
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [InputValues, setInputValues] = useState<InputState>({
        reason_cancel: '',
    });
    const currentRole = localStorage.getItem('currentRole');
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body['main color']);
        document.documentElement.style.setProperty('--variable--body--text2', themeColor.Body['textColor2']);
        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body['Hover-color']);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);
    }

    useEffect(() => {
        // Fetch data from API
        fecthActive();
    }, []);
    const fecthActive = async () => {
        try {
            setloading(true);
            if (access_token) {
                //const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/masterbookings/getAllSpocActiveMasterBookings`, {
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
                const Bookings = data.Bookings;
                // const Bookingid=Bookings.bookings;
                // setBookingId(BookingId)
                // const AllBookings=Bookings.all_references[0];
                // console.log(BookingId);

                if (Array.isArray(Bookings)) {
                    setMasterActiveBooking(Bookings);
                    setMasterActiveBookingData(Bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
            setloading(false);
        } catch (error) {
            setloading(false);
            // console.error('Error fetching data');
        }
    };

    useEffect(() => {
        // Fetch data from API
        fectchArchive();
    }, []);
    const fectchArchive = async () => {
        try {
            setloading(true);
            if (access_token) {
                //const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/masterbookings/getAllSpocArchievedMasterBookings`, {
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
                const Bookings = data.Bookings;
                // const Bookingid=Bookings.bookings;
                // setBookingId(BookingId)
                // const AllBookings=Bookings.all_references[0];
                // console.log(BookingId);

                if (Array.isArray(Bookings)) {
                    setMasterArchiveBooking(Bookings);
                    setMasterArchiveBookingData(Bookings.slice(0, pageSize));
                } else {
                    console.error('Error: Response data is not an array');
                }
            }
            setloading(false);
        } catch (error) {
            setloading(false);
            // console.error('Error fetching data');
        }
    };
    useEffect(() => {
        const filtered = MasterActiveBooking.filter((record) => {
            const searchText = search.toLowerCase();
            return Object.values(record).some((value) => {
                if (value === null || value === undefined) return false;
                return String(value).toLowerCase().includes(searchText);
            });
        });

        const sorted = [...filtered].sort((a, b) => {
            const { columnAccessor, direction } = sortStatus;
            let aValue = a[columnAccessor];
            let bValue = b[columnAccessor];

            if (columnAccessor === 'first_journey_date') {
                aValue = new Date(aValue).getTime();
                bValue = new Date(bValue).getTime();
            }

            if (aValue < bValue) return direction === 'asc' ? -1 : 1;
            if (aValue > bValue) return direction === 'asc' ? 1 : -1;
            return 0;
        });

        const startIndex = (page - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        const paginated = sorted.slice(startIndex, endIndex);

        setMasterActiveBookingData(paginated);
    }, [MasterActiveBooking, search, sortStatus, page, pageSize]);
    useEffect(() => {
        const filtered = MasterArchiveBooking.filter((record) => {
            const searchText = search.toLowerCase();
            return Object.values(record).some((value) => {
                if (value === null || value === undefined) return false;
                return String(value).toLowerCase().includes(searchText);
            });
        });

        const sorted = [...filtered].sort((a, b) => {
            const { columnAccessor, direction } = sortStatus;
            let aValue = a[columnAccessor];
            let bValue = b[columnAccessor];

            if (columnAccessor === 'first_journey_date') {
                aValue = new Date(aValue).getTime();
                bValue = new Date(bValue).getTime();
            }

            if (aValue < bValue) return direction === 'asc' ? -1 : 1;
            if (aValue > bValue) return direction === 'asc' ? 1 : -1;
            return 0;
        });

        const startIndex = (page - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        const paginated = sorted.slice(startIndex, endIndex);

        setMasterArchiveBookingData(paginated);
    }, [MasterArchiveBooking, search, sortStatus, page, pageSize]);

    const handleDetail = async (rowdata: RowData) => {
        if (access_token) {
            //const access_token = 'd92d735b71b8e23a2a94605efee6c07c'; // Replace this with your actual access token
            const booking_id = rowdata.id;
            const user = 'spoc';
            const formData = new URLSearchParams();
            formData.append('access_token', access_token);
            formData.append('master_booking_id', booking_id);
            formData.append('user', user);
            //console.log(JSON.stringify({ access_token, status }));
            const response = await fetch(`${API_BASE_URL}/masterbookings/getMasterBookingDetail`, {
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
            const Bookings = data.Bookings;
            const Alltravelplan = Bookings.bookings;
            setBookingdetails(Bookings);
            setAllBookingdetails(Alltravelplan);
            // const AllBookings=Bookings.all_references[0];
            // console.log(AllBookings);
        }
    };

    const Handledetailpages = (type: string, id: string) => {
        const bookingid = id;
        let url = '';

        switch (type) {
            case 'taxi':
                url = `/Spoc/Taxi/view/${bookingid}`;
                break;
            case 'flight':
                url = `/Spoc/Flight/view/${bookingid}`;
                break;
            case 'train':
                url = `/Spoc/Train/view/${bookingid}`;
                break;
            case 'bus':
                url = `/Spoc/Bus/view/${bookingid}`;
                break;
            case 'hotel':
                url = `/Spoc/Hotel/view/${bookingid}`;
                break;
            default:
                url = '/';
        }

        window.open(url, '_blank');
    };

    //Reject booking process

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

    function formatDate2(date: string | Date): string {
        const options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short', year: 'numeric' };
        return new Date(date).toLocaleDateString('en-GB', options);
    }
    const capitalizeFirstLetter = (text: string | null | undefined) => {
        if (!text) return 'NA'; // Handle null/undefined cases
        return text.charAt(0).toUpperCase() + text.slice(1);
    };

    const handleClear = () => {
        setDetailpreview(false);
        setCancelPreview(false);
    };
    return (
        <>
            <div className="mb-5">
                <Transition appear show={Detailpreview} as={Fragment}>
                    <Dialog as="div" open={Detailpreview} onClose={() => {}}>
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
                            <div className="testste flex min-h-screen items-start justify-center px-4" style={{ width: '50%', margin: 'auto' }}>
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                            <div className="text-sm font-bold">Preview Booking Details</div>
                                            <button
                                                type="button"
                                                className="text-white-dark hover:text-dark"
                                                style={{ color: 'red' }}
                                                onClick={() => {
                                                    handleClear();
                                                }}
                                            >
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-4">
                                            <>
                                                {Bookingdetails && (
                                                    <p className="text-sm mb-4">
                                                        This is your trip ID: <strong>{Bookingdetails.master_booking_id}</strong>, and the following are the bookings.
                                                    </p>
                                                )}
                                                <table className="w-full">
                                                    <tbody>
                                                        {(AllBookingDetails || []).map((Data, index) => (
                                                            <React.Fragment key={index}>
                                                                <tr style={{ border: 'none' }}>
                                                                    <td colSpan={4} className="text-center p-1">
                                                                        <span className="theme text-md title">
                                                                            {capitalizeFirstLetter(Data.module)}
                                                                            <span className="text-sm pl-2">
                                                                                <strong className="text-black text-xs">{Data.reference_no}</strong>
                                                                            </span>
                                                                        </span>
                                                                    </td>
                                                                </tr>
                                                                {Data.module == 'taxi' && (
                                                                    <tr>
                                                                        <td className="mb-2 mr-2 preview text-xs text-top ">
                                                                            {' '}
                                                                            <strong>Pickup Location </strong> <br />
                                                                            {Data.pickup_location}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs text-top ">
                                                                            {' '}
                                                                            <strong>Drop Location </strong> <br />
                                                                            {Data.drop_location}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            <strong>Pickup Date </strong>
                                                                            <br /> {formatDate(Data.pickup_datetime)}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>Booking Status </strong> <br />
                                                                            <span style={{ color: Data.status_company_color }}>{Data.status_company}</span>
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Data.module == 'bus' && (
                                                                    <tr>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>Pickup City </strong>
                                                                            <br /> {Data.pickup_city}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>Drop City </strong>
                                                                            <br /> {Data.drop_city}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            <strong>Pickup Date </strong> <br />
                                                                            {formatDate(Data.date_of_journey)}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>Booking Status </strong> <br />
                                                                            <span style={{ color: Data.status_company_color }}>{Data.status_company}</span>
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Data.module == 'train' && (
                                                                    <tr>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>From Station </strong> <br />
                                                                            {Data.from_city}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>To Station </strong> <br />
                                                                            {Data.to_city}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            <strong>Pickup Date </strong> <br />
                                                                            {formatDate(Data.date_of_journey)}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>Booking Status </strong> <br />
                                                                            <span style={{ color: Data.status_company_color }}>{Data.status_company}</span>
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Data.module == 'hotel' && (
                                                                    <tr>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>Visiting City </strong> <br />
                                                                            {Data.from_city}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            <strong>Check-In Date </strong>
                                                                            <br /> {formatDate(Data.arrival_datetime)}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            <strong>Check-Out Date </strong> <br />
                                                                            {formatDate(Data.dep_datetime)}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>Booking Status </strong> <br />
                                                                            <span style={{ color: Data.status_company_color }}>{Data.status_company}</span>
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                                {Data.module == 'flight' && (
                                                                    <tr>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>From City </strong>
                                                                            <br /> {Data.from_city}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>To City </strong>
                                                                            <br /> {Data.to_city}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            <strong>Departure Date </strong>
                                                                            <br /> {formatDate2(Data.departure_date)}
                                                                        </td>
                                                                        <td className="mb-2 mr-2 preview text-xs ">
                                                                            {' '}
                                                                            <strong>Booking Status </strong> <br />
                                                                            <span style={{ color: Data.status_company_color }}>{Data.status_company}</span>
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                            </React.Fragment>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </>

                                            <div className="mt-4 flex items-center justify-end">
                                                <button
                                                    type="button"
                                                    className="btn btn-danger danger test2 mr-2"
                                                    onClick={() => {
                                                        handleClear();
                                                    }}
                                                >
                                                    Back
                                                </button>
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>

            <div className="panel">
                <Tab.Group>
                    <Tab.List className="font-bold mt-3 flex justify-center border-b border-white-light dark:border-[#191e3a]">
                        <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                    className={`relative font-bold   px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                                                    ${
                                                                                        selected
                                                                                            ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                                                            : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                                                    }`}
                                >
                                    Active Bookings
                                    {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                </button>
                            )}
                        </Tab>
                        <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                    className={`relative font-bold   px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                                                    ${
                                                                                        selected
                                                                                            ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                                                            : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                                                                    }`}
                                >
                                    Archived Bookings
                                    {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                </button>
                            )}
                        </Tab>
                    </Tab.List>
                    <Tab.Panels>
                        <Tab.Panel>
                            <div className="panel mt-6">
                                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                                    <div className="ltr:ml-auto rtl:mr-auto">
                                        <input
                                            type="text"
                                            className="form-input w-auto shadow search-width"
                                            placeholder="Search..."
                                            value={search}
                                            onChange={(e) => {
                                                setSearch(e.target.value);
                                                setPage(1);
                                            }}
                                        />
                                    </div>
                                </div>
                                {loading ? ( // Display loader if loading state is true
                                    <div className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-white bg-opacity-70">
                                        <div className="theme loader mb-4">
                                            <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                        <DataTable
                                            highlightOnHover
                                            className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                                 border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                            records={MasterActiveBookingData}
                                            columns={[
                                                {
                                                    accessor: 'master_booking_id',
                                                    title: 'Trip ID',
                                                    sortable: true,
                                                    render: (rowData) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Trip ID </span>
                                                                    <span className="data ">
                                                                        {' '}
                                                                        <a className=" cursor-pointer color-text">{rowData.master_booking_id}</a>
                                                                    </span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return (
                                                                <span className="data ">
                                                                    {' '}
                                                                    <a className=" cursor-pointer color-text">{rowData.master_booking_id}</a>
                                                                </span>
                                                            ); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: '',
                                                    title: 'Project Code',
                                                    sortable: true,
                                                    render: (row: RowData) => {
                                                        const isMobileView = window.innerWidth <= 768;

                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Project Code</span>
                                                                    <span className="data">{row.ass_code}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return row.ass_code; // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'remark',
                                                    title: 'Remark	',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;

                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Remark</span>
                                                                    <span className="data">{row.remark}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return row.remark; // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'created',
                                                    title: 'Booking Date | Time',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Booking Date | Time</span>
                                                                    <span className="data">{formatDate(row.created)}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return formatDate(row.created); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'first_journey_date',
                                                    title: 'Journey Date | Time',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Journey Date | Time</span>
                                                                    <span className="data">{formatDate(row.first_journey_date)}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return formatDate(row.first_journey_date); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'all_references',
                                                    title: 'All Booking ID',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        const handleClick = (refNo: string) => {
                                                            const selectedBooking = row.bookings?.find((b: any) => b.reference_no === refNo);
                                                            console.log('Clicked booking:', selectedBooking);
                                                            if (selectedBooking) {
                                                                const { id, module } = selectedBooking;
                                                                Handledetailpages(module, id); // Send module and id
                                                            }
                                                            // Example: navigate or trigger modal
                                                            // navigate('/booking-detail', { state: { booking: selectedBooking } });
                                                        };

                                                        const renderedRefs = row.bookings?.map((b: any, index: number) => (
                                                            <span key={index} className="text-blue-600 cursor-pointer hover:underline mr-2" onClick={() => handleClick(b.reference_no)}>
                                                                {b.reference_no}
                                                            </span>
                                                        ));

                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label font-semibold">All Booking ID</span>
                                                                    <span className="data">{renderedRefs}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return renderedRefs;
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
                                                                    <span className="label">Details </span>
                                                                    <span className="data">
                                                                        <button
                                                                            key={rowData.master_booking_id}
                                                                            className="btn btn-primary button_color datatable-icon"
                                                                            onClick={() => {
                                                                                handleDetail(rowData), setDetailpreview(true);
                                                                            }}
                                                                        >
                                                                            Details
                                                                        </button>
                                                                    </span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return (
                                                                <button
                                                                    key={rowData.master_booking_id}
                                                                    className="btn btn-primary button_color"
                                                                    onClick={() => {
                                                                        handleDetail(rowData), setDetailpreview(true);
                                                                    }}
                                                                >
                                                                    Details
                                                                </button>
                                                            ); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                            ]}
                                            totalRecords={MasterActiveBooking.length}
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
                                )}
                            </div>
                        </Tab.Panel>
                        <Tab.Panel>
                            <div className="panel mt-6">
                                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                                    <div className="ltr:ml-auto rtl:mr-auto">
                                        <input
                                            type="text"
                                            className="form-input w-auto shadow search-width"
                                            placeholder="Search..."
                                            value={search}
                                            onChange={(e) => {
                                                setSearch(e.target.value);
                                                setPage(1);
                                            }}
                                        />
                                    </div>
                                </div>
                                {loading ? ( // Display loader if loading state is true
                                    <div className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-white bg-opacity-70">
                                        <div className="theme loader mb-4">
                                            <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                        <DataTable
                                            highlightOnHover
                                            className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                                 border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                            records={MasterArchiveBookingData}
                                            columns={[
                                                {
                                                    accessor: 'master_booking_id',
                                                    title: 'Trip ID',
                                                    sortable: true,
                                                    render: (rowData) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Trip ID </span>
                                                                    <span className="data ">
                                                                        {' '}
                                                                        <a className=" cursor-pointer color-text">{rowData.master_booking_id}</a>
                                                                    </span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return (
                                                                <span className="data ">
                                                                    {' '}
                                                                    <a className=" cursor-pointer color-text">{rowData.master_booking_id}</a>
                                                                </span>
                                                            ); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: '',
                                                    title: 'Project Code',
                                                    sortable: true,
                                                    render: (row: RowData) => {
                                                        const isMobileView = window.innerWidth <= 768;

                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Project Code</span>
                                                                    <span className="data">{row.ass_code}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return row.ass_code; // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'remark',
                                                    title: 'Remark	',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;

                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Remark</span>
                                                                    <span className="data">{row.remark}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return row.remark; // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'created',
                                                    title: 'Booking Date | Time',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Booking Date | Time</span>
                                                                    <span className="data">{formatDate(row.created)}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return formatDate(row.created); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'first_journey_date',
                                                    title: 'Journey Date | Time',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label">Journey Date | Time</span>
                                                                    <span className="data">{formatDate(row.first_journey_date)}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return formatDate(row.first_journey_date); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                                {
                                                    accessor: 'all_references',
                                                    title: 'All Booking ID',
                                                    sortable: true,
                                                    render: (row) => {
                                                        const isMobileView = window.innerWidth <= 768;
                                                        const handleClick = (refNo: string) => {
                                                            const selectedBooking = row.bookings?.find((b: any) => b.reference_no === refNo);
                                                            console.log('Clicked booking:', selectedBooking);
                                                            if (selectedBooking) {
                                                                const { id, module } = selectedBooking;
                                                                Handledetailpages(module, id); // Send module and id
                                                            }
                                                            // Example: navigate or trigger modal
                                                            // navigate('/booking-detail', { state: { booking: selectedBooking } });
                                                        };

                                                        const renderedRefs = row.bookings?.map((b: any, index: number) => (
                                                            <span key={index} className="text-blue-600 cursor-pointer hover:underline mr-2" onClick={() => handleClick(b.reference_no)}>
                                                                {b.reference_no}
                                                            </span>
                                                        ));

                                                        if (isMobileView) {
                                                            return (
                                                                <div className="table-row">
                                                                    <span className="label font-semibold">All Booking ID</span>
                                                                    <span className="data">{renderedRefs}</span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return renderedRefs;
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
                                                                    <span className="label">Details </span>
                                                                    <span className="data">
                                                                        <button
                                                                            key={rowData.master_booking_id}
                                                                            className="btn btn-primary button_color datatable-icon"
                                                                            onClick={() => {
                                                                                handleDetail(rowData), setDetailpreview(true);
                                                                            }}
                                                                        >
                                                                            Details
                                                                        </button>
                                                                    </span>
                                                                </div>
                                                            );
                                                        } else {
                                                            return (
                                                                <button
                                                                    key={rowData.master_booking_id}
                                                                    className="btn btn-primary button_color"
                                                                    onClick={() => {
                                                                        handleDetail(rowData), setDetailpreview(true);
                                                                    }}
                                                                >
                                                                    Details
                                                                </button>
                                                            ); // or return an empty string, or a different JSX element
                                                        }
                                                    },
                                                },
                                            ]}
                                            totalRecords={MasterArchiveBooking.length}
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
                                )}
                            </div>
                        </Tab.Panel>
                    </Tab.Panels>
                </Tab.Group>
            </div>
        </>
    );
};

export default MasterBooking;
