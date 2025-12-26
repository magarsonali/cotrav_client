import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../store';
import { setPageTitle } from '../../store/themeConfigSlice';
import { useLocation, useNavigate } from 'react-router-dom';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '../../components/Icon/IconX';
import Swal from 'sweetalert2';
import IconLoader from '../../components/Icon/IconLoader';
import { API_BASE_URL } from '../API';
import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx';
import IconUsers from '../../components/Icon/IconUsers';
import useAuth from '../UseAuth';

interface Booking {
    budget: string;
    group_id: string;
    // subgroup_name: string;
    group_auth_email: string;
    group_auth_contact: string;
    approve_password: string;
    auth_name: string;
    approve_id: string;
    group_name: string;
    group_auth_email2: string;
    auth_name2: string;
    group_name2: string;
}

interface RowData {
    [key: string]: string;
    group_name: string;
    zone_name: string;
    group_auth_cid: string;
    group_auth_name: string;
    group_auth_email: string;
    group_auth_contact: string;
}
interface InputState {
    budget: string;
    group_id: string;
    group_name: string;
    group_auth_email: string;
    group_auth_contact: string;
    approve_password: string;
    auth_name: string;
    approve_id: string;
    group_auth_email2: string;
    auth_name2: string;
    group_name2: string;
}
const Group: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    // const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Group'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

    const [modal1, setModal1] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];

    // const [tourType, setTourType] = useState([]);
    const [filteredRecords, setFilteredRecords] = useState<RowData[]>([]);

    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState<RowData[]>([]);
    const [recordsData, setRecordsData] = useState<RowData[]>([]);
    const [search, setSearch] = useState('');
    const [group_id, setGroupId] = useState('');
    const [subgroupName, setSubgroupName] = useState('');
    const [errors, setErrors] = useState<Partial<InputState>>({});
    const access_token = localStorage.getItem('admin_access_token');
    const budget = localStorage.getItem('spoc_budget');
    const Admin_id = localStorage.getItem('admin_admin_id');
    const navigate = useNavigate();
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
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'reference_no', direction: 'asc' });
    const [loading, setLoading] = useState(true); // State to track loading
    const [inputValues, setInputValues] = useState({
        group_auth_email: '',
        group_auth_contact: '',
        approve_password: '',
        auth_name: '',
        approve_id: '',
        group_name: '',

        group_auth_email2: '',
        auth_name2: '',
        group_name2: '',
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
    const handleInputChange = (field: keyof InputState, value: string) => {
        if (field === 'group_auth_contact') {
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
    const handleKeypress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        const charCode = e.charCode;

        // Allow only digits (0-9)
        if (charCode < 48 || charCode > 57) {
            e.preventDefault();
            return;
        }

        const inputTarget = e.target as HTMLInputElement;
        const value = inputTarget.value;

        // Limit input to 10 digits
        if (value.length >= 10) {
            e.preventDefault();
            return;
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

                // console.log(responseData);
                const data = responseData.response.Groups;
                // console.log(data);
                const bookings = data;
                //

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

    const validateForm = () => {
        const newErrors: Partial<InputState> = {};
        if (!inputValues.group_name) newErrors.group_name = 'Name is required';
        // if (!inputValues.auth_name) newErrors.auth_name = 'Approver Name is required';
        // if (!inputValues.group_auth_contact) newErrors.group_auth_contact = 'Contact Number is required';
        if (!inputValues.group_auth_contact) {
            newErrors.group_auth_contact = 'Contact Number is required';
        } else if (inputValues.group_auth_contact.length !== 10) {
            newErrors.group_auth_contact = 'Contact number must be 10 digits long';
        }
        if (!inputValues.group_auth_email) {
            newErrors.group_auth_email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(inputValues.group_auth_email)) {
            newErrors.group_auth_email = 'Email is invalid';
        }
        // if (!inputValues.group_auth_email) newErrors.group_auth_email = 'Email is required';
        if (!inputValues.auth_name) newErrors.auth_name = 'Approver Name is required';
        if (!inputValues.approve_password) newErrors.approve_password = 'Password is required';
        if (!inputValues.approve_id) newErrors.approve_id = 'Approver ID is required';
        // if (!inputValues.group_id) newErrors.group_id = 'Group is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const handleSubmit = async () => {
        if (!validateForm()) return;

        try {
            // console.log('hello');
            if (access_token) {
                // console.log('7');
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // formData.append('budget', budget);

                formData.append('group_name', inputValues.group_name);
                formData.append('auth_name', inputValues.auth_name);
                formData.append('auth_cid', inputValues.approve_id);
                formData.append('auth_password', inputValues.approve_password);
                formData.append('auth_contact', inputValues.group_auth_contact);
                formData.append('auth_email', inputValues.group_auth_email);
                formData.append('is_outstation ', checkboxValues.is_outstation.toString());
                formData.append('is_bus', checkboxValues.is_bus.toString());
                formData.append('is_radio', checkboxValues.is_radio.toString());
                formData.append('is_local', checkboxValues.is_local.toString());
                formData.append('is_hotel', checkboxValues.is_hotel.toString());
                formData.append('is_train', checkboxValues.is_train.toString());
                formData.append('is_flight', checkboxValues.is_flight.toString());

                // console.log(formData.toString());
                const confirmation = await Swal.fire({
                    title: 'Add New Group ',
                    // html: '<span style="color: green;">Are you sure you want to approve this hotel booking?</span>',
                    html: '<span style="color:green">Are you sure you want to add new group ?</span>',
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Add',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    const response = await fetch(`${API_BASE_URL}/addGroup`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData,
                    });
                    const data = await response.json();
                    // console.log(data);
                    if (response.ok && data.success === '1') {
                        const message = data.response.message;

                        setModal2(false);
                        window.location.reload();
                        setInputValues({
                            group_auth_email: '',
                            group_auth_contact: '',
                            approve_password: '',
                            auth_name: '',
                            approve_id: '',
                            group_name: '',

                            group_auth_email2: '',
                            auth_name2: '',
                            group_name2: '',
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

                        navigate('/Admin/Group', { state: { message } });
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

    const handleEdit = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                // if (parseInt(budget) === 0) {
                formData.append('group_name', inputValues.group_name2);
                formData.append('auth_name', inputValues.auth_name2);

                formData.append('auth_email ', inputValues.group_auth_email2);
                formData.append('is_outstation ', checkboxValues.is_outstation.toString());
                formData.append('is_bus', checkboxValues.is_bus.toString());
                formData.append('is_radio', checkboxValues.is_radio.toString());
                formData.append('is_local', checkboxValues.is_local.toString());

                const response = await fetch(`${API_BASE_URL}/editGroup`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData,
                });
                const responseData = await response.json();
            }
            // }
        } catch (error) {
            // console.error('Error fetching data:', error);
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

                const response = await fetch(`${API_BASE_URL}/getAllGroups`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const responseData = await response.json();
                //   console.log(responseData);
                return responseData.response.Groups; // Return the AssCodes array
            }
        } catch (error) {
            //   console.error('Error fetching data', error);
            throw error; // Ensure to throw the error to be caught in handleDownloadClick
        }
    };
    const [buttonDisabled, setButtonDisabled] = useState(false);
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
            //   console.error('Error downloading data:', error);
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
        saveAs(blob, 'Group.xlsx');
    };
    const isMobileView = window.innerWidth <= 768;
    const handleModel = async () => {
        setModal1(false);
        setModal2(false);
        setInputValues({
            group_auth_email: '',
            group_auth_contact: '',
            approve_password: '',
            auth_name: '',
            approve_id: '',
            group_name: '',

            group_auth_email2: '',
            auth_name2: '',
            group_name2: '',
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
                                            <div className="text-lg font-bold">Edit Group</div>
                                            <button type="button" className="text-white-dark hover:text-dark" onClick={handleModel}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-5 ml-3">
                                            <form className="space-y-3">
                                                <div className="flex sm:flex-row flex-col md:items-center md:get-text-middle">
                                                    <label htmlFor="horizontalEmail" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Group Name<span className="text-red-500">*</span>
                                                    </label>
                                                    <input
                                                        id="horizontalName"
                                                        type="text"
                                                        placeholder=" "
                                                        className="form-input"
                                                        value={inputValues.group_name2}
                                                        onChange={(e) => handleInputChange('group_name2', e.target.value)}
                                                    />
                                                </div>
                                                <div className="flex sm:flex-row flex-col md:items-center md:get-text-middle">
                                                    <label htmlFor="horizontalEmail" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Authenticator Name<span className="text-red-500">*</span>
                                                    </label>
                                                    <input
                                                        id="horizontalEmail"
                                                        type="text"
                                                        placeholder=" "
                                                        className="form-input"
                                                        value={inputValues.auth_name2}
                                                        onChange={(e) => handleInputChange('auth_name2', e.target.value)}
                                                    />
                                                </div>
                                                <div className="flex sm:flex-row flex-col md:items-center md:get-text-middle">
                                                    <label htmlFor="horizontalEmail" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Authenticator Email<span className="text-red-500">*</span>
                                                    </label>
                                                    <input
                                                        id="horizontalUserName"
                                                        type="email"
                                                        placeholder=" "
                                                        className="form-input"
                                                        value={inputValues.group_auth_email2}
                                                        onChange={(e) => handleInputChange('group_auth_email2', e.target.value)}
                                                    />
                                                </div>
                                                <div className="flex sm:flex-row flex-col md:items-center md:get-text-middle">
                                                    <label htmlFor="horizontalEmail" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Tour Type<span className="text-red-500">*</span>
                                                    </label>
                                                    <label className="inline-flex ml-2 ">
                                                        <input
                                                            type="checkbox"
                                                            className="form-checkbox w-3 h-3"
                                                            checked={checkboxValues.is_radio}
                                                            onChange={(e) => handleCheckboxChange('is_radio', e.target.checked)}
                                                        />
                                                        <span className="test2">Radio</span>
                                                    </label>
                                                    <label className="inline-flex ml-2 ">
                                                        <input
                                                            type="checkbox"
                                                            className="form-checkbox w-3 h-3"
                                                            checked={checkboxValues.is_local}
                                                            onChange={(e) => handleCheckboxChange('is_local2', e.target.checked)}
                                                        />
                                                        <span className="test2">Local</span>
                                                    </label>

                                                    <label className="inline-flex ml-2 ">
                                                        <input
                                                            type="checkbox"
                                                            className="form-checkbox w-3 h-3"
                                                            checked={checkboxValues.is_outstation}
                                                            onChange={(e) => handleCheckboxChange('is_outstation2', e.target.checked)}
                                                        />
                                                        <span className="test2">Outstation</span>
                                                    </label>
                                                    <label className="inline-flex ml-2 ">
                                                        <input
                                                            type="checkbox"
                                                            className="form-checkbox w-3 h-3"
                                                            checked={checkboxValues.is_bus}
                                                            onChange={(e) => handleCheckboxChange('is_bus2', e.target.checked)}
                                                        />
                                                        <span className="test2">Bus</span>
                                                    </label>
                                                </div>
                                            </form>
                                            <div className="mt-8 flex items-center  justify-end">
                                                <button type="button" className="btn btn-danger danger test2" onClick={handleModel}>
                                                    close
                                                </button>
                                                <button type="button" className="btn btn-primary test2 button_color ltr:ml-4 rtl:mr-4" onClick={handleEdit}>
                                                    Save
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
                                            <div className="text-sm font-bold">Add New Group</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={handleModel}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-5 ml-3">
                                            <form className="space-y-3">
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2 ">
                                                        Group Name<span className="text-red-500">*</span>
                                                    </label>

                                                    <input
                                                        id="horizontalName"
                                                        type="text"
                                                        placeholder="Group Name "
                                                        value={inputValues.group_name}
                                                        onChange={(e) => handleInputChange('group_name', e.target.value)}
                                                        className="form-input "
                                                    />
                                                </div>
                                                {errors.group_name && <div className="error sm:pl-[calc(27%+0.5rem)]  sm:text-sm mt-1 ">{errors.group_name}</div>}
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalEmail" className="w-1/4  sm:ltr:mr-2 rtl:ml-2">
                                                        Group Approver Name<span className="text-red-500">*</span>
                                                    </label>

                                                    <input
                                                        id="horizontalName"
                                                        type="text"
                                                        placeholder="Group Approver Name"
                                                        value={inputValues.auth_name}
                                                        onChange={(e) => handleInputChange('auth_name', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div>
                                                {errors.auth_name && <div className="error sm:pl-[calc(27%+0.5rem)]  sm:text-sm mt-1 ">{errors.auth_name}</div>}

                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalEmail" className=" w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Group Approver Email<span className="text-red-500">*</span>
                                                    </label>

                                                    <input
                                                        id="horizontalName"
                                                        type="email"
                                                        placeholder="Group Approver Email"
                                                        value={inputValues.group_auth_email}
                                                        onChange={(e) => handleInputChange('group_auth_email', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div>
                                                {errors.group_auth_email && <div className="error sm:pl-[calc(27%+0.5rem)]  sm:text-sm mt-1">{errors.group_auth_email}</div>}

                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Group Approver Employee ID<span className="text-red-500">*</span>
                                                    </label>

                                                    <input
                                                        id="horizontalName"
                                                        type="text"
                                                        placeholder="Employee ID of Approver"
                                                        value={inputValues.approve_id}
                                                        onChange={(e) => handleInputChange('approve_id', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div>
                                                {errors.approve_id && <div className="error sm:pl-[calc(27%+0.5rem)]  sm:text-sm mt-1">{errors.approve_id}</div>}
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Group Approver Contact No<span className="text-red-500">*</span>
                                                    </label>

                                                    <input
                                                        id="horizontalName"
                                                        type="text"
                                                        placeholder="Group Approver Contact Number"
                                                        value={inputValues.group_auth_contact}
                                                        onChange={(e) => handleInputChange('group_auth_contact', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div>
                                                {errors.group_auth_contact && <div className="error sm:pl-[calc(27%+0.5rem)]  sm:text-sm mt-1 ">{errors.group_auth_contact}</div>}
                                                <div className="flex flex-row items-center w-full gap-2 sm:gap-4">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Approver Password<span className="text-red-500">*</span>
                                                    </label>

                                                    <input
                                                        id="horizontalName"
                                                        type="text"
                                                        placeholder="Approver Password"
                                                        value={inputValues.approve_password}
                                                        onChange={(e) => handleInputChange('approve_password', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div>
                                                {errors.approve_password && <div className="error sm:pl-[calc(27%+0.5rem)]  sm:text-sm mt-1 ">{errors.approve_password}</div>}

                                                <div className="flex flex-row items-center w-full gap-2 sm:gap-4">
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
                                            <div className="mt-8 flex sm:items-center  justify-end">
                                                <button type="button" className="btn btn-danger danger test2" onClick={handleModel}>
                                                    Close
                                                </button>
                                                <button type="button" className="btn btn-primary test2 button_color ltr:ml-4 rtl:mr-4" onClick={handleSubmit}>
                                                    Save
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
                        <IconUsers className="w-10 h-5" />
                        Group
                    </h5>
                    <div className="grid lg:grid-cols-3 ltr:ml-auto rtl:mr-auto flex gap-2">
                        <div>
                            <button className="btn btn-success test2 button_color mr-2" onClick={handleDownloadClick} disabled={buttonDisabled}>
                                Download&nbsp;Group&nbsp;List
                            </button>
                        </div>
                        <div>
                            <button className="btn btn-success button_color test2 mr-2 " onClick={() => setModal2(true)}>
                                Add&nbsp;New&nbsp;Group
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
                                            return row.group_name; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'zone_name',
                                    title: 'Zone',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Zone</span>
                                                    <span className="data">{row.zone_name}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.zone_name; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'group_auth_cid',
                                    title: 'Group Auth Employee ID',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Group Auth Employee ID</span>
                                                    <span className="data">{row.group_auth_cid}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.group_auth_cid; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'group_auth_name',
                                    title: 'Group Auth Name',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Group Auth Name</span>
                                                    <span className="data">{row.group_auth_name}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.group_auth_name; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'group_auth_email',
                                    title: 'Group Auth Email',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Group Auth Email</span>
                                                    <span className="data">{row.group_auth_email}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.group_auth_email; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'group_auth_contact',
                                    title: 'Group Auth Contact',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Group Auth Contact</span>
                                                    <span className="data">{row.group_auth_contact}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.group_auth_contact; // or return an empty string, or a different JSX element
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

export default Group;
