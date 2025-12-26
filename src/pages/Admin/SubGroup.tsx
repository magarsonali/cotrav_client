import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../store';
import { setPageTitle } from '../../store/themeConfigSlice';
import IconBell from '../../components/Icon/IconBell';
import { useLocation, useNavigate } from 'react-router-dom';
import IconCode from '../../components/Icon/IconCode';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '../../components/Icon/IconX';
import IconLoader from '../../components/Icon/IconLoader';
import Swal from 'sweetalert2';
import { API_BASE_URL } from '../API';
import IconDownload from '../../components/Icon/IconDownload';
import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx';
import IconUsersGroup from '../../components/Icon/IconUsersGroup';
import useAuth from '../UseAuth';
import Select from 'react-select';

interface InputState {
    budget: string;
    group_id: string;
    subgroup_name: string;
    subgroup_auth_email: string;
    subgroup_auth_contact: string;
    approve_password: string;
    auth_name: string;
    approve_id: string;
}
interface RowData {
    [key: string]: string;
    subgroup_name: string;
    group_name: string;
    subgroup_auth_cid: string;
    subgroup_auth_name: string;
    subgroup_auth_email: string;
    subgroup_auth_contact: string;
}
interface Group {
    group_name: string;
    group_id: string;
}
const OrderSorting: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Sub group'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');
    const [modal1, setModal1] = useState(false);
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [filteredRecords, setFilteredRecords] = useState<RowData[]>([]);
    const [initialRecords, setInitialRecords] = useState<RowData[]>([]);
    const [recordsData, setRecordsData] = useState<RowData[]>([]);
    const [search, setSearch] = useState('');
    const [group_id, setGroupId] = useState('');
    const [subgroupName, setSubgroupName] = useState('');
    const budget = localStorage.getItem('spoc_budget');
    const access_token = localStorage.getItem('admin_access_token');
    const Admin_id = localStorage.getItem('admin_admin_id');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'reference_no', direction: 'asc' });
    const [errors, setErrors] = useState<Partial<InputState>>({});
    const isMobileView = window.innerWidth <= 768;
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
    const [inputValues, setInputValues] = useState({
        subgroup_auth_email: '',
        subgroup_auth_contact: '',
        approve_password: '',
        auth_name: '',
        approve_id: '',
        group_id: '',
        subgroup_name: '',
    });
    const [checkboxValues, setCheckboxValues] = useState({
        is_bus: false,
        is_train: false,
        is_flight: false,
        is_local: false,
        is_outstation: false,
        is_hotel: false,
        is_radio: false,
    });
    const handleInputChange = (field: keyof InputState, value: string) => {
        if (field === 'subgroup_auth_contact') {
            const numericValue = value.replace(/\D/g, ''); // Ensure numeric value only
            if (numericValue.length <= 10) {
                setInputValues({
                    ...inputValues,
                    [field]: numericValue,
                });
            }
            if (numericValue.length !== 10) {
                setErrors({
                    ...errors,
                    [field]: 'Contact number must be 10 digits long.',
                });
            } else {
                setErrors({
                    ...errors,
                    [field]: '',
                });
            }
        } else {
            setInputValues({
                ...inputValues,
                [field]: value,
            });
            setErrors({
                ...errors,
                [field]: '',
            });
        }
    };
    const handleCheckboxChange = (name: string, value: boolean) => {
        setCheckboxValues((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };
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

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/getAllSubgroups`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                setLoading(false); // Set loading state to false when data fetching is complete
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
            setLoading(false); // Ensure loading state is set to false in case of error
        }
    };
    useEffect(() => {
        // Fetch data from API
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            if (access_token) {
                // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // Fetch data from API

                const response = await fetch(`${API_BASE_URL}/getAllSubgroups`, {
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

                const data = responseData.response.Subgroups;

                const bookings = data;
                const groupIds = bookings.map((booking: InputState) => booking.group_id);
                // console.log(groupIds); // For debugging

                // console.log(bookings); // For debugging
                setGroupId(groupIds);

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
    //     const filteredData = initialRecords.filter((item) => {
    //         return Object.values(item).some((value) => value?.toString().toLowerCase().includes(search.toLowerCase()));
    //     });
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
            const lowerSearch = search.toLowerCase();

            data = data.filter((item) => Object.values(item).some((value) => value !== null && value !== undefined && value.toString().toLowerCase().includes(lowerSearch)));
        }

        if (sortStatus.columnAccessor) {
            data.sort((a, b) => {
                const aVal = a[sortStatus.columnAccessor];
                const bVal = b[sortStatus.columnAccessor];

                if (aVal === null || aVal === undefined) return 1;
                if (bVal === null || bVal === undefined) return -1;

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

    const validateForm = () => {
        const newErrors: Partial<InputState> = {};
        if (!inputValues.subgroup_name) newErrors.subgroup_name = 'Name is required';
        // if (!inputValues.auth_name) newErrors.auth_name = 'Approver Name is required';
        if (!inputValues.subgroup_auth_contact) newErrors.subgroup_auth_contact = 'Contact Number is required';
        if (!inputValues.subgroup_auth_email) newErrors.subgroup_auth_email = 'Email is required';
        if (!inputValues.auth_name) newErrors.auth_name = 'Approver Name is required';
        if (!inputValues.approve_password) newErrors.approve_password = 'Password is required';
        if (!inputValues.approve_id) newErrors.approve_id = 'Approver ID is required';
        if (!inputValues.group_id) newErrors.group_id = 'Group is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validateForm()) return;
        try {
            if (access_token && Admin_id) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('admin_id', Admin_id);
                formData.append('group_id', inputValues.group_id);
                formData.append('subgroup_name', inputValues.subgroup_name);
                formData.append('auth_name', inputValues.auth_name);
                formData.append('auth_cid', inputValues.approve_id);
                formData.append('auth_password', inputValues.approve_password); // Removed trailing space
                formData.append('auth_contact', inputValues.subgroup_auth_contact); // Removed trailing space
                formData.append('auth_email', inputValues.subgroup_auth_email); // Removed trailing space
                formData.append('is_outstation ', checkboxValues.is_outstation.toString());
                formData.append('is_bus', checkboxValues.is_bus.toString());
                formData.append('is_radio', checkboxValues.is_radio.toString());
                formData.append('is_local', checkboxValues.is_local.toString());
                formData.append('is_hotel', checkboxValues.is_hotel.toString());
                formData.append('is_train', checkboxValues.is_train.toString());
                formData.append('is_flight', checkboxValues.is_flight.toString());

                // console.log(formData.toString());

                const confirmation = await Swal.fire({
                    title: 'Add New Sub Group ',
                    // html: '<span style="color: green;">Are you sure you want to approve this hotel booking?</span>',
                    html: '<span style="color:green">Are you sure you want to add new sub group ?</span>',
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Add',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    const response = await fetch(`${API_BASE_URL}/addSubgroup`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });
                    const data = await response.json();
                    if (response.ok && data.success === '1') {
                        const message = data.response.message;
                        // console.log('Success Message:', message);
                        setModal1(false);
                        window.location.reload();
                        setInputValues({
                            subgroup_auth_email: '',
                            subgroup_auth_contact: '',
                            approve_password: '',
                            auth_name: '',
                            approve_id: '',
                            group_id: '',
                            subgroup_name: '',
                        });
                        setCheckboxValues({
                            is_bus: false,
                            is_train: false,
                            is_flight: false,
                            is_local: false,
                            is_outstation: false,
                            is_hotel: false,
                            is_radio: false,
                        });
                        navigate('/Admin/SubGroup', { state: { message } });
                    } else {
                        const message2 = data.error;
                        Swal.fire({
                            // icon: 'error',
                            title: 'Something Went Wrong',
                            customClass: 'sweet-alerts',
                            text: message2, // Your error message
                        });
                    }
                }
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
        }
    };

    const [group, SetGroup] = useState<Group[]>([]);
    useEffect(() => {
        // Fetch data from API
        fetchGroup();
    }, []);

    const fetchGroup = async () => {
        try {
            if (access_token) {
                // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // Fetch data from API

                const response = await fetch(`${API_BASE_URL}/getAllGroups`, {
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
                const data = responseData.response.Groups;
                SetGroup(data);
                // console.log(data);
            }
        } catch (error) {
            // console.error('Error fetching data');
        }
    };
    const location = useLocation();
    const [message, setMessage] = useState('');
    const [message2, setMessage2] = useState('');
    const [fadeOut, setFadeOut] = useState(false);

    useEffect(() => {
        if (location.state?.message) {
            setMessage(location.state.message);
            const fadeTimer = setTimeout(() => {
                setFadeOut(true);
                const removeMessageTimer = setTimeout(() => {
                    setMessage('');
                    setFadeOut(false);
                    navigate(location.pathname, { replace: true, state: {} });
                }, 1000);
                return () => clearTimeout(removeMessageTimer);
            }, 5000);
            return () => clearTimeout(fadeTimer);
        }
    }, [location.state, navigate]);

    useEffect(() => {
        if (location.state?.message2) {
            setMessage2(location.state.message2);
            const fadeTimer = setTimeout(() => {
                setFadeOut(true);
                const removeMessageTimer = setTimeout(() => {
                    setMessage2('');
                    setFadeOut(false);
                    navigate(location.pathname, { replace: true, state: {} });
                }, 1000);
                return () => clearTimeout(removeMessageTimer);
            }, 5000);
            return () => clearTimeout(fadeTimer);
        }
    }, [location.state, navigate]);
    const fetchDownloadData = async (): Promise<any> => {
        try {
            if (access_token) {
                // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // Fetch data from API

                const response = await fetch(`${API_BASE_URL}/getAllSubgroups`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const responseData = await response.json();
                //   console.log(responseData);
                return responseData.response.Subgroups; // Return the AssCodes array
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
        saveAs(blob, 'SubGroup.xlsx');
    };
    const handleModal = async () => {
        setModal1(false);
        setInputValues({
            subgroup_auth_email: '',
            subgroup_auth_contact: '',
            approve_password: '',
            auth_name: '',
            approve_id: '',
            group_id: '',
            subgroup_name: '',
        });
        setCheckboxValues({
            is_bus: false,
            is_train: false,
            is_flight: false,
            is_local: false,
            is_outstation: false,
            is_hotel: false,
            is_radio: false,
        });
    };
    return (
        <div>
            <div className="mb-5">
                <Transition appear show={modal1} as={Fragment}>
                    <Dialog as="div" open={modal1} onClose={() => setModal1(true)}>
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
                                            <div className="text-sm font-bold">Add New Sub Group</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={handleModal}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-5 ml-3 ">
                                            <form className="space-y-3 ">
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Sub Group Name<span className="text-red-500">*</span>
                                                    </label>

                                                    <input
                                                        id="horizontalName"
                                                        type="text"
                                                        placeholder="Sub Group Name "
                                                        className="form-input    "
                                                        value={inputValues.subgroup_name}
                                                        onChange={(e) => handleInputChange('subgroup_name', e.target.value)}
                                                    />
                                                </div>
                                                {errors.subgroup_name && <div className="error sm:pl-[calc(27%+0.5rem)]  sm:text-sm mt-1">{errors.subgroup_name}</div>}

                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Approver Name<span className="text-red-500">*</span>
                                                    </label>

                                                    <input
                                                        id="horizontalName"
                                                        type="text"
                                                        placeholder="Approver Name"
                                                        className="form-input "
                                                        value={inputValues.auth_name}
                                                        onChange={(e) => handleInputChange('auth_name', e.target.value)}
                                                    />
                                                </div>
                                                {errors.auth_name && <div className="error sm:pl-[calc(27%+0.5rem)]  sm:text-sm mt-1 ">{errors.auth_name}</div>}
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Approver Email<span className="text-red-500">*</span>
                                                    </label>

                                                    <input
                                                        id="horizontalName"
                                                        type="text"
                                                        placeholder="Approver Email"
                                                        className="form-input"
                                                        value={inputValues.subgroup_auth_email}
                                                        onChange={(e) => handleInputChange('subgroup_auth_email', e.target.value)}
                                                    />
                                                </div>
                                                {errors.subgroup_auth_email && <div className="error sm:pl-[calc(27%+0.5rem)]  sm:text-sm mt-1 ">{errors.subgroup_auth_email}</div>}
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Group<span className="text-red-500">*</span>
                                                    </label>

                                                    {/* <div className="w-full sm:w-3/4"> */}
                                                    <Select
                                                        id="ctnSelect1"
                                                        options={group.map((Group) => ({
                                                            value: Group.group_id,
                                                            label: Group.group_name,
                                                        }))}
                                                        value={
                                                            inputValues.group_id
                                                                ? {
                                                                    value: inputValues.group_id,
                                                                    label: group.find((g) => g.group_id === inputValues.group_id)?.group_name || '',
                                                                }
                                                                : null
                                                        }
                                                        onChange={(selected: any) => handleInputChange('group_id', selected?.value || '')}
                                                        placeholder="--Select--"
                                                        isSearchable
                                                        className="Select input"
                                                    />
                                                    {/* </div> */}
                                                </div>
                                                {errors.group_id && <div className="error sm:pl-[calc(27%+0.5rem)]  sm:text-sm mt-1">{errors.group_id}</div>}
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Group Approver Contact No<span className="text-red-500">*</span>
                                                    </label>

                                                    <input
                                                        id="horizontalName"
                                                        type="text"
                                                        placeholder="Group Approver Contact Number"
                                                        className="form-input"
                                                        value={inputValues.subgroup_auth_contact}
                                                        onChange={(e) => handleInputChange('subgroup_auth_contact', e.target.value)}
                                                    // onChange={(e) => handleInputChange('group_auth_contact', e.target.value)}
                                                    // className="form-input"
                                                    />
                                                </div>
                                                {errors.subgroup_auth_contact && <div className="error sm:pl-[calc(27%+0.5rem)]  sm:text-sm mt-1">{errors.subgroup_auth_contact}</div>}

                                                <div className="flex flex-row items-center w-full gap-2 sm:gap-4">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Approver Password<span className="text-red-500">*</span>
                                                    </label>

                                                    <input
                                                        id="horizontalName"
                                                        type="text"
                                                        placeholder="Approver Password"
                                                        className="form-input "
                                                        value={inputValues.approve_password}
                                                        onChange={(e) => handleInputChange('approve_password', e.target.value)}
                                                    />
                                                </div>
                                                {errors.approve_password && <div className="error sm:pl-[calc(27%+0.5rem)]  sm:text-sm mt-1">{errors.approve_password}</div>}

                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Approver Empolyee ID<span className="text-red-500">*</span>
                                                    </label>

                                                    <input
                                                        id="horizontalName"
                                                        type="text"
                                                        placeholder="Empolyee ID Of Approver"
                                                        className="form-input"
                                                        value={inputValues.approve_id}
                                                        onChange={(e) => handleInputChange('approve_id', e.target.value)}
                                                    />
                                                </div>
                                                {errors.approve_id && <div className="error sm:pl-[calc(27%+0.5rem)]  sm:text-sm mt-1 ">{errors.approve_id}</div>}

                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Tour Type<span className="text-red-500">*</span>
                                                    </label>
                                                    <div className="Row ml-4">
                                                        <div className="grid  grid-cols-4 ">
                                                            <div>
                                                                <label className="inline-flex ml-2">
                                                                    <input
                                                                        type="checkbox"
                                                                        className="form-checkbox w-3 h-3"
                                                                        checked={checkboxValues.is_local}
                                                                        onChange={(e) => handleCheckboxChange('is_local', e.target.checked)}
                                                                    />
                                                                    <span className="test2">Local</span>
                                                                </label>

                                                                <label className="inline-flex ml-2 ">
                                                                    <input
                                                                        type="checkbox"
                                                                        className="form-checkbox w-3 h-3"
                                                                        checked={checkboxValues.is_outstation}
                                                                        onChange={(e) => handleCheckboxChange('is_outstation', e.target.checked)}
                                                                    />
                                                                    <span className="test2">Outstation</span>
                                                                </label>
                                                            </div>
                                                            <div>
                                                                <label className="inline-flex ml-2 ">
                                                                    <input
                                                                        type="checkbox"
                                                                        className="form-checkbox w-3 h-3"
                                                                        checked={checkboxValues.is_bus}
                                                                        onChange={(e) => handleCheckboxChange('is_bus', e.target.checked)}
                                                                    />
                                                                    <span className="test2">Bus</span>
                                                                </label>
                                                                <br />
                                                                <label className="inline-flex ml-2 ">
                                                                    <input
                                                                        type="checkbox"
                                                                        className="form-checkbox w-3 h-3"
                                                                        checked={checkboxValues.is_train}
                                                                        onChange={(e) => handleCheckboxChange('is_train', e.target.checked)}
                                                                    />
                                                                    <span className="test2">Train</span>
                                                                </label>
                                                            </div>
                                                            <div>
                                                                <label className="inline-flex ml-2 ">
                                                                    <input
                                                                        type="checkbox"
                                                                        className="form-checkbox w-3 h-3"
                                                                        checked={checkboxValues.is_flight}
                                                                        onChange={(e) => handleCheckboxChange('is_flight', e.target.checked)}
                                                                    />
                                                                    <span className="test2">Flight</span>
                                                                </label>
                                                                <br />
                                                                <label className="inline-flex ml-2 ">
                                                                    <input
                                                                        type="checkbox"
                                                                        className="form-checkbox w-3 h-3"
                                                                        checked={checkboxValues.is_radio}
                                                                        onChange={(e) => handleCheckboxChange('is_radio', e.target.checked)}
                                                                    />
                                                                    <span className="test2">Radio</span>
                                                                </label>
                                                            </div>
                                                            <div>
                                                                <label className="inline-flex ml-2 ">
                                                                    <input
                                                                        type="checkbox"
                                                                        className="form-checkbox w-3 h-3"
                                                                        checked={checkboxValues.is_hotel}
                                                                        onChange={(e) => handleCheckboxChange('is_hotel', e.target.checked)}
                                                                    />
                                                                    <span className="test2">Hotel</span>
                                                                </label>
                                                                <br />
                                                                {/* <label className="inline-flex ml-2 ">
                                                                <input
                                                                    type="checkbox"
                                                                    className="form-checkbox w-3 h-3"
                                                                    checked={checkboxValues.is_hotel}
                                                                    onChange={(e) => handleCheckboxChange('is_hotel', e.target.checked)}
                                                                />
                                                                <span className="test2">Radio</span>
                                                            </label> */}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </form>
                                            <div className="mt-8 flex items-center  justify-end">
                                                <button type="button" className="btn btn-danger danger test2" onClick={handleModal}>
                                                    close
                                                </button>
                                                <button type="button" className="btn btn-primary button_color test2  ltr:ml-4 rtl:mr-4" onClick={handleSubmit}>
                                                    Add Sub Group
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
            {/* {loading ? ( // Display loader if loading state is true
                <div className="loader custom-loader item-center justify-center">
                    <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                </div>
            ) : ( */}
            <div className="panel mt-6">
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
                <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                    <h5 className="font-semibold text-sm dark:text-white-light flex">
                        <IconUsersGroup className="w-10 h-5 px-1" />
                        Sub Group
                    </h5>
                    <div className="ltr:ml-auto rtl:mr-auto flex gap-2 grid lg:grid-cols-3">
                        <div>
                            <button className="btn btn-success  button_color test2 mr-2" onClick={handleDownloadClick} disabled={buttonDisabled}>
                                Download&nbsp;SubGroup&nbsp;List
                            </button>
                        </div>
                        <div>
                            <button className="btn btn-success btn-sm mr-2 button_color" onClick={() => setModal1(true)}>
                                &nbsp; Add&nbsp;New&nbsp;Sub&nbsp;Group&nbsp; &nbsp;
                            </button>
                        </div>
                        <input type="text" className="form-input shadow" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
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
                                    accessor: 'subgroup_name',
                                    title: 'Sub Group Name',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Sub Group Name</span>
                                                    <span className="data">{row.subgroup_name}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.subgroup_name;
                                        }
                                    },
                                },
                                {
                                    accessor: 'group_name',
                                    title: 'Group Name',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Group Name</span>
                                                    <span className="data">{row.group_name}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.group_name;
                                        }
                                    },
                                },
                                {
                                    accessor: 'subgroup_auth_cid',
                                    title: 'Sub Group Auth Employee ID',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Sub Group Auth Employee ID</span>
                                                    <span className="data">{row.subgroup_auth_cid}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.subgroup_auth_cid; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'subgroup_auth_name',
                                    title: 'Sub Group Auth Name',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Sub Group Auth Name</span>
                                                    <span className="data">{row.subgroup_auth_name}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.subgroup_auth_name; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'subgroup_auth_email',
                                    title: 'Sub Group Auth Email',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Sub Group Auth Email</span>
                                                    <span className="data">{row.subgroup_auth_email}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.subgroup_auth_email; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'subgroup_auth_contact',
                                    title: 'Sub Group Auth Contact',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Sub Group Auth Contact</span>
                                                    <span className="data">{row.subgroup_auth_contact}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.subgroup_auth_contact; // or return an empty string, or a different JSX element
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

export default OrderSorting;
