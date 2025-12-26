import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../store';
import { setPageTitle } from '../../store/themeConfigSlice';
import IconBell from '../../components/Icon/IconBell';
import { useLocation, useNavigate } from 'react-router-dom';
import IconCode from '../../components/Icon/IconCode';
import IconPencil from '../../components/Icon/IconPencil';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '../../components/Icon/IconX';
import withReactContent from 'sweetalert2-react-content';
import Swal from 'sweetalert2';
import IconLoader from '../../components/Icon/IconLoader';
import IconMenuMore from '../../components/Icon/Menu/IconMenuMore';
import IconPlus from '../../components/Icon/IconPlus';
import { API_BASE_URL } from '../API';
import IconEye from '../../components/Icon/IconEye';
import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx';
import IconUser from '../../components/Icon/IconUser';
import useAuth from '../UseAuth';
import { useForm } from 'react-hook-form';
import Select from 'react-select';

interface RowData {
    [key: string]: string;
    id: string;
    people_name: string;
    people_email: string;
    people_cid: string;
    people_contact: string;
    gender: string;
    date_of_birth: string;
    aadhar_card_number: string;
    is_active: string;
    spoc_name: string;
    Age: string;
    band: string;
    department: string;
    designation: string;
    tagging_start_date: string;
    tagging_end_date: string;
}
interface InputState {
    people_name: string;
    people_email: string;
    people_cid: string;
    people_id: string;
    people_contact: string;
    gender: string;
    date_of_birth: string;
    aadhar_card_number: string;
    is_active: string;
    spoc_name: string;
    Location: string;
    Age: string;
    band: string;
    department: string;
    designation: string;
    id: string;
    tagging_start_date: string;
    subgroup_name: string;
    tagging_end_date: string;
    spoc_id: string;
}
interface PickupOption {
    value: string;
    label: string;
}
interface City {
    id: number;
    name: string;
    place_id: string;
}
interface Spoc {
    id: number;
    people_name: string;
    subgroup_name: string;
}
interface ServiceView {
    id: string;
    tagging_end_date: string;
    tagging_start_date: string;
    spoc_name: string;
    region_name: string;
    is_deleted: string;
}

