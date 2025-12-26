import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../store';
import { setPageTitle } from '../../store/themeConfigSlice';
import IconBell from '../../components/Icon/IconBell';
import { useNavigate } from 'react-router-dom';
import IconDownload from '../../components/Icon/IconDownload';
import IconLoader from '../../components/Icon/IconLoader';
import { API_BASE_URL } from '../API';
import { CSVLink } from 'react-csv';
import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx';
import IconDollarSign from '../../components/Icon/IconDollarSign';
import IconDollarSignCircle from '../../components/Icon/IconDollarSignCircle';
import useAuth from '../UseAuth';
import Swal from 'sweetalert2';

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

const Rate: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Rates'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [filteredRecords, setFilteredRecords] = useState<RowData[]>([]);
    const [initialRecords, setInitialRecords] = useState<RowData[]>([]);
    const [recordsData, setRecordsData] = useState<RowData[]>([]);
    const [search, setSearch] = useState('');
    const access_token = localStorage.getItem('admin_access_token');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'reference_no', direction: 'asc' });
    const [loading, setLoading] = useState(true); // State to track loading
    const [download, setDownload] = useState([]);
    const currentRole = localStorage.getItem('currentRole');
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;

    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body['main color']);
        // document.documentElement.style.setProperty('--variable--body--text2', themeColor.Body['textColor2']);
        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body['Hover-color']);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);

        document.documentElement.style.setProperty('--variable--body--title--text', themeColor.Body['textColor']);
        document.documentElement.style.setProperty('--variable--body--hover--text', themeColor.Body['textColor2']);
    }
    useEffect(() => {
        // Fetch data from API
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            if (access_token) {
                // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token
                const user = 'Admin';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user', user);
                // Fetch data from API

                const response = await fetch(`${API_BASE_URL}/getAllRates`, {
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
                setLoading(false);
                const data = responseData.response.Rates;
                // console.log(data );
                const bookings = data;
                setDownload(bookings);
                if (Array.isArray(bookings)) {
                    setInitialRecords(bookings);
                    setRecordsData(bookings.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }
            }
        } catch (error) {
            // console.error('Error fetching data');
        }
    };

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    // useEffect(() => {
    //     const from = (page - 1) * pageSize;
    //     const to = from + pageSize;
    //     setRecordsData([...initialRecords.slice(from, to)]);
    // }, [page, pageSize, initialRecords]);

    // useEffect(() => {
    //     const filteredData = initialRecords.filter((item) => Object.values(item).some((value) => value.toLowerCase().includes(search.toLowerCase())));
    //     setRecordsData(filteredData.slice(0, pageSize));
    //     setPage(1);
    // }, [search]);

    // useEffect(() => {
    //     const sortedData = [...initialRecords].sort((a, b) => {
    //         if (a[sortStatus.columnAccessor] < b[sortStatus.columnAccessor]) {
    //             return sortStatus.direction === 'asc' ? -1 : 1;
    //         }
    //         if (a[sortStatus.columnAccessor] > b[sortStatus.columnAccessor]) {
    //             return sortStatus.direction === 'asc' ? 1 : -1;
    //         }
    //         return 0;
    //     });
    //     setRecordsData(sortedData.slice(0, pageSize));
    //     setPage(1);
    // }, [sortStatus]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData(filteredRecords.slice(from, to));
    }, [filteredRecords, page, pageSize]);

    useEffect(() => {
        let data = [...initialRecords];

        if (search) {
            data = data.filter((item) =>
                Object.values(item).some((value) =>
                    value.toString().toLowerCase().includes(search.toLowerCase())
                )
            );
        }

        if (sortStatus.columnAccessor) {
            data.sort((a, b) => {
                const aVal = a[sortStatus.columnAccessor];
                const bVal = b[sortStatus.columnAccessor];
                if (aVal < bVal) return sortStatus.direction === 'asc' ? -1 : 1;
                if (aVal > bVal) return sortStatus.direction === 'asc' ? 1 : -1;
                return 0;
            });
        }

        setFilteredRecords(data);
        setPage(1);
    }, [initialRecords, search, sortStatus]);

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
    useEffect;

    const fetchDownloadData = async (): Promise<any> => {
        try {
            if (access_token) {
                const user = 'Admin';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user', user);

                const response = await fetch(`${API_BASE_URL}/getAllRates`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const responseData = await response.json();

                //  console.log(responseData);
                return responseData.response.Rates; // Return the AssCodes array
            }
        } catch (error) {
            // console.error('Error fetching data', error);
            throw error; // Ensure to throw the error to be caught in handleDownloadClick
        }
    };
    const [buttonDisabled, setButtonDisabled] = useState(false); // State to manage button disabled state
    const handleDownloadClick = async () => {
        try {
            setButtonDisabled(true);
            const data = await fetchDownloadData();
            //   console.log('Fetched data:', data);
            if (data && Array.isArray(data)) {
                downloadExcel(data);
            } else {
                Swal.fire({
                    title: 'No Data Found',
                    // text: 'Please fill in at least one field to proceed.',
                    customClass: 'sweet-alerts',
                    confirmButtonText: 'OK',
                });
            }
        } catch (error) {
            // console.error('Error downloading data:', error);
        } finally {
            setButtonDisabled(false);
        }
    };

    const downloadExcel = (data: any) => {
        const worksheet = XLSX.utils.json_to_sheet(data);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
        const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
        const blob = new Blob([excelBuffer], { type: 'application/octet-stream' });
        saveAs(blob, 'Rates.xlsx');
    };
    return (
        <div>
            {/* {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : ( */}
            <div className="panel mt-6 Font-family">
                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                    <h5 className="font-semibold text-sm dark:text-white-light test flex">
                        <IconDollarSignCircle className="w-10 h-5 px-1" />
                        Rates
                    </h5>
                    <div className="ltr:ml-auto rtl:mr-auto flex gap-2">
                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6 ">
                            <div className="grid lg:grid-cols-1 ltr:ml-auto rtl:mr-auto gap-2">
                                <button className="btn btn-success button_color test2" onClick={handleDownloadClick} disabled={buttonDisabled}>
                                    Download&nbsp;Rates
                                </button>

                                {/* <button className="btn btn-success button_color">Fare T&C</button>
                                    <button className="btn btn-success button_color">Signed Fare Docs</button> */}
                            </div>
                        </div>
                        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-6">
                            <div className="ltr:ml-auto rtl:mr-auto ">
                                <input type="text" className="form-input w-auto shadow" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                            </div>
                        </div>
                    </div>
                </div>
                {loading ? (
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
                            records={recordsData}
                            columns={[
                                {
                                    accessor: 'city_name',
                                    title: 'City',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">City</span>
                                                    <span className="data">{row.city_name}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.city_name; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'package_name',
                                    title: 'Package Name',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row mobile-only ">
                                                    <span className="label">Package Name</span>
                                                    <span className="data">{row.package_name}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.package_name; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'taxi_type',
                                    title: 'Taxi Type	',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row mobile-only ">
                                                    <span className="label">Taxi Type</span>
                                                    <span className="data">{row.taxi_type}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.taxi_type; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'tour_type',
                                    title: 'Tour Type',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row mobile-only">
                                                    <span className="label">Tour Type</span>
                                                    <span className="data">{row.tour_type_name}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.tour_type_name; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'kms',
                                    title: 'Kms Include',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row mobile-only">
                                                    <span className="label">kms Include</span>
                                                    <span className="data">{row.kms}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.kms; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'hours',
                                    title: 'Hours Include',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row mobile-only">
                                                    <span className="label">Hours Include</span>
                                                    <span className="data">{row.hours}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.hours; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'km_rate',
                                    title: 'Extra Kms Charges',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row mobile-only">
                                                    <span className="label">Extra Kms Charges</span>
                                                    <span className="data">{row.km_rate}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.km_rate; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'hour_rate',
                                    title: 'Extra Hours Rate',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row mobile-only">
                                                    <span className="label">Extra Hours Rate</span>
                                                    <span className="data">{row.hour_rate}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.hour_rate; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'base_rate',
                                    title: ' Base Rate',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row mobile-only">
                                                    <span className="label">Base Rate</span>
                                                    <span className="data">{row.base_rate}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.base_rate; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'night_rate',
                                    title: 'Driver/Night Charges',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768; // adjust the breakpoint value as needed
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row mobile-only">
                                                    <span className="label">Driver/Night Charges</span>
                                                    <span className="data">{row.night_rate}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.night_rate; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                            ]}
                            totalRecords={filteredRecords.length}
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
            {/* )} */}
        </div>
    );
};

export default Rate;
