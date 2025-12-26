import React, { useEffect, useState, Fragment } from 'react';
import { Dialog, Tab, Transition } from '@headlessui/react';
import { API_BASE_URL } from '../../API';
import { DataTable } from 'mantine-datatable';
import { Badge, Group, Text, LoadingOverlay, ScrollArea } from '@mantine/core';
import { format } from 'date-fns';
import { setPageTitle } from '../../../store/themeConfigSlice';
import { useDispatch } from 'react-redux';
import useAuth from '../../UseAuth';
import Swal from 'sweetalert2';
import { CSVLink } from 'react-csv';
import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx';
import { useNavigate } from 'react-router-dom';
import IconX from '../../../components/Icon/IconX';
import IconLoader from '../../../components/Icon/IconLoader';

const bookingTypes = [
    { label: 'Active Bookings: UnDelivered', value: 'undelivered' },
    { label: 'Active Bookings : Cancelled', value: 'cancelled' },
    { label: 'Active Bookings : Center Bottle Count Changed', value: 'changed' },
    { label: 'Active Bookings : Delivered', value: 'delivered' },
];

const Admin_WaterBottle = () => {
    useAuth();
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(setPageTitle('Water Bottle'));
    }, [dispatch]);
    const [selectedTab, setSelectedTab] = useState(bookingTypes[0].value);
    const [selectedTabIndex, setSelectedTabIndex] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const access_token = localStorage.getItem('admin_access_token');
    const Admin_id = localStorage.getItem('admin_admin_id') || '';
    const [assessmentCodes, setAssessmentCodes] = useState<string[]>([]);
    const [selectedAssessment, setSelectedAssessment] = useState<string>('');
    const [bookings, setBookings] = useState<any[]>([]);
    const [filteredBookings, setFilteredBookings] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [page, setPage] = useState(1);
    const [modal1, setModal1] = useState(false);
    const [pageSize, setPageSize] = useState(10);
    const [sortStatus, setSortStatus] = useState<{
        columnAccessor: string;
        direction: 'asc' | 'desc';
    }>({ columnAccessor: 'id', direction: 'asc' });

    const PAGE_SIZES = [10, 20, 30, 50, 100];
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
    // Format date function
    const formatDate = (dateString: string) => {
        try {
            return format(new Date(dateString), 'dd MMM yyyy');
        } catch {
            return dateString;
        }
    };

    // Search function
    const applySearchFilter = (records: any[], query: string) => {
        if (!query.trim()) return records;

        const lowerCaseQuery = query.toLowerCase();

        return records.filter((record) => {
            return Object.entries(record).some(([key, value]) => {
                // Skip searching certain fields if needed
                if (['id', 'actions'].includes(key)) return false;

                // Handle null/undefined values
                if (value === null || value === undefined) return false;

                // Convert value to string and search
                return String(value).toLowerCase().includes(lowerCaseQuery);
            });
        });
    };

    const fetchBookingsByAssessmentCode = async (assessment_code: string, status: string) => {
        try {
            setLoading(true);
            setBookings([]); // Clear current data immediately

            const formData = new URLSearchParams();
            formData.append('access_token', access_token || '');
            formData.append('assessment_code', assessment_code);
            formData.append('status', status);

            const response = await fetch(`${API_BASE_URL}/water_bottles/getAllAdminBookings`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: formData.toString(),
            });

            const data = await response.json();
            setLoading(false);
            console.log(data);
            setBookings(data.response.Bookings || []);
        } catch (err) {
            console.error('Error fetching bookings:', err);
            setBookings([]);
        } finally {
            setLoading(false);
        }
    };

    // Assessment code click handler - maintains current tab
    const handleAssessmentTabClick = (code: string) => {
        setSelectedAssessment(code);
        // Fetch data for current tab's status
        fetchBookingsByAssessmentCode(code, getStatusFromTab(selectedTab));
    };

    // Tab change handler
    const handleTabChange = (index: number) => {
        const newTab = bookingTypes[index];
        setSelectedTabIndex(index);
        setSelectedTab(newTab.value);
        setSearchQuery('');
        fetchBookingsByAssessmentCode(selectedAssessment, getStatusFromTab(newTab.value));
    };

    // Filtering logic
    useEffect(() => {
        const filtered = applySearchFilter(
            bookings.filter((booking) => {
                if (selectedTab === 'cancelled') {
                    // Match any status containing "Cancelled" (case-insensitive)
                    return booking.status.toLowerCase().includes('cancelled');
                } else if (selectedTab === 'undelivered') {
                    return booking.booking_type.toLowerCase() === 'undelivered';
                } else {
                    return booking.status === getStatusFromTab(selectedTab);
                }
            }),
            searchQuery
        );
        setFilteredBookings(filtered);
    }, [bookings, searchQuery, selectedTab]);

    // Initial data fetch
    useEffect(() => {
        const fetchAssessmentCodes = async () => {
            try {
                setLoading(true);
                const formData = new URLSearchParams();
                formData.append('access_token', access_token || '');
                formData.append('admin_id', Admin_id || '');

                const response = await fetch(`${API_BASE_URL}/water_bottles/getAllAdminAssessmentCodes`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: formData.toString(),
                });

                const data = await response.json();
                const codes = data.response || [];
                setLoading(false);

                setAssessmentCodes(codes);
                if (codes.length > 0) {
                    setSelectedAssessment(codes[0]);
                    fetchBookingsByAssessmentCode(codes[0], getStatusFromTab(selectedTab));
                }
            } catch (err) {
                console.error('Error fetching assessment codes:', err);
            }
        };

        fetchAssessmentCodes();
    }, []);
    const getStatusFromTab = (tabValue: string): string => {
        switch (tabValue) {
            case 'undelivered':
                return 'all';
            case 'cancelled':
                return 'cancelled'; // Will match "Cancelled" or "Cancelled but Delivered"
            case 'changed':
                return 'Changed';
            case 'delivered':
                return 'Delivered';
            default:
                return 'all';
        }
    };
    const navigate = useNavigate();

    const handleDetail = (row: any) => {
        // Navigate to home page with data
        navigate(`/Admin/WaterBottle/view/${row.id}`, { state: { row } });
    };

    const columns = [
        {
            accessor: 'id',
            title: 'ID',
            sortable: true,
            render: (row: any) => {
                const isMobileView = window.innerWidth <= 768;
                if (isMobileView) {
                    return (
                        <div className="table-row">
                            <span className="label">Reference No </span>
                            <span className="data">{row.reference_no}</span>
                        </div>
                    );
                } else {
                    return <span className="font-semibold">{row.reference_no}</span>;
                }
            },
        },
        {
            accessor: 'assessment_city',
            title: 'City',
            sortable: true,
            render: (row: any) => {
                const isMobileView = window.innerWidth <= 768;
                if (isMobileView) {
                    return (
                        <div className="table-row">
                            <span className="label">City </span>
                            <span className="data">{row.assessment_city}</span>
                        </div>
                    );
                } else {
                    return row.assessment_city;
                }
            },
        },
        {
            accessor: 'center_name',
            title: 'Center Name',
            sortable: true,
            render: (row: any) => {
                const isMobileView = window.innerWidth <= 768;
                if (isMobileView) {
                    return (
                        <div className="table-row">
                            <span className="label">Center Name </span>
                            <span className="data">{row.center_name}</span>
                        </div>
                    );
                } else {
                    return row.center_name;
                }
            },
        },
        {
            accessor: 'due_delivery_date',
            title: 'Due Delivery Date',
            sortable: true,
            render: (row: any) => {
                const isMobileView = window.innerWidth <= 768;
                if (isMobileView) {
                    return (
                        <div className="table-row">
                            <span className="label">Date </span>
                            <span className="data">{formatDate(row.due_delivery_date)}</span>
                        </div>
                    );
                } else {
                    return formatDate(row.due_delivery_date);
                }
            },
        },
        {
            accessor: 'delivery_date',
            title: 'Delivery Date',
            sortable: true,
            render: (row: any) => {
                const isMobileView = window.innerWidth <= 768;
                if (isMobileView) {
                    return (
                        <div className="table-row">
                            <span className="label">Date </span>
                            <span className="data">{formatDate(row.delivery_date)}</span>
                        </div>
                    );
                } else {
                    return formatDate(row.delivery_date);
                }
            },
        },
        {
            accessor: 'category',
            title: 'Category',
            sortable: true,
            render: (row: any) => {
                const isMobileView = window.innerWidth <= 768;
                if (isMobileView) {
                    return (
                        <div className="table-row">
                            <span className="label">Category </span>
                            <span className="data">{row.category}</span>
                        </div>
                    );
                } else {
                    return row.category;
                }
            },
        },
        {
            accessor: 'units_required',
            title: 'Unit',
            sortable: true,
            render: (row: any) => {
                const isMobileView = window.innerWidth <= 768;
                if (isMobileView) {
                    return (
                        <div className="table-row">
                            <span className="label">Unit</span>
                            <span className="data">{row.units_required}</span>
                        </div>
                    );
                } else {
                    return row.units_required;
                }
            },
        },
        ...(selectedTab === 'changed'
            ? [
                {
                    accessor: 'old_per_carton',
                    title: 'Initial Bottle Count | Updated Bottle Count',
                    sortable: true,
                    render: (row: any) => {
                        const isMobileView = window.innerWidth <= 768;
                        return isMobileView ? (
                            <div className="table-row">
                                <span className="label">Initial Bottle Count | Updated Bottle Count</span>
                                <span className="data">
                                    {row.old_units_required || 0}|{row.units_required || 0}
                                </span>
                            </div>
                        ) : (
                            <>
                                {row.old_units_required || 0}|{row.units_required || 0}
                            </>
                        );
                    },
                },
            ]
            : []),

        {
            accessor: 'no_of_cartons',
            title: 'No of Cartons',
            sortable: true,
            render: (row: any) => {
                const isMobileView = window.innerWidth <= 768;
                if (isMobileView) {
                    return (
                        <div className="table-row">
                            <span className="label">No of Cartons</span>
                            <span className="data">{row.no_of_cartons}</span>
                        </div>
                    );
                } else {
                    return row.no_of_cartons;
                }
            },
        },
        {
            accessor: 'Contact',
            title: 'Contact Details',
            sortable: false,
            render: (row: any) => {
                const isMobileView = window.innerWidth <= 768;

                const contactList = [
                    row.contact_person_name && row.contact_person_contact ? `${row.contact_person_name} (${row.contact_person_contact})` : null,
                    row.contact_person_name2 && row.contact_person_contact2 ? `${row.contact_person_name2} (${row.contact_person_contact2})` : null,
                    row.vendor_contact_person_name && row.vendor_contact_person_contact ? `${row.vendor_contact_person_name} (${row.vendor_contact_person_contact})` : null,
                ]
                    .filter(Boolean) // Remove nulls
                    .join('\n');

                if (isMobileView) {
                    return (
                        <div className="table-row">
                            <span className="label">Contact Details</span>
                            <span className="data" style={{ whiteSpace: 'pre-line' }}>
                                {contactList}
                            </span>
                        </div>
                    );
                } else {
                    return <span style={{ whiteSpace: 'pre-line' }}>{contactList}</span>;
                }
            },
        },

        {
            accessor: 'status',
            title: 'Status',
            sortable: true,
            render: (row: any) => {
                const isMobileView = window.innerWidth <= 768;
                const statusStyle = {
                    backgroundColor: row.status_color || '#f0f0f0',
                    color: '#000',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    display: 'inline-block',
                    fontWeight: 500,
                };

                if (isMobileView) {
                    return (
                        <div className="table-row">
                            <span className="label">Status</span>
                            <span className="data" style={statusStyle}>
                                {row.status}
                            </span>
                        </div>
                    );
                } else {
                    return <span style={statusStyle}>{row.status}</span>;
                }
            },
        },

        {
            accessor: 'remarks',
            title: 'Remarks',
            sortable: true,
            render: (row: any) => {
                const isMobileView = window.innerWidth <= 768;

                // Check if there are comments
                const hasComments = row.booking_comments && row.booking_comments.length > 0;

                if (isMobileView) {
                    return (
                        <div className="table-row">
                            <span className="label">Remarks</span>
                            <span className="data text-blue-600 cursor-pointer underline" onClick={() => openModal(row.booking_comments)}>
                                {hasComments ? 'All Remark Logs' : 'No Remarks'}
                            </span>
                        </div>
                    );
                } else {
                    return (
                        <span className="text-blue-600 cursor-pointer underline" onClick={() => openModal(row.booking_comments)}>
                            {hasComments ? 'All Remark Logs' : 'No Remarks'}
                        </span>
                    );
                }
            },
        },

        {
            accessor: 'details',
            title: 'Details',
            sortable: false,
            render: (row: any) => {
                const isMobileView = window.innerWidth <= 768;
                if (isMobileView) {
                    return (
                        <div className="table-row">
                            <span className="label">Details</span>
                            <span className="data">
                                {' '}
                                <button className="btn btn-primary details-button datatable-icon" onClick={() => handleDetail(row)}>
                                    Details
                                </button>
                            </span>
                        </div>
                    );
                } else {
                    return (
                        <button className="btn btn-primary details-button" onClick={() => handleDetail(row)}>
                            Details
                        </button>
                    ); // or return an empty string, or a different JSX element
                }
            },
        },
    ];

    const [selectedLogs, setSelectedLogs] = useState<any[]>([]);

    const openModal = (comments: any[]) => {
        setSelectedLogs(comments);
        setModal1(true);
    };

    const closeModal = () => {
        setModal1(false);
    };

    const fetchDownloadData = async (assessmentCodes: string): Promise<any> => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('from_date', assessmentCodes);

                const response = await fetch(`${API_BASE_URL}/water_bottles/getBookingReport`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const responseData = await response.json();

                return responseData.response.Bookings;
            }
        } catch (error) {
            throw error;
        }
    };

    const [buttonDisabled, setButtonDisabled] = useState(false); // State to manage button disabled state
    const handleDownloadClick = async () => {
        try {
            setButtonDisabled(true);
            const data = await fetchDownloadData(selectedAssessment);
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
        saveAs(blob, 'Water_Bottle_Booking_Report.xlsx');
    };
    return (
        <div className="p-4">
            {/* <LoadingOverlay visible={loading} overlayBlur={2} /> */}
            {loading && (
                <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white bg-opacity-70">
                    <div className=" theme loader mb-4">
                        <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                    </div>
                    {/* <p className="text-md theme-text font-semibold">Submitting your booking, please wait...</p> */}
                </div>
            )}

            {/* Assessment Code Tabs */}
            <ScrollArea>
                <div className="flex flex-wrap justify-center gap-1 border-b pb-2 mb-4">
                    {assessmentCodes.map((code) => (
                        <button
                            key={code}
                            onClick={() => handleAssessmentTabClick(code)}
                            className={`px-4 py-2 rounded-md font-semibold transition-transform duration-300 transform 
                ${selectedAssessment === code ? 'scale-110 button_color btn text-white tabs-color' : 'scale-90 button_color text-white hover:scale-95'}`}
                        >
                            {code}
                        </button>
                    ))}
                </div>
            </ScrollArea>

            {!loading && (
                <Tab.Group selectedIndex={selectedTabIndex} onChange={handleTabChange}>
                    <Tab.List className="mt-3 flex flex-wrap gap-0.5 font-bold  border-b border-white-light dark:border-[#191e3a]">
                        {bookingTypes.map(({ label }) => (
                            <Tab as={Fragment} key={label}>
                                {({ selected }) => (
                                    <button
                                        className={`relative font-bold text-xs  px-4 py-2 lg:p-3.5 lg:py-2 transition-all duration-300 ease-in-out 
                                                        ${selected
                                                ? 'tabs-color text-white shadow-md border-b-2 border-white dark:border-b-black'
                                                : 'border-b-2 border-transparent text-black dark:hover:text-white bg-gray-200 dark:hover:bg-[#191e3a] tabs-border'
                                            }`}
                                    >
                                        {label}
                                        {selected && <span className="absolute bottom-0 left-0 w-full h-[3px] theme_color transition-all duration-300"></span>}
                                    </button>
                                )}
                            </Tab>
                        ))}
                        {/* <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-2"> */}
                        <div className="ltr:ml-auto rtl:mr-auto">
                            <button className="btn btn-success button_color test2" onClick={() => handleDownloadClick()}>
                                Download&nbsp;Booking&nbsp;Report
                            </button>
                        </div>
                        {/* </div> */}
                    </Tab.List>

                    <Tab.Panels className="mt-4">
                        {bookingTypes.map(({ label, value }) => (
                            <Tab.Panel key={label}>
                                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 mt-2">
                                    <div className="ltr:ml-auto rtl:mr-auto">
                                        <input type="text" className="form-input shadow" placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                                    </div>
                                </div>
                                <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                                    <DataTable
                                        highlightOnHover
                                        className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                           border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                                        records={filteredBookings}
                                        columns={columns}
                                        totalRecords={filteredBookings.length}
                                        recordsPerPage={pageSize}
                                        page={page}
                                        onPageChange={(p) => setPage(p)}
                                        recordsPerPageOptions={PAGE_SIZES}
                                        onRecordsPerPageChange={setPageSize}
                                        sortStatus={sortStatus}
                                        onSortStatusChange={setSortStatus}
                                        minHeight={200}
                                        paginationText={({ from, to, totalRecords }) => `Showing ${from} to ${to} of ${totalRecords} entries`}
                                        noRecordsText={searchQuery ? 'No matching records found' : 'No records found'}
                                    />
                                </div>
                            </Tab.Panel>
                        ))}
                    </Tab.Panels>
                </Tab.Group>
            )}

            <div className="mb-5">
                <Transition appear show={modal1} as={Fragment}>
                    <Dialog as="div" open={modal1} onClose={() => setModal1(false)}>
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
                            <div className="flex min-h-screen items-start justify-center px-4">
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                            <div className="text-sm font-bold">Remark Log</div>
                                            <button type="button" className="text-white-dark hover:text-dark" onClick={() => setModal1(false)}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-5">
                                            <table className="w-full border">
                                                <thead>
                                                    <tr className="border-b">
                                                        <th className="mb-5 mr-5 text-xs">Status</th>
                                                        <th className="mb-5 mr-5 text-xs">Date</th>
                                                        <th className="mb-5 mr-5 text-xs">Comment</th>
                                                        <th className="mb-5 mr-5 text-xs">By</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {selectedLogs.length > 0 ? (
                                                        selectedLogs.map((log, index) => (
                                                            <tr key={index} className="border-b">
                                                                <td className="mb-5 mr-5 text-xs">{log.status || '-'}</td>
                                                                <td className="mb-5 mr-5 text-xs">{log.status_date}</td>
                                                                <td className="mb-5 mr-5 text-xs">{log.comment || '-'}</td>
                                                                <td className="mb-5 mr-5 text-xs">{log.comment_by}</td>
                                                            </tr>
                                                        ))
                                                    ) : (
                                                        <tr>
                                                            <td colSpan={4} className="p-2 text-center text-red-500">
                                                                No Logs Available
                                                            </td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                            <button className="mt-4 px-4 py-2 btn btn-primary" onClick={closeModal}>
                                                Close
                                            </button>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>
        </div>
    );
};

export default Admin_WaterBottle;
