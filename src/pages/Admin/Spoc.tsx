import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../store';
import { setPageTitle } from '../../store/themeConfigSlice';
import IconBell from '../../components/Icon/IconBell';
import { useLocation, useNavigate } from 'react-router-dom';
import IconCode from '../../components/Icon/IconCode';
import IconEdit from '../../components/Icon/IconEdit';
import IconPencil from '../../components/Icon/IconPencil';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '../../components/Icon/IconX';
import IconHome from '../../components/Icon/IconHome';
import IconLoader from '../../components/Icon/IconLoader';
import Swal from 'sweetalert2';
import { API_BASE_URL } from '../../pages/API';
import IconDownload from '../../components/Icon/IconDownload';
import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx';
import IconUser from '../../components/Icon/IconUser';
import useAuth from '../UseAuth';
import { colors } from 'react-select/dist/declarations/src/theme';
import Select from 'react-select';
interface InputState {
    group_id: string;
    subgroup_id: string;
    user_cid: string;
    user_name: string;
    user_contact: string;
    email: string;
    username: string;
    status: string;
    employee_id: string;
    gender: string;
    user_id: string;
    subgroup_name: string;
    group_id2: string;
    subgroup_id2: string;
    user_cid2: string;
    user_name2: string;
    user_contact2: string;
    email2: string;
    username2: string;
    status2: string;
    date_of_birth: string;
}
interface RowData {
    [key: string]: string;
    user_cid: string;
    user_name: string;
    email: string;
    user_contact: string;
    subgroup_name: string;
    group_name: string;
    user_id: string;
    date_of_birth: string;
}
interface SubGroup {
    subgroup_name: string;
    group_id: number;
}
interface EmployeeId {
    user_cid: string;
    user_name: string;
}
const OrderSorting: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Spoc'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

    const [showPopup, setShowPopup] = useState<boolean>(false);

    const [modal1, setModal1] = useState(false);
    const [modal2, setModal2] = useState(false);
    // const [modal3, setModal3] = useState(false);
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
                const [filteredRecords, setFilteredRecords] = useState<RowData[]>([]);
    const [initialRecords, setInitialRecords] = useState<RowData[]>([]);
    const [recordsData, setRecordsData] = useState<RowData[]>([]);
    const [search, setSearch] = useState('');
    const [grouId, setGroupId] = useState('');
    const [subgroupId, setSubgroupId] = useState('');
    const [employeeId, setEmployeeId] = useState<EmployeeId[]>([]);
    const [subgroup, setSubgroup] = useState<SubGroup[]>([]);
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'reference_no', direction: 'asc' });
    const access_token = localStorage.getItem('admin_access_token');
    const [errors, setErrors] = useState<Partial<InputState>>({});
    const currentRole = localStorage.getItem('currentRole');
    const Admin_id = localStorage.getItem(`${currentRole}_admin_id`) || '';
    const has_reporting_manager = localStorage.getItem(`${currentRole}_has_reporting_manager`) || '';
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
    const [activeTab, setActiveTab] = useState<any>(1);
    const [activeTab1, setActiveTab1] = useState<any>(1);
    // const [activeTab2, setActiveTab2] = useState<any>(1);
    const [activeTab3, setActiveTab3] = useState<any>(1);
    const [activeTab2, setActiveTab2] = useState<any>(1);
    const isMobileView = window.innerWidth <= 768;
    const [inputValues, setInputValues] = useState({
        user_name: '',
        group_id: '',
        subgroup_id: '',
        username: '',
        user_cid: '',
        email: '',
        user_contact: '',
        status: '',
        user_id: '',
        gender: '',
        subgroup_name: '',
        date_of_birth: '',
    });
    const [checkboxValues, setCheckboxValues] = useState({
        is_bus: false,
        is_train: false,
        is_flight: false,
        is_local: false,
        is_outstation: false,
        is_hotel: false,
        is_radio: false,
        is_meal: false,
        is_frro: false,
    });
    const handleEditClick = (rowData: any) => {
        setInputValues({
            user_name: rowData.user_name,
            group_id: rowData.group_id,
            subgroup_id: rowData.subgroup_id,
            username: rowData.username,
            user_cid: rowData.user_cid,
            email: rowData.email,
            user_contact: rowData.user_contact,
            status: rowData.status,
            user_id: rowData.id,
            gender: rowData.gender,
            date_of_birth: rowData.date_of_birth,
            subgroup_name: rowData.subgroup_name,
        });
        setCheckboxValues({
            is_bus: rowData.is_bus == true,
            is_train: rowData.is_train == true,
            is_flight: rowData.is_flight == true,
            is_local: rowData.is_local == true,
            is_outstation: rowData.is_outstation == true,
            is_hotel: rowData.is_hotel == true,
            is_radio: rowData.is_radio == true,
            is_meal: rowData.is_meal == true,
            is_frro: rowData.is_frro == true,
        });
        setModal1(true);
    };
    const handleInputChange = (field: keyof InputState, value: string) => {
        if (field === 'user_contact') {
            const numericValue = value.replace(/\D/g, '');
            if (numericValue.length <= 10) {
                setInputValues({
                    ...inputValues,
                    [field]: numericValue,
                });
            }
        } else {
            setInputValues({
                ...inputValues,
                [field]: value,
            });
        }
        setErrors({
            ...errors,
            [field]: '',
        });
    };

    const handleCheckboxChange = (name: string, value: boolean) => {
        setCheckboxValues((prevState) => ({
            ...prevState,
            [name]: value ? 1 : 0,
        }));
    };

    const [loading, setLoading] = useState(true); // State to track loading

    useEffect(() => {
        // Fetch data from API
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // Fetch data from API

                const response = await fetch(`${API_BASE_URL}/getAllSpocs`, {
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

                const data = responseData.response.Employees;
                const bookings = data;
                const employees = bookings.map((booking: InputState) => ({
                    user_cid: booking.user_cid,
                }));
                // console.log(data);
                setEmployeeId(employees);
                if (Array.isArray(bookings)) {
                    setInitialRecords(bookings);
                    setRecordsData(bookings.slice(0, pageSize));
                } else {
                    // console.error('Error: Response data is not an array');
                }
                setLoading(false);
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
        
                data = data.filter((item) =>
                    Object.values(item).some((value) =>
                        value !== null && value !== undefined && value.toString().toLowerCase().includes(lowerSearch)
                    )
                );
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
    useEffect(() => {
        fetchsubgroup();
    }, []);
    const fetchsubgroup = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/getAllSubgroups`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const responseData = await response.json();
                const subgroup = responseData.response.Subgroups;

                setSubgroup(subgroup);
                const bookings = subgroup;
                const groupId = bookings.map((booking: InputState) => booking.group_id);
                setGroupId(groupId);
                const subgroupId = bookings.map((booking: InputState) => booking.subgroup_id);
                // console.log(subgroupId);

                setSubgroupId(subgroupId);
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
            setLoading(false);
        }
    };

    const validateForm = () => {
        const newErrors: Partial<InputState> = {};
        if (!inputValues.user_id) newErrors.user_id = 'Employee ID is required';
        if (!inputValues.user_name) newErrors.user_name = 'Employee Name is required';
        if (!inputValues.user_contact) newErrors.user_contact = 'Contact Number is required';

        if (!inputValues.status) newErrors.status = 'Status is required';
        if (!inputValues.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(inputValues.email)) {
            newErrors.email = 'Email is invalid';
        }

        // if (!inputValues.username) newErrors.username = 'Username is required';
        // } else if (!/\S+@\S+\.\S+/.test(inputValues.username)) {
        //     newErrors.username = 'Username is invalid';
        // }

        if (!inputValues.gender) newErrors.gender = 'Gender is required';
        if (!inputValues.user_cid) newErrors.user_cid = 'ID is required';
        if (!inputValues.group_id) newErrors.group_id = 'subgroup is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validateForm()) return;
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('group_id', inputValues.email);
                formData.append('subgroup_id', subgroupId);
                // formData.append('user_id', subgroupId);
                formData.append('user_cid', inputValues.user_cid);
                formData.append('username', inputValues.email);
                formData.append('user_name', inputValues.user_name);
                formData.append('email', inputValues.email);
                formData.append('status', inputValues.status);
                formData.append('user_contact', inputValues.user_contact);
                formData.append('is_outstation ', checkboxValues.is_outstation.toString());
                formData.append('is_bus', checkboxValues.is_bus.toString());
                formData.append('is_flight', checkboxValues.is_flight.toString());
                formData.append('is_hotel', checkboxValues.is_hotel.toString());
                formData.append('is_local', checkboxValues.is_local.toString());
                formData.append('is_train', checkboxValues.is_train.toString());
                formData.append('is_radio', checkboxValues.is_radio.toString());
                // console.log('Request Body:', formData.toString());

                const confirmation = await Swal.fire({
                    title: 'Add New Spoc ',
                    // html: '<span style="color: green;">Are you sure you want to approve this hotel booking?</span>',
                    html: '<span style="color:green">Are you sure you want to add new spoc ?</span>',
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Add',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    const response = await fetch(`${API_BASE_URL}/addSpoc`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData,
                    });

                    const data = await response.json();
                    // console.log('Response:', response);
                    // console.log('Data:', data);

                    if (response.ok && data.success === '1') {
                        const message = data.response.message; // Corrected access to the success message
                        // console.log('Success Message:', message);
                        setModal2(false);
                        window.location.reload();
                        setInputValues({
                            user_name: '',
                            group_id: '',
                            subgroup_id: '',
                            username: '',
                            user_cid: '',
                            email: '',
                            user_contact: '',
                            status: '',
                            user_id: '',
                            gender: '',
                            subgroup_name: '',
                            date_of_birth: '',
                        });
                        setCheckboxValues({
                            is_bus: false,
                            is_train: false,
                            is_flight: false,
                            is_local: false,
                            is_outstation: false,
                            is_hotel: false,
                            is_radio: false,
                            is_meal: false,
                            is_frro: false,
                        });
                        navigate('/Admin/Spoc', { state: { message } });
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
            setLoading(false);
        }
    };
    const updateTableData = (usercid: any, updatedValues: any) => {
        // Update the recordsData state
        const updatedRecords = recordsData.map((record) => {
            if (record.user_cid === usercid || record.id === usercid) {
                return {
                    ...record,
                    user_name: updatedValues.user_name,
                    user_contact: updatedValues.user_contact,
                    email: updatedValues.email,
                    status: updatedValues.status,
                    user_cid: updatedValues.user_cid,
                    // is_active: updatedValues.status,
                    // Add other fields as needed
                };
            }
            return record;
        });

        // Update the state that holds your records
        setRecordsData(updatedRecords);

        // Also update initialRecords if you're using it for filtering/sorting
        const updatedInitialRecords = initialRecords.map((record) => {
            if (record.user_cid === usercid || record.id === usercid) {
                return {
                    ...record,
                    user_name: updatedValues.user_name,
                    user_contact: updatedValues.user_contact,
                    email: updatedValues.email,
                    status: updatedValues.status,
                    user_cid: updatedValues.user_cid,
                };
            }
            return record;
        });

        setInitialRecords(updatedInitialRecords);
    };
    useEffect(() => {
        // Load any saved updates from localStorage when component mounts
        const loadSavedUpdates = () => {
            const savedUpdates = [];

            // Loop through all localStorage keys
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && key.startsWith('updatedAssessment_')) {
                    const savedData = localStorage.getItem(key);
                    if (savedData) {
                        savedUpdates.push(JSON.parse(savedData));
                    }
                }
            }

            // Apply the saved updates to your data
            if (savedUpdates.length > 0) {
                let updatedRecords = [...recordsData];
                let updatedInitialRecords = [...initialRecords];

                savedUpdates.forEach((update) => {
                    updatedRecords = updatedRecords.map((record) => (record.user_cid === update.user_cid || record.id === update.user_cid ? { ...record, ...update } : record));

                    updatedInitialRecords = updatedInitialRecords.map((record) => (record.user_cid === update.user_cid || record.id === update.user_cid ? { ...record, ...update } : record));
                });

                setRecordsData(updatedRecords);
                setInitialRecords(updatedInitialRecords);
            }
        };

        loadSavedUpdates();
    }, []); // Empty dependency array means this runs once on mount
    const handleEdit = async (event: any) => {
        event.preventDefault();
        try {
            if (access_token && subgroupId && grouId) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // formData.append('group_id', grouId);
                // formData.append('subgroup_id', subgroupId);
                formData.append('date_of_birth', inputValues.date_of_birth);
                formData.append('user_id', inputValues.user_id);
                formData.append('user_cid', inputValues.user_cid);
                formData.append('user_name', inputValues.user_name);
                formData.append('email', inputValues.email);
                formData.append('user_contact', inputValues.user_contact);
                formData.append('status', inputValues.status);
                formData.append('is_radio', checkboxValues.is_radio ? '1' : '0');
                formData.append('is_outstation', checkboxValues.is_outstation ? '1' : '0');
                formData.append('is_bus', checkboxValues.is_bus ? '1' : '0');
                formData.append('is_flight', checkboxValues.is_flight ? '1' : '0');
                formData.append('is_hotel', checkboxValues.is_hotel ? '1' : '0');
                formData.append('is_local', checkboxValues.is_local ? '1' : '0');
                formData.append('is_train', checkboxValues.is_train ? '1' : '0');
                formData.append('is_meal', checkboxValues.is_meal ? '1' : '0');
                formData.append('is_frro', checkboxValues.is_frro ? '1' : '0');
                // console.log('Request Body:', formData.toString());
                const confirmation = await Swal.fire({
                    title: 'Edit Spoc Details',
                    html: '<span style="color: green;">Are you sure you want to edit spoc details ?</span>',
                    // text: '',
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Edit',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    const confirmation = await Swal.fire({
                        title: ' Please re-login to the portal',
                        confirmButtonColor: '#008000',
                        confirmButtonText: 'ok',
                        customClass: 'sweet-alerts',
                    });
                    if (confirmation.isConfirmed) {
                        const response = await fetch(`${API_BASE_URL}/editSpoc`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: formData,
                        });
                        const data = await response.json();
                        // console.log('Response:', response);
                        // console.log('Data:', data);

                        // if (response.ok && data.success === '1') {
                        //     const message = data.response.message; // Corrected access to the success message
                        //     // console.log('Success Message:', message);
                        //     setModal1(false);
                        //     window.location.reload();
                        //     setInputValues({
                        //         user_name: '',
                        //         group_id: '',
                        //         subgroup_id: '',
                        //         username: '',
                        //         user_cid: '',
                        //         email: '',
                        //         user_contact: '',
                        //         status: '',
                        //         user_id: '',
                        //         gender: '',
                        //         subgroup_name: '',
                        //         date_of_birth: '',
                        //     });
                        //     setCheckboxValues({
                        //         is_bus: false,
                        //         is_train: false,
                        //         is_flight: false,
                        //         is_local: false,
                        //         is_outstation: false,
                        //         is_hotel: false,
                        //         is_radio: false,
                        //         is_meal: false,
                        //         is_frro: false,
                        //     });
                        //     navigate('/Admin/Spoc', { state: { message } });
                        // } else {
                        //     const message2 = data.error;
                        //     Swal.fire({
                        //         // icon: 'error',
                        //         title: 'Something Went Wrong',
                        //         customClass: 'sweet-alerts',
                        //         text: message2, // Your error message
                        //     });
                        // }
                        if (response.ok && data.success === '1') {
                            const message = data.response.message;
                            setInputValues({
                                user_name: '',
                                group_id: '',
                                subgroup_id: '',
                                username: '',
                                user_cid: '',
                                email: '',
                                user_contact: '',
                                status: '',
                                user_id: '',
                                gender: '',
                                subgroup_name: '',
                                date_of_birth: '',
                            });
                            setCheckboxValues({
                                is_bus: false,
                                is_train: false,
                                is_flight: false,
                                is_local: false,
                                is_outstation: false,
                                is_hotel: false,
                                is_radio: false,
                                is_meal: false,
                                is_frro: false,
                            });
                            // Save to localStorage
                            const updatedData = {
                                ...inputValues,
                                updatedAt: new Date().toISOString(),
                            };
                            localStorage.setItem(`updatedAssessment_${inputValues.user_cid}`, JSON.stringify(updatedData));

                            // Update the records data without reloading
                            updateTableData(inputValues.user_cid, inputValues);

                            setModal1(false);

                            Swal.fire({
                                title: 'Success!',
                                text: 'Spoc Details updated successfully!',
                                icon: 'success',
                                customClass: 'sweet-alerts',
                            });
                        } else {
                            const message2 = data.error;
                            setModal1(false);
                            Swal.fire({
                                title: 'Something Went Wrong',
                                customClass: 'sweet-alerts',
                                text: message2,
                            });
                        }
                    }
                }
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
            setLoading(false);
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
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // Fetch data from API

                const response = await fetch(`${API_BASE_URL}/getAllSpocs`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const responseData = await response.json();
                // console.log(responseData);
                return responseData.response.Employees; // Return the AssCodes array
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
            // console.log('Fetched data:', data);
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
        saveAs(blob, 'User_list.xlsx');
    };
    const handleModel = async () => {
        setModal1(false);
        setModal2(false);
        // setModal3(false);
        setInputValues({
            user_name: '',
            group_id: '',
            subgroup_id: '',
            username: '',
            user_cid: '',
            email: '',
            user_contact: '',
            status: '',
            user_id: '',
            gender: '',
            subgroup_name: '',
            date_of_birth: '',
        });
        setCheckboxValues({
            is_bus: false,
            is_train: false,
            is_flight: false,
            is_local: false,
            is_outstation: false,
            is_hotel: false,
            is_radio: false,
            is_meal: false,
            is_frro: false,
        });
    };
    return (
        <div>
            <div className="mb-5">
                <Transition appear show={modal2} as={Fragment}>
                    <Dialog as="div" open={modal2} onClose={() => setModal2(true)}>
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
                        <div className="fixed inset-0 bg-[black]/60 z-[999] overflow-y-auto">
                            <div className="flex items-start justify-center min-h-screen px-4">
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel as="div" className="panel border-0 p-0 rounded-lg overflow-hidden my-8 w-full max-w-lg text-black dark:text-white-dark">
                                        <div className="flex bg-[#fbfbfb] dark:bg-[#121c2c] items-center justify-between px-5 py-3">
                                            <div className="text-sm font-bold">Add New Spoc</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={handleModel}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="mb-5">
                                            <div className=" w-full">
                                                <ul className="mb-5 grid grid-cols-2 text-center">
                                                    <li>
                                                        <div
                                                            className={`${activeTab2 === 1 ? '!bg-primary text-white' : ''}
                                            flex items-center justify-center rounded-full bg-[#f3f2ee] p-0.5 dark:bg-[#1b2e4b]`}
                                                            onClick={() => setActiveTab(1)}
                                                        ></div>
                                                    </li>

                                                    <li>
                                                        <div
                                                            className={`${activeTab === 2 ? '!bg-primary text-white' : ''}  bg-[#f3f2ee] p-0.5 ml-0.5 dark:bg-[#1b2e4b]`}
                                                            onClick={() => setActiveTab(2)}
                                                        ></div>
                                                    </li>
                                                </ul>

                                                <div>
                                                    {activeTab === 1 && (
                                                        <div className="p-5 ml-3">
                                                            <form className="space-y-3">
                                                                <div className="flex flex-row items-center w-full gap-4">
                                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        Empolyee ID<span className="text-red-500">*</span>
                                                                    </label>
                                                                    <div className="w-full sm:w-3/4">
                                                                        <input
                                                                            id="horizontalEmail"
                                                                            type="text"
                                                                            placeholder="Employee id"
                                                                            className="form-input"
                                                                            value={inputValues.user_id}
                                                                            onChange={(e) => handleInputChange('user_id', e.target.value)}
                                                                        />
                                                                        {errors.user_id && <div className="error sm:pl-[calc(%+0.5rem)]  sm:text-sm mt-1">{errors.user_id}</div>}
                                                                    </div>
                                                                </div>

                                                                <div className="flex flex-row items-center w-full gap-8 sm:gap-4">
                                                                    <label htmlFor="horizontalEmail" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        Name<span className="text-red-500">*</span>
                                                                    </label>
                                                                    <div className="w-full sm:w-3/4">
                                                                        <input
                                                                            id="horizontalName"
                                                                            type="text"
                                                                            placeholder="Name"
                                                                            className="form-input"
                                                                            value={inputValues.user_name}
                                                                            onChange={(e) => handleInputChange('user_name', e.target.value)}
                                                                        />
                                                                        {errors.user_name && <div className="error sm:pl-[calc(%+0.5rem)]  sm:text-sm mt-1 ">{errors.user_name}</div>}
                                                                    </div>
                                                                </div>

                                                                <div className="flex flex-row items-center w-full gap-8 sm:gap-4">
                                                                    <label htmlFor="horizontalEmail" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        Email<span className="text-red-500">*</span>
                                                                    </label>
                                                                    <div className="w-full sm:w-3/4">
                                                                        <input
                                                                            id="horizontalEmail"
                                                                            type="email"
                                                                            placeholder="Email"
                                                                            className="form-input"
                                                                            value={inputValues.email}
                                                                            onChange={(e) => handleInputChange('email', e.target.value)}
                                                                            required
                                                                        />
                                                                        {errors.email && <div className="error sm:pl-[calc(%+0.5rem)]  sm:text-sm mt-1 ">{errors.email}</div>}
                                                                    </div>
                                                                </div>

                                                                {/* <div className="flex flex-row items-center w-full gap-1 sm:gap-4">
                                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        UserName<span className='text-red-500'>*</span>
                                                                    </label>
                                                                    <div className="w-full sm:w-3/4">
                                                                        <input
                                                                            id="horizontalUserName"
                                                                            type="email"
                                                                            placeholder="Username for Login"
                                                                            className="form-input"
                                                                            value={inputValues.username}
                                                                            onChange={(e) => handleInputChange('username', e.target.value)}
                                                                            required
                                                                        />
                                                                        {errors.username && <div className="error sm:pl-[calc(%+0.5rem)]  sm:text-sm mt-1">{errors.username}</div>}
                                                                    </div>
                                                                </div> */}

                                                                <div className="flex flex-row items-center w-full gap-4">
                                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        Contact Number<span className="text-red-500">*</span>
                                                                    </label>
                                                                    <div className="w-full sm:w-3/4">
                                                                        <input
                                                                            id="horizontalContact"
                                                                            type="text"
                                                                            placeholder="Contact Number"
                                                                            className="form-input"
                                                                            value={inputValues.user_contact}
                                                                            onKeyUp={(e) => {
                                                                                if (!/^\d*$/.test(e.currentTarget.value)) {
                                                                                    e.currentTarget.value = e.currentTarget.value.replace(/\D/g, '');
                                                                                }
                                                                            }}
                                                                            onChange={(e) => handleInputChange('user_contact', e.target.value)}
                                                                        />
                                                                        {errors.user_contact && <div className="error sm:pl-[calc(%+0.5rem)]  sm:text-sm mt-1">{errors.user_contact}</div>}
                                                                    </div>
                                                                </div>
                                                            </form>
                                                        </div>
                                                    )}
                                                    {activeTab === 2 && (
                                                        <div className="p-5 ml-3">
                                                            <form className="space-y-3">
                                                                <div className="flex flex-row items-center w-full gap-4">
                                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        Gender<span className="text-red-500">*</span>
                                                                    </label>
                                                                    <div className="w-full sm:w-3/4">
                                                                        <select
                                                                            id="ctnSelect1"
                                                                            className="form-select"
                                                                            value={inputValues.gender}
                                                                            onChange={(e) => handleInputChange('gender', e.target.value)}
                                                                            required
                                                                        >
                                                                            <option>--Select--</option>
                                                                            <option value="Male">Male</option>
                                                                            <option value="Female">Female</option>
                                                                            <option value="Others">Others</option>
                                                                        </select>
                                                                        {errors.gender && <div className="error sm:pl-[calc(%+0.5rem)]  sm:text-sm mt-1 ">{errors.gender}</div>}
                                                                    </div>
                                                                </div>
                                                                <div className="flex flex-row items-center w-full gap-4">
                                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        Sub Group<span className="text-red-500">*</span>
                                                                    </label>
                                                                    <div className="w-full sm:w-3/4">
                                                                        <Select
                                                                            id="ctnSelect1"
                                                                            options={subgroup.map((SubGroup) => ({
                                                                                value: SubGroup.subgroup_name,
                                                                                label: SubGroup.subgroup_name,
                                                                            }))}
                                                                            value={inputValues.group_id ? { value: inputValues.group_id, label: inputValues.group_id } : null}
                                                                            onChange={(selected: any) => handleInputChange('group_id', selected?.value || '')}
                                                                            placeholder="--Select--"
                                                                            className="Select input"
                                                                            classNamePrefix="select"
                                                                        />
                                                                        {errors.group_id && <div className="error sm:pl-[calc(%+0.5rem)] sm:text-sm mt-1">{errors.group_id}</div>}
                                                                    </div>
                                                                </div>

                                                                <div className="flex flex-row items-center w-full gap-4">
                                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        Acquire SPOC<span className="text-red-500">*</span>
                                                                    </label>
                                                                    <div className="w-full sm:w-3/4">
                                                                        <Select
                                                                            id="ctnSelect1"
                                                                            options={employeeId.map((employee) => ({
                                                                                value: employee.user_cid,
                                                                                label: employee.user_cid,
                                                                            }))}
                                                                            value={inputValues.user_cid ? { value: inputValues.user_cid, label: inputValues.user_cid } : null}
                                                                            onChange={(selected: any) => handleInputChange('user_cid', selected?.value || '')}
                                                                            placeholder="--Select--"
                                                                            className="Select input"
                                                                            classNamePrefix="select"
                                                                        />
                                                                        {errors.user_cid && <div className="error sm:pl-[calc(%+0.5rem)] sm:text-sm mt-1">{errors.user_cid}</div>}
                                                                    </div>
                                                                </div>

                                                                <div className="flex flex-row items-center w-full gap-4">
                                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        Status<span className="text-red-500">*</span>
                                                                    </label>
                                                                    <div className="w-full sm:w-3/4">
                                                                        <select
                                                                            id="ctnSelect1"
                                                                            className="form-select "
                                                                            value={inputValues.status}
                                                                            onChange={(e) => handleInputChange('status', e.target.value)}
                                                                            required
                                                                        >
                                                                            <option>--Select--</option>
                                                                            <option value="1">Activate</option>
                                                                            <option value="0">Deactivate</option>
                                                                        </select>
                                                                        {errors.status && <div className="error sm:pl-[calc(%+0.5rem)]  sm:text-sm mt-1">{errors.status}</div>}
                                                                    </div>
                                                                </div>

                                                                <div className="Row">
                                                                    <div className="flex flex-row items-center w-full gap-1 sm:gap-4 ">
                                                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                            Service Type<span className="text-red-500">*</span>
                                                                        </label>
                                                                        <div className="row">
                                                                            <div className="grid grid-cols-4">
                                                                                <label className="inline-flex ">
                                                                                    <input
                                                                                        type="checkbox"
                                                                                        className="form-checkbox w-3 h-3"
                                                                                        checked={checkboxValues.is_local}
                                                                                        onChange={(e) => handleCheckboxChange('is_local', e.target.checked)}
                                                                                    />
                                                                                    <span className="test2">Local</span>
                                                                                </label>

                                                                                <label className="inline-flex">
                                                                                    <input
                                                                                        type="checkbox"
                                                                                        className="form-checkbox w-3 h-3"
                                                                                        checked={checkboxValues.is_bus}
                                                                                        onChange={(e) => handleCheckboxChange('is_bus', e.target.checked)}
                                                                                    />
                                                                                    <span className="test2">Bus</span>
                                                                                </label>
                                                                                <label className="inline-flex">
                                                                                    <input
                                                                                        type="checkbox"
                                                                                        className="form-checkbox w-3 h-3"
                                                                                        checked={checkboxValues.is_hotel}
                                                                                        onChange={(e) => handleCheckboxChange('is_hotel', e.target.checked)}
                                                                                    />
                                                                                    <span className="test2">Hotel</span>
                                                                                </label>
                                                                                {Admin_id && (
                                                                                    <label className="inline-flex">
                                                                                        <input
                                                                                            type="checkbox"
                                                                                            className="form-checkbox w-3 h-3"
                                                                                            checked={checkboxValues.is_radio}
                                                                                            onChange={(e) => handleCheckboxChange('is_radio', e.target.checked)}
                                                                                        />
                                                                                        <span className="test2">Radio</span>
                                                                                    </label>
                                                                                )}
                                                                            </div>
                                                                            <div className="grid grid-cols-4">
                                                                                <label className="inline-flex">
                                                                                    <input
                                                                                        type="checkbox"
                                                                                        className="form-checkbox w-3 h-3"
                                                                                        checked={checkboxValues.is_flight}
                                                                                        onChange={(e) => handleCheckboxChange('is_flight', e.target.checked)}
                                                                                    />
                                                                                    <span className="test2">Flight</span>
                                                                                </label>

                                                                                <label className="inline-flex">
                                                                                    <input
                                                                                        type="checkbox"
                                                                                        className="form-checkbox w-3 h-3"
                                                                                        checked={checkboxValues.is_train}
                                                                                        onChange={(e) => handleCheckboxChange('is_train', e.target.checked)}
                                                                                    />
                                                                                    <span className="test2">Train</span>
                                                                                </label>
                                                                                <label className="inline-flex">
                                                                                    <input
                                                                                        type="checkbox"
                                                                                        className="form-checkbox w-3 h-3"
                                                                                        checked={checkboxValues.is_outstation}
                                                                                        onChange={(e) => handleCheckboxChange('is_outstation', e.target.checked)}
                                                                                    />
                                                                                    <span className="test2">Outstation</span>
                                                                                </label>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </form>
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex justify-between">
                                                    <button type="button" className={`btn btn-primary button_color ml-2 ${activeTab === 1 ? 'hidden' : ''}`} onClick={() => setActiveTab(1)}>
                                                        Back
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="btn btn-primary button_color ltr:ml-auto rtl:mr-auto mr-2"
                                                        onClick={() => {
                                                            if (activeTab === 2) {
                                                                handleSubmit();
                                                            } else {
                                                                setActiveTab(2);
                                                            }
                                                        }}
                                                    >
                                                        {activeTab === 1 ? 'Next' : 'Finish'}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>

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
                        <div className="fixed inset-0 bg-[black]/60 z-[999] overflow-y-auto">
                            <div className="flex items-start justify-center min-h-screen px-4">
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel as="div" className="panel border-0 p-0 rounded-lg overflow-hidden my-8 w-full max-w-lg text-black dark:text-white-dark">
                                        <div className="flex bg-[#fbfbfb] dark:bg-[#121c2c] items-center justify-between px-5 py-3">
                                            <div className="text-sm font-bold">Edit Spoc</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => setModal1(false)}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-5 ml-3 sm:ml-0">
                                            <form className="space-y-3">
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        SPOC ID
                                                    </label>
                                                    <input
                                                        id="horizontalPassword"
                                                        type="text"
                                                        value={inputValues.user_cid}
                                                        onChange={(e) => handleInputChange('user_cid', e.target.value)}
                                                        className="form-input"
                                                        readOnly
                                                    />
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalSpocname" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        SPOC Name
                                                    </label>
                                                    <input
                                                        id="horizontalPassword"
                                                        type="text"
                                                        value={inputValues.user_name}
                                                        onChange={(e) => handleInputChange('user_name', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        SPOC contact
                                                    </label>
                                                    <input
                                                        id="horizontalcontact"
                                                        type="text"
                                                        value={inputValues.user_contact}
                                                        onChange={(e) => handleInputChange('user_contact', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Email
                                                    </label>
                                                    <input
                                                        id="horizontalemail"
                                                        type="email"
                                                        value={inputValues.email}
                                                        onChange={(e) => handleInputChange('email', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Birth Date
                                                    </label>
                                                    <input
                                                        id="horizontalemail"
                                                        type="date"
                                                        value={inputValues.date_of_birth}
                                                        onChange={(e) => handleInputChange('date_of_birth', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div>
                                                {/* <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Base Location City
                                                    </label>
                                                    <input
                                                        id="horizontalemail"
                                                        type="text"
                                                        // value={inputValues.Base_Location}
                                                        // onChange={(e) => handleInputChange('Base_Location', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div> */}
                                                {/* <div className="flex flex-row items-center w-full  gap-2 sm:gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Department
                                                    </label>
                                                    <input
                                                        id="horizontalemail"
                                                        type="text"
                                                        // value={inputValues.Department}
                                                        // onChange={(e) => handleInputChange('Department', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-2  sm:gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Designation
                                                    </label>
                                                    <input
                                                        id="horizontalemail"
                                                        type="text"
                                                        // value={inputValues.Designation}
                                                        // onChange={(e) => handleInputChange('Designation', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Band
                                                    </label>
                                                    <input
                                                        id="horizontalemail"
                                                        type="text"
                                                        // value={inputValues.Band}
                                                        // onChange={(e) => handleInputChange('Band', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Cost Centre Code
                                                    </label>
                                                    <input
                                                        id="horizontalemail"
                                                        type="text"
                                                        // value={inputValues.Cost_Center}
                                                        // onChange={(e) => handleInputChange('Cost_Center', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div> */}

                                                <div className="flex flex-row items-center w-full gap-1 sm:gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Status
                                                    </label>
                                                    <select
                                                        id="ctnSelect1"
                                                        className="form-select input-width"
                                                        value={inputValues.status}
                                                        onChange={(e) => handleInputChange('status', e.target.value)}
                                                        required
                                                    >
                                                        <option value="1">Activate</option>
                                                        <option value="0">Deactivate</option>
                                                    </select>
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-1 sm:gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Service Type
                                                    </label>
                                                    <div className="row">
                                                        <div className=" grid grid-cols-4">
                                                            {Admin_id && (
                                                                <label className="inline-flex ml-2">
                                                                    <input
                                                                        type="checkbox"
                                                                        className="form-checkbox w-3 h-3"
                                                                        checked={checkboxValues.is_radio}
                                                                        onChange={(e) => handleCheckboxChange('is_radio', e.target.checked)}
                                                                    />
                                                                    <span className="test2">Radio</span>
                                                                </label>
                                                            )}
                                                            <label className="inline-flex ml-2">
                                                                <input
                                                                    type="checkbox"
                                                                    className="form-checkbox w-3 h-3"
                                                                    checked={checkboxValues.is_local}
                                                                    onChange={(e) => handleCheckboxChange('is_local', e.target.checked)}
                                                                />
                                                                <span className="test2">Local</span>
                                                            </label>
                                                            <label className="inline-flex ml-2">
                                                                <input
                                                                    type="checkbox"
                                                                    className="form-checkbox w-3 h-3"
                                                                    checked={checkboxValues.is_outstation}
                                                                    onChange={(e) => handleCheckboxChange('is_outstation', e.target.checked)}
                                                                />
                                                                <span className="test2">Outstation</span>
                                                            </label>
                                                            <label className="inline-flex ml-4">
                                                                <input
                                                                    type="checkbox"
                                                                    className="form-checkbox w-3 h-3 ml-2"
                                                                    checked={checkboxValues.is_bus}
                                                                    onChange={(e) => handleCheckboxChange('is_bus', e.target.checked)}
                                                                />
                                                                <span className="test2">Bus</span>
                                                            </label>

                                                            <label className="inline-flex ml-2">
                                                                <input
                                                                    type="checkbox"
                                                                    className="form-checkbox w-3 h-3"
                                                                    checked={checkboxValues.is_train}
                                                                    onChange={(e) => handleCheckboxChange('is_train', e.target.checked)}
                                                                />
                                                                <span className="test2">Train</span>
                                                            </label>
                                                            <label className="inline-flex ml-2">
                                                                <input
                                                                    type="checkbox"
                                                                    className="form-checkbox w-3 h-3"
                                                                    checked={checkboxValues.is_hotel}
                                                                    onChange={(e) => handleCheckboxChange('is_hotel', e.target.checked)}
                                                                />
                                                                <span className="test2">Hotel</span>
                                                            </label>
                                                            <label className="inline-flex ml-2">
                                                                <input
                                                                    type="checkbox"
                                                                    className="form-checkbox w-3 h-3"
                                                                    checked={checkboxValues.is_flight}
                                                                    onChange={(e) => handleCheckboxChange('is_flight', e.target.checked)}
                                                                />
                                                                <span className="test2">Flight</span>
                                                            </label>
                                                            {/* <label className="inline-flex ml-6">
                                                                <input
                                                                    type="checkbox"
                                                                    className="form-checkbox w-3 h-3"
                                                                    checked={checkboxValues.is_meal}
                                                                    onChange={(e) => handleCheckboxChange('is_meal', e.target.checked)}
                                                                />
                                                                <span className="test2">Meals</span>
                                                            </label> */}
                                                            {/* <label className="inline-flex">
                                                                <input
                                                                    type="checkbox"
                                                                    className="form-checkbox w-3 h-3"
                                                                    checked={checkboxValues.is_frro}
                                                                    onChange={(e) => handleCheckboxChange('is_frro', e.target.checked)}
                                                                />
                                                                <span className="test2">FRRO</span>
                                                            </label> */}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex justify-end items-center mt-8">
                                                    <button type="button" className="btn btn-danger danger test2" onClick={handleModel}>
                                                        Cancel
                                                    </button>
                                                    <button type="submit" className="btn btn-primary button_color test2 ltr:ml-4 rtl:mr-4" onClick={handleEdit}>
                                                        Save changes
                                                    </button>
                                                </div>
                                            </form>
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
                        <IconUser className="w-10 h-5 px-1" /> SPOC
                    </h5>
                    <div className="ltr:ml-auto rtl:mr-auto flex gap-2 grid lg:grid-cols-3">
                        <div>
                            <button className="btn btn-success test2 button_color mr-2" onClick={handleDownloadClick} disabled={buttonDisabled}>
                                Download&nbsp;Spoc&nbsp;List
                            </button>
                        </div>
                        <div>
                            <button className="btn btn-success test2 mr-2  button_color" onClick={() => setModal2(true)}>
                                Add&nbsp;New&nbsp;Spoc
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
                                    accessor: 'user_cid',
                                    title: 'Employee ID',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Employee ID </span>
                                                    <span className="data">{row.user_cid}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.user_cid; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'user_name',
                                    title: 'Spoc Name',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">User Name </span>
                                                    <span className="data">{row.user_name}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.user_name; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'email',
                                    title: 'User Email',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">User Email </span>
                                                    <span className="data">{row.email}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.email; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'user_contact',
                                    title: 'User Mobile',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">User Mobile </span>
                                                    <span className="data">{row.user_contact}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.user_contact; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                ...(has_reporting_manager !== '1'
                                    ? [
                                          {
                                              accessor: 'subgroup_name',
                                              title: 'Sub Group name',
                                              sortable: true,
                                              render: (row: any) => {
                                                  const isMobileView = window.innerWidth <= 768;
                                                  if (isMobileView) {
                                                      return (
                                                          <div className="table-row">
                                                              <span className="label">Sub Group name </span>
                                                              <span className="data">{row.subgroup_name}</span>
                                                          </div>
                                                      );
                                                  } else {
                                                      return row.subgroup_name; // or return an empty string, or a different JSX element
                                                  }
                                              },
                                          },
                                          {
                                              accessor: 'group_name',
                                              title: 'Group name',
                                              sortable: true,
                                              render: (row: any) => {
                                                  const isMobileView = window.innerWidth <= 768;
                                                  if (isMobileView) {
                                                      return (
                                                          <div className="table-row">
                                                              <span className="label">Group name </span>
                                                              <span className="data">{row.group_name}</span>
                                                          </div>
                                                      );
                                                  } else {
                                                      return row.group_name; // or return an empty string, or a different JSX element
                                                  }
                                              },
                                          },
                                      ]
                                    : []),
                                {
                                    accessor: 'status',
                                    title: 'Status',
                                    sortable: true,
                                    render: (rowData: RowData) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        const getStatusLabel = () => {
                                            if (rowData.status === '1') {
                                                return <span style={{ color: 'green' }}>Active</span>;
                                            } else if (rowData.status === '0') {
                                                return <span style={{ color: 'orange' }}>InActive</span>;
                                            }
                                            return null;
                                        };
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Status </span>
                                                    <span className="data">{getStatusLabel()}</span>
                                                </div>
                                            );
                                        } else {
                                            return getStatusLabel(); // or return an empty string, or a different JSX element
                                        }
                                    },
                                    // render: (rowData: RowData) => {
                                    //     if (rowData.status === '1') {
                                    //         return <span style={{ color: 'green' }}>Active</span>;
                                    //     } else if (rowData.status === '0') {
                                    //         return <span style={{ color: 'orange' }}>InActive</span>;
                                    //     }
                                    //     return null;
                                    // },
                                },

                                {
                                    accessor: 'edit',
                                    title: 'Edit',
                                    sortable: false,
                                    render: (rowData) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Edit </span>
                                                    <span className="data" onClick={() => handleEditClick(rowData)}>
                                                        <IconPencil className="datatable-icon" />
                                                    </span>
                                                </div>
                                            );
                                        } else {
                                            return (
                                                <div onClick={() => handleEditClick(rowData)}>
                                                    <IconPencil />
                                                </div>
                                            ); // or return an empty string, or a different JSX element
                                        }
                                    },
                                    // render: (rowData) => (
                                    //     <div onClick={() => handleEditClick(rowData)}>
                                    //         <IconPencil />
                                    //     </div>
                                    // ),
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