const TaxiEmployee: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    // const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Taxi Employee'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

    const [modal1, setModal1] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [modal3, setModal3] = useState(false);
    const [modal4, setModal4] = useState(false);
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];

    // const [tourType, setTourType] = useState([]);
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [filteredRecords, setFilteredRecords] = useState<RowData[]>([]);
    const [initialRecords, setInitialRecords] = useState<RowData[]>([]);
    const [recordsData, setRecordsData] = useState<RowData[]>([]);
    const [search, setSearch] = useState('');
    const [cities, setCities] = useState<City[]>([]);

    const [activeTab, setActiveTab] = useState<any>(1);
    const [activeTab2, setActiveTab2] = useState<any>(1);

    const access_token = localStorage.getItem('admin_access_token');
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
    const navigate = useNavigate();
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'reference_no', direction: 'asc' });
    const [loading, setLoading] = useState(true); // State to track loading
    const [inputValues, setInputValues] = useState<InputState>({
        people_name: '',
        people_email: '',
        people_cid: '',
        people_contact: '',
        gender: '',
        date_of_birth: '',
        aadhar_card_number: '',
        is_active: '',
        spoc_name: '',
        Location: '',
        Age: '',
        band: '',
        subgroup_name: '',
        department: '',
        designation: '',
        id: '',
        people_id: '',
        tagging_start_date: '',
        tagging_end_date: '',
        spoc_id: '',
    });
    const {
        register,
        // handleSubmit,
        setValue,
        // formState: { errors },
        control,
        watch,
        clearErrors,
    } = useForm();
    const handle = (fieldName: keyof InputState, value: string) => {
        setInputValues((prevValues) => ({
            ...prevValues,
            [fieldName]: value,
        }));
        clearErrors;
    };

    const [spoc, setSpoc] = useState<any[]>([]);
    useEffect(() => {
        fetchspocData();
    }, []);

    const fetchspocData = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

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
                setSpoc(data);
            }
        } catch (error) {
            console.error('Error fetching Spocs:', error);
        }
    };

    const spocOptions = spoc.map((spoc) => ({
        value: spoc.id,
        label: `${spoc.user_name} (${spoc.subgroup_name})`,
    }));
    useEffect(() => {
        fetchCities();
    }, []);

    // Function to fetch cities
    const [PickupOptions, setPickupOptions] = useState<PickupOption[]>([]);
    const fetchCities = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/hotels/getAllCities`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const data = await response.json();
                const formatted: PickupOption[] = data.response.Cities.map((city: any) => ({
                    value: city.id,
                    label: city.name,
                }));
                setPickupOptions(formatted);
            }
        } catch (error) {
            console.error('Error fetching cities:', error);
        }
    };

    const [errors, setErrors] = useState<Partial<InputState>>({});
    const validateForm = () => {
        const newErrors: Partial<InputState> = {};
        if (!inputValues.people_cid) newErrors.people_cid = 'Employee ID is required';
        if (!inputValues.people_name) newErrors.people_name = 'Employee Name is required';
        if (!inputValues.people_contact) {
            newErrors.people_contact = 'Contact Number is required';
        } else if (inputValues.people_contact.length !== 10) {
            newErrors.people_contact = 'Contact number must be 10 digits long';
        }

        if (!inputValues.people_email) {
            newErrors.people_email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(inputValues.people_email)) {
            newErrors.people_email = 'Email is invalid';
        }
        if (!inputValues.aadhar_card_number) {
            newErrors.aadhar_card_number = 'Aadhar Card Number is required';
        } else if (inputValues.aadhar_card_number.length !== 12) {
            newErrors.aadhar_card_number = 'Aadhar card number must be 12 digits long';
        }
        if (!inputValues.spoc_name) newErrors.spoc_name = 'Spoc is required'

        if (!inputValues.people_email) newErrors.people_email = 'Email is required';

        // if (!inputValues.Location) newErrors.Location = 'Location is required';
        if (!inputValues.date_of_birth) newErrors.date_of_birth = 'Date Of Birth is required';
        if (!inputValues.gender) newErrors.gender = 'Gender is required';

        if (!inputValues.tagging_end_date) newErrors.tagging_end_date = 'Select the Date';
        if (!inputValues.tagging_start_date) newErrors.tagging_start_date = 'Select the Date';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const validateForm2 = () => {
        const newErrors: Partial<InputState> = {};

        if (!inputValues.spoc_name) newErrors.spoc_name = 'Spoc is required';
        if (!inputValues.people_contact) {
            newErrors.people_contact = 'Contact Number is required';
        } else if (inputValues.people_contact.length !== 10) {
            newErrors.people_contact = 'Contact number must be 10 digits long';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    useEffect(() => {
        // Fetch data from API
        fetchData();
    }, []);

    const handleSubmit = async () => {
        try {
            if (access_token) {
                if (!validateForm()) return;
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // formData.append('user_id', inputValues.id);
                formData.append('people_name', inputValues.people_name);
                formData.append('people_cid', inputValues.people_cid);
                formData.append('user_id', inputValues.spoc_name);
                formData.append('people_contact', inputValues.people_contact);
                formData.append('people_email', inputValues.people_email);
                formData.append('date_of_birth', inputValues.date_of_birth);
                formData.append('gender', inputValues.gender);
                formData.append('home_city', inputValues.Location);
                formData.append('aadhar_card_number', inputValues.aadhar_card_number);
                formData.append('tagging_start_date', inputValues.tagging_start_date);
                formData.append('tagging_end_date', inputValues.tagging_end_date);
                // formData.append('is_active',inputValues.is_active);
                // formData.append('designation',inputValues.designation);
                // formData.append('department',inputValues.department);
                // formData.append('band',inputValues.band);
                // console.log(formData.toString());
                const response = await fetch(`${API_BASE_URL}/addTcsTaxiPeople`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
                const confirmation = await Swal.fire({
                    title: 'Add New Taxi Employee',
                    html: '<span style="color:green">Are you sure you want to add new taxi employee ?</span>',
                    // text: 'Are you sure you want to add New Employee ?',
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Add',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    if (response.ok && data.success === '1') {
                        const message = data.response.message; // Corrected access to the success message
                        // console.log('Success Message:', message);
                        setModal2(false);
                        window.location.reload();
                        setInputValues({
                            people_name: '',
                            people_email: '',
                            people_cid: '',
                            people_contact: '',
                            gender: '',
                            date_of_birth: '',
                            aadhar_card_number: '',
                            is_active: '',
                            spoc_name: '',
                            Location: '',
                            Age: '',
                            band: '',
                            department: '',
                            designation: '',
                            id: '',
                            tagging_start_date: '',
                            tagging_end_date: '',
                            people_id: '',
                            subgroup_name: '',
                            spoc_id: '',
                        });
                        navigate('/Admin/TaxiEmployee', { state: { message } });
                    } else {
                        const message2 = data.error;
                        Swal.fire({
                            // icon: 'error',
                            title: 'Something Went Wrong',
                            customClass: 'sweet-alerts',
                            text: message2, // Your error message
                        });
                    }
                    // console.log(data);
                }
            }
        } catch (error) {
            // console.error('Error fetching data');
        }
    };
    const [people_id, setPeopleId] = useState('');
    const handleEditClick = (rowData: any) => {
        // console.log(rowData);
        setInputValues({
            people_name: rowData.people_name,
            people_cid: rowData.people_cid,
            people_contact: rowData.people_contact,
            people_email: rowData.people_email,
            date_of_birth: rowData.date_of_birth,
            gender: rowData.gender,
            aadhar_card_number: rowData.aadhar_card_number,
            is_active: rowData.is_active,
            spoc_name: rowData.spoc_name,
            subgroup_name: rowData.subgroup_name,
            people_id: rowData.id,
            Age: rowData.Age,
            band: rowData.band,
            department: rowData.department,
            designation: rowData.designation,
            id: rowData.id,
            Location: rowData.home_city,
            tagging_start_date: rowData.tagging_start_date,
            tagging_end_date: rowData.tagging_end_date,
            spoc_id: '',
        });
        const id = rowData.id;
        setPeopleId(id);

        setModal1(true);
    };
    // console.log(people_id);
    const handleInputChange = (field: keyof InputState, value: string) => {
        if (field === 'aadhar_card_number') {
            const numericValue = value.replace(/\D/g, ''); // Ensure numeric value only
            if (numericValue.length <= 12) {
                setInputValues({
                    ...inputValues,
                    [field]: numericValue,
                });
            }
            if (numericValue.length !== 12) {
                setErrors({
                    ...errors,
                    [field]: 'Aadhar card number must be 12 digits long.',
                });
            } else {
                setErrors({
                    ...errors,
                    [field]: '',
                });
            }
        } else if (field === 'people_contact') {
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
    const handleChange = (selectedOption: any) => {
        if (selectedOption) {
            setInputValues((prevState: any) => ({
                ...prevState,
                Location: selectedOption.value, // Save the city ID
            }));

            // Clear the Location error if a valid option is selected
            setErrors((prevErrors: any) => ({
                ...prevErrors,
                Location: '', // Clear the Location error
            }));
        } else {
            setInputValues((prevState: any) => ({
                ...prevState,
                Location: '', // Reset to empty if no option is selected
            }));
        }
    };

    const handleEditTaxiEmployee = async (e: any) => {
        e.preventDefault();

        try {
            if (access_token) {
                if (!validateForm2()) return;
                // console.log('hello');

                // if (!validateForm2()) return;
                // console.log('hello');
                if (!inputValues.spoc_id) {
                    Swal.fire({
                        icon: 'error',
                        title: 'Missing Spoc',
                        text: 'Please select a Spoc before saving.',
                        confirmButtonColor: '#d33',
                        customClass: 'sweet-alerts',
                    });
                    return; // Stop form submission
                }
                if (!inputValues.tagging_start_date) {
                    Swal.fire({
                        icon: 'error',
                        title: 'Missing Tagging Start Date',
                        text: 'Please select a Tagging Start Date before saving.',
                        confirmButtonColor: '#d33',
                        customClass: 'sweet-alerts',
                    });
                    return;
                }
                if (!inputValues.tagging_end_date) {
                    Swal.fire({
                        icon: 'error',
                        title: 'Missing Tagging End Date',
                        text: 'Please select a Tagging End Date before saving.',
                        confirmButtonColor: '#d33',
                        customClass: 'sweet-alerts',
                    });
                    return;
                }

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // formData.append('user_id', inputValues.id);
                formData.append('people_name', inputValues.people_name);
                formData.append('people_cid', inputValues.people_cid);
                formData.append('people_id', people_id);
                formData.append('spoc_id', inputValues.spoc_id);

                formData.append('people_contact', inputValues.people_contact);
                formData.append('people_email', inputValues.people_email);
                formData.append('date_of_birth', inputValues.date_of_birth);
                formData.append('gender', inputValues.gender);
                formData.append('home_city', inputValues.Location);
                formData.append('aadhar_card_number', inputValues.aadhar_card_number);
                formData.append('tagging_start_date', inputValues.tagging_start_date);
                formData.append('tagging_end_date', inputValues.tagging_end_date);
                formData.append('is_active', inputValues.is_active);
                // formData.append('designation',inputValues.designation);
                // formData.append('department',inputValues.department);
                // formData.append('band',inputValues.band);
                // console.log(formData.toString());
                const response = await fetch(`${API_BASE_URL}/editTcsTaxiPeople`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
                const confirmation = await Swal.fire({
                    title: 'Confirm Tagging Date Addition',
                    html: '<span style="color: green;">Are you sure you want to add this tagging date for the employee? </span>',
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#d33',
                    confirmButtonText: 'Add',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    if (response.ok && data.success === '1') {
                        const message = data.response.message; // Corrected access to the success message
                        // console.log('Success Message:', message);
                        setModal1(false);
                        // window.location.reload();
                        navigate('/Admin/TaxiEmployee', { state: { message } });
                    } else {
                        const message2 = data.error;
                        alert(message2);
                        // console.log('Error Message:', message2);
                        // setModal1(false);
                        // // window.location.reload();
                        // navigate('/Admin/TaxiEmployee', { state: { message2 } });
                    }
                }
            }
        } catch (error) {
            // console.error('Error fetching data');
        }
    };
    const [serviceDates, setServiceDates] = useState<ServiceView[]>([]);
    const fetchServiceDates = async (event: any, id: any) => {
        event.preventDefault();
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // formData.append('admin_id', admin_id);
                formData.append('employee_id', id);

                const response = await fetch(`${API_BASE_URL}/getAllTCSEmployeeTaggingDates `, {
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
                if (responseData.success === '1') {
                    setServiceDates(responseData.response.Dates);
                    setModal4(true);
                } else if (responseData.success === '0') {
                    const message2 = 'No Service Date found!';
                    // alert(message2);
                    // console.log('Error Message:', message2);
                    // setModal4(true);
                    navigate('/Admin/TaxiEmployee', { state: { message2 } });
                } else {
                    // console.error('Error fetching data:', responseData.error);
                }
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
        }
    };
    const fetchData = async () => {
        try {
            if (access_token) {
                const user = 'cadmin';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user', user);

                const response = await fetch(`${API_BASE_URL}/getAllTcsTaxiEmployees`, {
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
                const data = responseData.response.People;
                // console.log(data);
                const bookings = data;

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
            month: '2-digit',
            year: 'numeric',
        };
        const formattedDate = date.toLocaleDateString('en-GB', options).replace(',', '');
        return formattedDate;
    };

    const fetchDownloadData = async (): Promise<any> => {
        try {
            if (access_token) {
                const user = 'cadmin';
                const Download = '1';

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user', user);
                formData.append('is_download', Download);

                const response = await fetch(`${API_BASE_URL}/getAllTcsTaxiEmployees`, {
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
                // const data = responseData.response.People;
                //   console.log(responseData);
                return responseData.response.People; // Return the AssCodes array
            }
        } catch (error) {
            // console.error('Error fetching data', error);
            throw error; // Ensure to throw the error to be caught in handleDownloadClick
        }
    };
    const handleDownloadClick = async () => {
        try {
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
        }
    };

    const downloadExcel = (data: any) => {
        const worksheet = XLSX.utils.json_to_sheet(data);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
        const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
        const blob = new Blob([excelBuffer], { type: 'application/octet-stream' });
        saveAs(blob, 'Employee.xlsx');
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

    const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>, id: string) => {
        const isChecked = event.target.checked;

        // Update the 'is_deleted' status immediately
        const updatedServiceDates = serviceDates.map((date) => (date.id === id ? { ...date, is_deleted: isChecked ? '0' : '1' } : date));
        // console.log(updatedServiceDates);

        // Update the service dates state
        setServiceDates(updatedServiceDates);
    };

    return (
        <div>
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
                                            <div className="text-sm font-bold">Tagging Employee</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => setModal1(false)}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-5 ml-3">
                                            <form className="space-y-3">
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalAssessmentCode" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Employee ID
                                                    </label>

                                                    <input
                                                        id="horizontalAssessmentCode"
                                                        type="text"
                                                        value={inputValues.people_cid}
                                                        onChange={(e) => handleInputChange('people_cid', e.target.value)}
                                                        className="form-input"
                                                        readOnly
                                                    />
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalCode_desc" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Name
                                                    </label>
                                                    <input
                                                        id="horizontalCode_desc"
                                                        type="text"
                                                        className="form-input"
                                                        value={inputValues.people_name}
                                                        onChange={(e) => handleInputChange('people_name', e.target.value)}
                                                    />
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalvalid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Email
                                                    </label>
                                                    <input
                                                        id="horizontalvalid"
                                                        type="email"
                                                        className="form-input"
                                                        value={inputValues.people_email}
                                                        onChange={(e) => handleInputChange('people_email', e.target.value)}
                                                    />
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="people_contact" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Contact Number
                                                    </label>
                                                    <input
                                                        id="people_contact"
                                                        type="text"
                                                        className="form-input"
                                                        value={inputValues.people_contact}
                                                        onChange={(e) => handleInputChange('people_contact', e.target.value)}
                                                        onKeyUp={(e) => {
                                                            if (!/^\d*$/.test(e.currentTarget.value)) {
                                                                e.currentTarget.value = e.currentTarget.value.replace(/\D/g, '');
                                                            }
                                                        }}
                                                    />
                                                </div>
                                                {errors.people_contact && <div className="error sm:pl-[calc(27%+0.5rem)] pl-0 ">{errors.people_contact}</div>}
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Gender
                                                    </label>
                                                    <select
                                                        id="ctnSelect1"
                                                        className="form-select text-white-dark"
                                                        value={inputValues.gender}
                                                        onChange={(e) => handleInputChange('gender', e.target.value)}
                                                        required
                                                    >
                                                        <option value="">Select</option>
                                                        <option value="Male">Male</option>
                                                        <option value="Female">Female</option>
                                                        <option value="Others">Others</option>
                                                    </select>
                                                </div>

                                                <div className="flex flex-row items-center w-full gap-1 sm:gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Select Spoc
                                                    </label>

                                                    {/* React Select component */}
                                                    <Select
                                                        id="horizontalSpocid"
                                                        className="Select input"
                                                        options={spocOptions} // options should look like { value: spoc_id, label: "spoc_name (subgroup_name)" }
                                                        onChange={(selectedOption: any) =>
                                                            handleInputChange('spoc_id', selectedOption?.value || '') // ✅ save ID instead of name
                                                        }
                                                        value={spocOptions.find((option) => option.value.toString() === inputValues.spoc_name)}
                                                        placeholder="Select Spoc"
                                                        required
                                                    />

                                                </div>
                                                {errors.spoc_name && <div className="error sm:pl-[calc(%+0.5rem)]  sm:text-sm mt-1">{errors.spoc_name}</div>}
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Tagging Start Date<span className="text-red-500">*</span>
                                                    </label>
                                                    <input
                                                        id="horizontalEmail"
                                                        type="date"
                                                        className="form-input"
                                                        value={inputValues.tagging_start_date}
                                                        onChange={(e) => handleInputChange('tagging_start_date', e.target.value)}
                                                    />
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Tagging End Date<span className="text-red-500">*</span>
                                                    </label>
                                                    <input
                                                        id="horizontalEmail"
                                                        type="date"
                                                        className="form-input"
                                                        value={inputValues.tagging_end_date}
                                                        onChange={(e) => handleInputChange('tagging_end_date', e.target.value)}
                                                    />
                                                </div>
                                                {/* <div className="flex sm:flex-row flex-col center">
                                                    <label htmlFor="horizontalSpocid" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Select Base Location City
                                                    </label>
                                                    <select
                                                        id="ctnSelect1"
                                                        className="form-select text-white-dark"
                                                        onChange={(e) => handle('Location', e.target.value)}
                                                        // onBlur={() => handleInputBlur('Location')}
                                                        // onChange={(e)=> handle}
                                                        value={inputValues.Location}
                                                        required
                                                    >
                                                        <option value="">Select Base Location City</option>
                                                        {cities.length > 0 &&
                                                            cities.map((city) => (
                                                                <option key={city.id} value={city.id}>
                                                                    {city.name}
                                                                </option>
                                                            ))}
                                                    </select>
                                                </div>
                                                <div className="flex sm:flex-row flex-col center">
                                                    <label htmlFor="horizontalvalidtill" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Date Of Birth
                                                    </label>
                                                    <input
                                                        id="horizontalvalidtill"
                                                        type="date"
                                                        className="form-input"
                                                        value={inputValues.date_of_birth}
                                                        onChange={(e) => handleInputChange('date_of_birth', e.target.value)}
                                                    />
                                                </div>
                                               
                                                <div className="flex sm:flex-row flex-col center">
                                                    <label htmlFor="horizontalvalidtill" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Adhar Card Number
                                                    </label>
                                                    <input
                                                        id="horizontalvalidtill"
                                                        type="text"
                                                        className="form-input"
                                                        value={inputValues.aadhar_card_number}
                                                        onChange={(e) => handleInputChange('aadhar_card_number', e.target.value)}
                                                    />
                                                </div>
                                                */}
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Is Active
                                                    </label>
                                                    <select
                                                        id="ctnSelect1"
                                                        className="form-select text-white-dark"
                                                        value={inputValues.is_active}
                                                        onChange={(e) => handleInputChange('is_active', e.target.value)}
                                                        required
                                                    >
                                                        <option value="1">Yes</option>
                                                        <option value="0">No</option>
                                                    </select>
                                                </div>
                                            </form>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-danger test2" onClick={() => setModal1(false)}>
                                                    Close
                                                </button>
                                                <button type="submit" className="btn btn-primary test2 ltr:ml-4 rtl:mr-4" onClick={handleEditTaxiEmployee}>
                                                    Submit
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
                    <Dialog as="div" open={modal2} onClose={() => setModal2(false)}>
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
                                    <Dialog.Panel as="div" className="panel border-0 p-0 rounded-lg overflow-hidden my-8 w-full max-w-lg text-black dark:text-white-dark">
                                        <div className="flex bg-[#fbfbfb] dark:bg-[#121c2c] items-center justify-between px-5 py-3">
                                            <div className="text-sm ">Add New Employee</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => setModal2(false)}>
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
                                                                    <label htmlFor="horizontalAssessmentCode" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        Employee ID
                                                                    </label>
                                                                    <div className="w-full sm:w-3/4">
                                                                        <input
                                                                            id="horizontalAssessmentCode"
                                                                            type="text"
                                                                            placeholder="Employee ID"
                                                                            value={inputValues.people_cid}
                                                                            onChange={(e) => handleInputChange('people_cid', e.target.value)}
                                                                            className="form-input"
                                                                        />

                                                                        {errors.people_cid && <div className="error sm:pl-[calc(%+0.5rem)]  sm:text-sm mt-1 ">{errors.people_cid}</div>}
                                                                    </div>
                                                                </div>
                                                                <div className="flex flex-row items-center w-full gap-4">
                                                                    <label htmlFor="horizontalCode_desc" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        Employee Name
                                                                    </label>
                                                                    <div className="w-full sm:w-3/4">
                                                                        <input
                                                                            id="horizontalCode_desc"
                                                                            type="text"
                                                                            placeholder="Employee Name"
                                                                            className="form-input"
                                                                            value={inputValues.people_name}
                                                                            onChange={(e) => handleInputChange('people_name', e.target.value)}
                                                                        />

                                                                        {errors.people_name && <div className="error sm:pl-[calc(%+0.5rem)]  sm:text-sm mt-1">{errors.people_name}</div>}
                                                                    </div>
                                                                </div>
                                                                <div className="flex flex-row items-center w-full gap-4">
                                                                    <label htmlFor="horizontalvalid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        Employee Email
                                                                    </label>
                                                                    <div className="w-full sm:w-3/4">
                                                                        <input
                                                                            id="horizontalvalid"
                                                                            type="email"
                                                                            placeholder="Employee Email"
                                                                            className="form-input"
                                                                            value={inputValues.people_email}
                                                                            onChange={(e) => handleInputChange('people_email', e.target.value)}
                                                                        />

                                                                        {errors.people_email && <div className="error sm:pl-[calc(%+0.5rem)]  sm:text-sm mt-1 ">{errors.people_email}</div>}
                                                                    </div>
                                                                </div>
                                                                <div className="flex flex-row items-center w-full gap-4">
                                                                    <label htmlFor="horizontalvalidtill" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        Employee Mobile
                                                                    </label>
                                                                    <div className="w-full sm:w-3/4">
                                                                        <input
                                                                            id="horizontalvalidtill"
                                                                            type="text"
                                                                            placeholder=" Employee Mobile"
                                                                            className="form-input"
                                                                            value={inputValues.people_contact}
                                                                            onChange={(e) => handleInputChange('people_contact', e.target.value)}
                                                                        />

                                                                        {errors.people_contact && <div className="error sm:pl-[calc(%+0.5rem)]  sm:text-sm mt-1">{errors.people_contact}</div>}
                                                                    </div>
                                                                </div>
                                                                <div className="flex flex-row items-center w-full gap-4">
                                                                    <label htmlFor="horizontalvalidtill" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        Select Base Location City
                                                                    </label>
                                                                    <div className="w-full sm:w-3/4">
                                                                        <Select
                                                                            id="ctnSelect1"
                                                                            className="Select input "
                                                                            onChange={handleChange}
                                                                            value={PickupOptions.find((option) => option.value === inputValues.Location)}
                                                                            options={PickupOptions}
                                                                            isSearchable={true} // Makes the dropdown searchable
                                                                            placeholder="Select Base Location City"
                                                                        />
                                                                        {errors.Location && <div className="error sm:pl-[calc(%+0.5rem)]  sm:text-sm mt-1 ">{errors.Location}</div>}
                                                                    </div>
                                                                </div>
                                                                <div className="flex flex-row items-center w-full gap-4">
                                                                    <label htmlFor="horizontalvalidtill" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        Date Of Birth
                                                                    </label>
                                                                    <div className="w-full sm:w-3/4">
                                                                        <input
                                                                            id="horizontalvalidtill"
                                                                            type="date"
                                                                            className="form-input"
                                                                            value={inputValues.date_of_birth}
                                                                            onChange={(e) => handleInputChange('date_of_birth', e.target.value)}
                                                                        />

                                                                        {errors.date_of_birth && <div className="error sm:pl-[calc(%+0.5rem)]  sm:text-sm mt-1 ">{errors.date_of_birth}</div>}
                                                                    </div>
                                                                </div>
                                                            </form>
                                                        </div>
                                                    )}
                                                    {activeTab === 2 && (
                                                        <div className="p-5 ml-3">
                                                            <form className="space-y-3">
                                                                <div className="flex flex-row items-center w-full gap-4">
                                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        Gender
                                                                    </label>
                                                                    <div className="w-full sm:w-3/4">
                                                                        <select
                                                                            id="ctnSelect1"
                                                                            className="form-select "
                                                                            value={inputValues.gender}
                                                                            onChange={(e) => handleInputChange('gender', e.target.value)}
                                                                            required
                                                                        >
                                                                            <option value="">Select</option>
                                                                            <option value="Male">Male</option>
                                                                            <option value="Female">Female</option>
                                                                            <option value="Others">Others</option>
                                                                        </select>

                                                                        {errors.gender && <div className="error sm:pl-[calc(%+0.5rem)]  sm:text-sm mt-1 ">{errors.gender}</div>}
                                                                    </div>
                                                                </div>
                                                                <div className="flex flex-row items-center w-full gap-4">
                                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        Select Spoc
                                                                    </label>
                                                                    <div className="w-full sm:w-3/4">
                                                                        {/* React Select component */}
                                                                        <Select
                                                                            id="horizontalSpocid"
                                                                            className="Select input"
                                                                            options={spocOptions}
                                                                            onChange={(selectedOption: any) => handleInputChange('spoc_name', selectedOption?.value || '')}
                                                                            // defaultInputValue={`${inputValues.spoc_name} (${inputValues.subgroup_name})`}

                                                                            value={spocOptions.find((option) => option.value.toString() === inputValues.spoc_name)}
                                                                            // placeholder="Select Spoc"
                                                                            required
                                                                        />
                                                                        {errors.spoc_name && <div className="error sm:pl-[calc(%+0.5rem)]  sm:text-sm mt-1">{errors.spoc_name}</div>}
                                                                    </div>
                                                                </div>

                                                                <div className="flex flex-row items-center w-full gap-4">
                                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        Tagging Start Date<span className="text-red-500">*</span>
                                                                    </label>
                                                                    <div className="w-full sm:w-3/4">
                                                                        <input
                                                                            id="horizontalEmail"
                                                                            type="date"
                                                                            placeholder=" "
                                                                            className="form-input"
                                                                            value={inputValues.tagging_start_date}
                                                                            onChange={(e) => handleInputChange('tagging_start_date', e.target.value)}
                                                                        />

                                                                        {errors.tagging_start_date && <div className="error sm:pl-[calc(%+0.5rem)]  sm:text-sm mt-1">{errors.tagging_start_date}</div>}
                                                                    </div>
                                                                </div>
                                                                <div className="flex flex-row items-center w-full gap-4">
                                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        Tagging End Date<span className="text-red-500">*</span>
                                                                    </label>
                                                                    <div className="w-full sm:w-3/4">
                                                                        <input
                                                                            id="horizontalEmail"
                                                                            type="date"
                                                                            placeholder=" "
                                                                            className="form-input"
                                                                            value={inputValues.tagging_end_date}
                                                                            onChange={(e) => handleInputChange('tagging_end_date', e.target.value)}
                                                                        />
                                                                        {errors.tagging_end_date && <div className="error sm:pl-[calc(%+0.5rem)]  sm:text-sm mt-1">{errors.tagging_end_date}</div>}
                                                                    </div>
                                                                </div>
                                                                <div className="flex flex-row items-center w-full gap-4">
                                                                    <label htmlFor="horizontalvalidtill" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        Adhar Card Number
                                                                    </label>
                                                                    <div className="w-full sm:w-3/4">
                                                                        <input
                                                                            id="horizontalvalidtill"
                                                                            type="text"
                                                                            className="form-input"
                                                                            placeholder="Adhar Card Number"
                                                                            value={inputValues.aadhar_card_number}
                                                                            onChange={(e) => handleInputChange('aadhar_card_number', e.target.value)}
                                                                        />
                                                                        {errors.aadhar_card_number && <div className="error sm:pl-[calc(%+0.5rem)]  sm:text-sm mt-1 ">{errors.aadhar_card_number}</div>}
                                                                    </div>
                                                                </div>
                                                                {/* <div className="flex sm:flex-row flex-col center">
                                                                    <label htmlFor="horizontalSpocid" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                        Is Active
                                                                    </label>
                                                                    <select
                                                                        id="ctnSelect1"
                                                                        className="form-select text-white-dark"
                                                                        value={inputValues.is_active}
                                                                        onChange={(e) => handleInputChange('is_active', e.target.value)}
                                                                        required
                                                                    >
                                                                        <option value="1">Yes</option>
                                                                        <option value="0">No</option>
                                                                    </select>
                                                                </div> */}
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
                                                        className="btn btn-primary ltr:ml-auto button_color rtl:mr-auto mr-2"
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
            {/* <div className="mb-5">
                <Transition appear show={modal3} as={Fragment}>
                    <Dialog as="div" open={modal3} onClose={() => setModal3(false)}>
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
                                            <div className="text-lg font-bold">Add Service Date</div>
                                            <button type="button" className="text-white-dark hover:text-dark" onClick={() => setModal3(false)}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-5">
                                            <form className="space-y-3">
                                                <div className="flex sm:flex-row flex-col center">
                                                    <label htmlFor="horizontalAssessmentCode" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Assessment Code
                                                    </label>
                                                    <input
                                                        id="horizontalAssessmentCode"
                                                        type="text"
                                                        value={inputValues.Assessment_Code}
                                                        onChange={(e) => handleInputChange('Assessment_Code', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div>
                                                <div className="flex sm:flex-row flex-col center">
                                                    <label htmlFor="horizontalCode_desc" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Code Description
                                                    </label>
                                                    <input
                                                        id="horizontalCode_desc"
                                                        type="text"
                                                        value={inputValues.Code_Desc}
                                                        onChange={(e) => handleInputChange('Code_Desc', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div>
                                                <div className="flex sm:flex-row flex-col center">
                                                    <label htmlFor="horizontalvalid" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Service Start Date
                                                    </label>
                                                    <input
                                                        id="horizontalvalid"
                                                        type="date"
                                                        className="form-input"
                                                        value={inputValues.Service_From}
                                                        onChange={(e) => handleInputChange('Service_From', e.target.value)}
                                                    />
                                                </div>
                                                <div className="flex sm:flex-row flex-col center">
                                                    <label htmlFor="horizontalvalidtill" className="mb-0 sm:w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Service End Date
                                                    </label>
                                                    <input
                                                        id="horizontalvalidtill"
                                                        type="date"
                                                        value={inputValues.Service_To}
                                                        onChange={(e) => handleInputChange('Service_To', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div>
                                            </form>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-danger test2" onClick={() => setModal3(false)}>
                                                    Close
                                                </button>
                                                <button type="button" className="btn btn-primary test2 ltr:ml-4 rtl:mr-4" onClick={handleservicedate}>
                                                    Save Changes
                                                </button>
                                            </div>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div> */}
            <div className="mb-5">
                <Transition appear show={modal4} as={Fragment}>
                    <Dialog as="div" open={modal4} onClose={() => setModal4(false)}>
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
                                    <Dialog.Panel as="div" className="panel my-4 max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                        <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                            <div className="text-sm font-bold">All Service Dates</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => setModal4(false)}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-5">
                                            <table className="w-full">
                                                <thead>
                                                    <tr className="theme_color text-white">
                                                        <th className="mb-3 mr-2 text-xs">Sr No.</th>
                                                        <th className="mb-3 mr-2  text-xs">Region Name</th>
                                                        <th className="mb-3 mr-2 text-xs">Spoc Name</th>
                                                        <th className="mb-3 mr-2 text-xs">Tagging Start Date</th>
                                                        <th className="mb-3 mr-2 text-xs">Tagging End Date</th>
                                                        <th className="mb-3 mr-2 text-xs">Status</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="table_border">
                                                    {serviceDates.map((date, index) => (
                                                        <tr key={date.id}>
                                                            <td className="mb-3 mr-2 text-xs">{index + 1}</td>
                                                            <td className="mb-3 mr-2 text-xs">{date.region_name}</td>
                                                            <td className="mb-3 mr-2 text-xs">{date.spoc_name}</td>
                                                            <td className="mb-3 mr-2 text-xs">{date.tagging_start_date}</td>
                                                            <td className="mb-3 mr-2 text-xs">{date.tagging_end_date}</td>
                                                            <td className="mb-3 mr-2 text-xs"><span className='text-red-600'>Inactive</span>
                                                                {/* <label className="flex items-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        checked={date.is_deleted === '0'} // '0' is Active, checked when Active
                                                                        onChange={(e) => handleCheckboxChange(e, date.id)} // Immediately update when checkbox is toggled
                                                                        className="mr-2"
                                                                    />
                                                                    <span
                                                                        style={{
                                                                            color: date.is_deleted === '0' ? 'green' : 'red', // Green for Active, Red for Inactive
                                                                            fontWeight: 'bold',
                                                                        }}
                                                                    >
                                                                        {date.is_deleted === '0' ? 'Active' : 'Inactive'}
                                                                    </span>
                                                                </label> */}
                                                            </td>
                                                            {/* <td className="mb-5 mr-5"> */}
                                                            {/* <div onClick={(event) => handleDelete(event, date.id)} style={{ cursor: 'pointer' }}>
                                                                    <IconTrash />
                                                                </div> */}
                                                            {/* </td> */}
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-primary  test2 ltr:ml-4 rtl:mr-4" onClick={() => setModal4(false)}>
                                                    Close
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
            {loading ? ( // Display loader if loading state is true
                <div className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-white bg-opacity-70">
                    <div className="theme loader mb-4">
                        <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                    </div>
                </div>
            ) : (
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
                            <IconUser className="w-10 h-5 px-1" />
                            Taxi Employees
                        </h5>
                        <div className="ltr:ml-auto rtl:mr-auto flex gap-2 grid lg:grid-cols-3">
                            <div>
                                <button className="btn btn-success button_color test2 mr-2" onClick={handleDownloadClick}>
                                    Download&nbsp;Employee&nbsp;List
                                </button>
                            </div>
                            <div>
                                <button className="btn btn-success button_color test2 mr-2 " onClick={() => setModal2(true)}>
                                    {/* Add&nbsp;New&nbsp;Group */}&nbsp;Add&nbsp;Employee&nbsp;
                                </button>
                            </div>
                            <input type="text" className="form-input shadow" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
                        </div>
                    </div>
                    <div className="datatables pt-0 bg-white dark:bg-[#191e3a]">
                        <DataTable
                            highlightOnHover
                            className="responsive-table whitespace-nowrap shadow-md table-striped table-hover table-bordered table-compact
                                                           border border-gray-300 dark:border-[#2c365d] rounded-sm overflow-hidden"
                            records={recordsData}
                            columns={[
                                {
                                    accessor: 'people_name',
                                    title: 'Employee Name',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Employee Name </span>
                                                    <span className="data">{row.people_name}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.people_name; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'people_cid',
                                    title: 'Employee ID',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Employee ID </span>
                                                    <span className="data">{row.people_cid}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.people_cid; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'people_email',
                                    title: 'Employee Email',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Employee Email </span>
                                                    <span className="data">{row.people_email}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.people_email; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'people_contact',
                                    title: 'Employee Mobile',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Employee Mobile </span>
                                                    <span className="data">{row.people_contact}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.people_contact; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'age',
                                    title: 'Age',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Age </span>
                                                    <span className="data">{row.age || 'NA'}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.age || 'NA'; // or return an empty string, or a different JSX element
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
                                                    <span className="label">Group Name </span>
                                                    <span className="data">{row.group_name}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.group_name; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'subgroup_name',
                                    title: 'Region',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label"> Region</span>
                                                    <span className="data">{row.subgroup_name}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.subgroup_name; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'spoc_name',
                                    title: 'SPOC Name',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Spoc Name </span>
                                                    <span className="data">{row.spoc_name}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.spoc_name; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'tagging_start_date',
                                    title: 'Start Date',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Start Date </span>
                                                    <span className="data">{formatDate(row.tagging_start_date)}</span>
                                                </div>
                                            );
                                        } else {
                                            return formatDate(row.tagging_start_date); // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'tagging_end_date',
                                    title: 'End Date',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">End Date </span>
                                                    <span className="data">{formatDate(row.tagging_end_date)}</span>
                                                </div>
                                            );
                                        } else {
                                            return formatDate(row.tagging_end_date); // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'is_active',
                                    title: 'Status',
                                    sortable: true,
                                    render: (rowData) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        const statuslabel = () => {
                                            if (rowData.is_active === '1') {
                                                return <span style={{ color: 'green' }}>Active</span>;
                                            } else if (rowData.is_active === '0') {
                                                return <span style={{ color: 'red' }}>InActive</span>;
                                            }
                                            return null;
                                        };
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Employee Email </span>
                                                    <span className="data">{statuslabel()}</span>
                                                </div>
                                            );
                                        } else {
                                            return statuslabel(); // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: '',
                                    title: 'Service Dates',
                                    sortable: true,
                                    render: (rowData) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Employee Email </span>
                                                    <span className="data">
                                                        <div onClick={() => handleEditClick(rowData)}>
                                                            <IconPlus className="datatable-icon" />
                                                        </div>
                                                        <div onClick={(event) => fetchServiceDates(event, rowData.id)}>
                                                            <IconEye className="datatable-icon" />
                                                        </div>
                                                    </span>
                                                </div>
                                            );
                                        } else {
                                            return (
                                                <div className="flex">
                                                    <div onClick={() => handleEditClick(rowData)}>
                                                        <IconPlus />
                                                    </div>
                                                    <div onClick={(event) => fetchServiceDates(event, rowData.id)}>
                                                        <IconEye />
                                                    </div>
                                                </div>
                                            ); // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                // {
                                //     accessor: 'edit',
                                //     title: 'Edit',
                                //     sortable: false,
                                //     render: (rowData) => {
                                //         const isMobileView = window.innerWidth <= 768;
                                //         if (isMobileView) {
                                //           return (
                                //             <div className="table-row">
                                //               <span className="label">Edit  </span>
                                //               <span className="data"onClick={() => handleEditClick(rowData)}>
                                //               <IconPencil className='datatable-icon' /></span>
                                //             </div>
                                //           );
                                //         } else {
                                //           return <div onClick={() => handleEditClick(rowData)}>
                                //           <IconPencil />
                                //       </div>; // or return an empty string, or a different JSX element
                                //         }
                                //       },

                                // },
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
                </div>
            )}
        </div>
    );
};

export default TaxiEmployee;
