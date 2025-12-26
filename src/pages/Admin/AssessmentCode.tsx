import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useRef, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../store';
import { setPageTitle } from '../../store/themeConfigSlice';
import IconBell from '../../components/Icon/IconBell';
import { useLocation, useNavigate } from 'react-router-dom';
import IconCode from '../../components/Icon/IconCode';
import IconPencil from '../../components/Icon/IconPencil';
import IconPlus from '../../components/Icon/IconPlus';
import IconEye from '../../components/Icon/IconEye';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '../../components/Icon/IconX';
import Swal from 'sweetalert2';
import IconLoader from '../../components/Icon/IconLoader';
import { API_BASE_URL } from '../API';
import IconTrash from '../../components/Icon/IconTrash';
import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx';
import useAuth from '../UseAuth';

interface RowData {
    [key: string]: string;
    assessment_code: string;
    code_desc: string;
    from_date: string;
    to_date: string;
    id: string;
    is_active: string;
}
interface InputState {
    Assessment_Code: string;
    Service_To: string;
    Service_From: string;
    Code_Desc: string;
    From_Date: string;
    To_Date: string;
    assessment_id: string;
    status: string;
}
interface ServiceView {
    id: string;
    valid_from: string;
    valid_till: string;
    is_deleted: string;
}
const Assessment: React.FC = () => {
    useAuth();

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Project Code'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');

    const [modal1, setModal1] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [modal3, setModal3] = useState(false);
    const [modal4, setModal4] = useState(false);
    const [modal5, setModal5] = useState(false);
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [filteredRecords, setFilteredRecords] = useState<RowData[]>([]);
    const [initialRecords, setInitialRecords] = useState<RowData[]>([]);
    const [recordsData, setRecordsData] = useState<RowData[]>([]);
    const [search, setSearch] = useState('');
    const admin_id = localStorage.getItem('admin_admin_id');
    const user_type = localStorage.getItem('userRole');
    const [errors, setErrors] = useState<Partial<InputState>>({});
    // console.log(admin_id);
    const has_project_code = localStorage.getItem('admin_has_project_code') || '';
    const has_assessment_code = localStorage.getItem('admin_has_assessment_codes') || '';
    const has_assessment_code_validity = localStorage.getItem('has_assessment_code_validity') || '';
    // console.log(has_assessment_code_validity)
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
    const access_token = localStorage.getItem('admin_access_token');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'reference_no', direction: 'asc' });
    const [loading, setLoading] = useState(true); // State to track loading

    const [inputValues, setInputValues] = useState<InputState>({
        Assessment_Code: '',
        assessment_id: '',
        Service_To: '',
        Service_From: '',
        Code_Desc: '',
        From_Date: '',
        To_Date: '',
        status: '',
    });

    const handleEditClick = (rowData: any) => {
        setInputValues({
            Assessment_Code: rowData.assessment_code,
            assessment_id: rowData.id,
            Service_To: rowData.service_to,
            Service_From: rowData.service_from,
            Code_Desc: rowData.code_desc,
            From_Date: rowData.from_date,
            To_Date: rowData.to_date,
            status: rowData.is_active,
        });
        setModal1(true);
    };
    const handleservice = (rowData: any) => {
        setInputValues({
            Assessment_Code: rowData.assessment_code,
            assessment_id: rowData.id,
            Service_To: '',
            Service_From: '',
            Code_Desc: rowData.code_desc,
            From_Date: rowData.from_date,
            To_Date: rowData.to_date,
            status: rowData.is_active,
        });
        setModal3(true);
    };

    const handleInputChange = async (fieldName: keyof InputState, value: string) => {
        setInputValues({
            ...inputValues,
            [fieldName]: value,
        });
        setErrors({
            ...errors,
            [fieldName]: '',
        });
    };
    // Min date for To_Date is one day after From_Date
    const minToDate = inputValues.From_Date ? new Date(inputValues.From_Date) : new Date();
    if (inputValues.From_Date) {
        minToDate.setDate(minToDate.getDate() + 1);
    }
    const minToDate2 = inputValues.From_Date ? new Date(inputValues.Service_From) : new Date();
    if (inputValues.Service_From) {
        minToDate.setDate(minToDate.getDate() + 1);
    }

    const validateForm = () => {
        const newErrors: Partial<InputState> = {};
        if (!inputValues.Code_Desc) newErrors.Code_Desc = 'Assessment Description is required';
        if (!inputValues.Assessment_Code) newErrors.Assessment_Code = 'Assessment Code / Project Code is required';
        if (has_assessment_code_validity == '1') {
            if (!inputValues.From_Date) newErrors.From_Date = 'From Date is required';
            if (!inputValues.To_Date) newErrors.To_Date = 'To Date is required';
        }
        if (has_assessment_code == '1') {
            if (!inputValues.Service_From) newErrors.Service_From = 'Service From Date is required';
            if (!inputValues.Service_To) newErrors.Service_To = 'Service To Date is required';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    useEffect(() => {
        // Fetch data from API
        fetchData();
    }, []);

    const handleSubmit = async (event: any) => {
        event.preventDefault();
        if (!validateForm()) return;
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('assessment_code', inputValues.Assessment_Code);
                formData.append('code_desc', inputValues.Code_Desc);
                formData.append('from_date', inputValues.From_Date);
                formData.append('to_date', inputValues.To_Date);
                if (has_assessment_code == '1') {
                    formData.append('service_from_date', inputValues.Service_From);
                    formData.append('service_to_date', inputValues.Service_To);
                } else {
                    formData.append('service_from_date', inputValues.From_Date);
                    formData.append('service_to_date', inputValues.To_Date);
                }
                // console.log(formData.toString());
                const confirmation = await Swal.fire({
                    title: 'Add project Code',
                    html: '<span style="color: green;">Are you sure you want to add project Code ?</span>',
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Add',
                    customClass: 'sweet-alerts',
                });
                const response = await fetch(`${API_BASE_URL}/addAssessmentCode`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                if (confirmation.isConfirmed) {
                    const data = await response.json();
                    // console.log('Response:', response);
                    // console.log('Data:', data);

                    if (response.ok && data.success === '1') {
                        const message = data.response.message; // Corrected access to the success message
                        // console.log('Success Message:', message);
                        setModal2(false);
                        window.location.reload();
                        setInputValues({
                            Assessment_Code: '',
                            assessment_id: '',
                            Service_To: '',
                            Service_From: '',
                            Code_Desc: '',
                            From_Date: '',
                            To_Date: '',
                            status: '',
                        });
                        navigate('/Admin/ProjectCode', { state: { message } });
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
            // console.log(error);
        }
    };
    const updateTableData = (assessmentId: any, updatedValues: any) => {
        // Update the recordsData state
        const updatedRecords = recordsData.map((record) => {
            if (record.assessment_id === assessmentId || record.id === assessmentId) {
                return {
                    ...record,
                    assessment_code: updatedValues.Assessment_Code,
                    code_desc: updatedValues.Code_Desc,
                    from_date: updatedValues.From_Date,
                    to_date: updatedValues.To_Date,
                    is_active: updatedValues.status,
                    // Add other fields as needed
                };
            }
            return record;
        });

        // Update the state that holds your records
        setRecordsData(updatedRecords);

        // Also update initialRecords if you're using it for filtering/sorting
        const updatedInitialRecords = initialRecords.map((record) => {
            if (record.assessment_id === assessmentId || record.id === assessmentId) {
                return {
                    ...record,
                    assessment_code: updatedValues.Assessment_Code,
                    code_desc: updatedValues.Code_Desc,
                    from_date: updatedValues.From_Date,
                    to_date: updatedValues.To_Date,
                    is_active: updatedValues.status,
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
                    updatedRecords = updatedRecords.map((record) => (record.assessment_id === update.assessment_id || record.id === update.assessment_id ? { ...record, ...update } : record));

                    updatedInitialRecords = updatedInitialRecords.map((record) =>
                        record.assessment_id === update.assessment_id || record.id === update.assessment_id ? { ...record, ...update } : record
                    );
                });

                setRecordsData(updatedRecords);
                setInitialRecords(updatedInitialRecords);
            }
        };

        loadSavedUpdates();
    }, []); // Empty dependency array means this runs once on mount
    const handleEditAssessment = async (e: any) => {
        e.preventDefault();
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('assessment_id', inputValues.assessment_id);
                formData.append('assessment_code', inputValues.Assessment_Code);
                formData.append('code_desc', inputValues.Code_Desc);
                formData.append('from_date', inputValues.From_Date);
                formData.append('to_date', inputValues.To_Date);
                formData.append('service_from_date', inputValues.Service_From);
                formData.append('service_to_date', inputValues.Service_To);
                formData.append('is_active', inputValues.status);

                const confirmation = await Swal.fire({
                    title: 'Edit Project Code',
                    html: '<span style="color: green;">Are you sure you want to edit this Project Code?</span>',
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#fe2712',
                    confirmButtonText: 'Edit',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    const response = await fetch(`${API_BASE_URL}/editAssessmentCode`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData,
                    });

                    const data = await response.json();

                    if (response.ok && data.success === '1') {
                        const message = data.response.message;

                        // Save to localStorage
                        const updatedData = {
                            ...inputValues,
                            updatedAt: new Date().toISOString(),
                        };
                        localStorage.setItem(`updatedAssessment_${inputValues.assessment_id}`, JSON.stringify(updatedData));

                        // Update the records data without reloading
                        updateTableData(inputValues.assessment_id, inputValues);

                        setModal1(false);

                        Swal.fire({
                            title: 'Success!',
                            text: 'Project code updated successfully!',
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
        } catch (error) {
            console.error('Error updating assessment:', error);
            Swal.fire({
                title: 'Error',
                text: 'An error occurred while updating the project code.',
                icon: 'error',
                customClass: 'sweet-alerts',
            });
        }
    };
    const fetchData = async () => {
        try {
            if (access_token && admin_id) {
                const user_type = 'cadmin';
                const show_all_assessment_codes = '0';

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('admin_id', admin_id);
                formData.append('user_type', user_type);
                formData.append('show_all_assessment_codes', show_all_assessment_codes);
                // formData.append('show_all_assessment_codes',show_all_assessment_codes);
                // console.log(formData.toString());
                const response = await fetch(`${API_BASE_URL}/getAllCodes`, {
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
                setLoading(false);
                // console.log(responseData);
                const data = responseData.response.AssCodes;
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
            year: 'numeric',
            month: 'short',
            day: '2-digit',
            weekday: 'long' as Intl.DateTimeFormatOptions['weekday'], // Ensure weekday is of the correct type
        };
        return date.toLocaleDateString('en-GB', options);
    };

    const handleActionClick = (rowData: RowData) => {
        // Navigate to home page with data
        navigate(`/admin/taxi-bookings/active-assigned/view/${rowData.id}`, { state: { rowData } });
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
            }, 3000);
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
            }, 3000);
            return () => clearTimeout(fadeTimer);
        }
    }, [location.state, navigate]);

    const [serviceDates, setServiceDates] = useState<ServiceView[]>([]);
    const fetchServiceDates = async (event: any, id: any) => {
        event.preventDefault();
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // formData.append('admin_id', admin_id);
                formData.append('assessment_id', id);

                const response = await fetch(`${API_BASE_URL}/getAllAssessmentServiceDates`, {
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
                if (responseData.success === '1') {
                    setServiceDates(responseData.response.Dates);
                    setModal5(true);
                } else if (responseData.success === '0') {
                    const message2 = 'No Assessment Service Date found!';
                    // console.log('Error Message:', message2);
                    setModal5(false);
                    navigate('/Admin/ProjectCode', { state: { message2 } });
                } else {
                    // console.error('Error fetching data:', responseData.error);
                }
            }
        } catch (error) {
            // console.error('Error fetching data:', error);
        }
    };

    const handleservicedate = async (event: any) => {
        event.preventDefault();
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('assessment_id', inputValues.assessment_id);
                formData.append('valid_from', inputValues.Service_From);
                formData.append('valid_till', inputValues.Service_To);

                // console.log(formData.toString());
                const response = await fetch(`${API_BASE_URL}/addAssessmentServiceDate`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const confirmation = await Swal.fire({
                    title: 'Add Service Date',
                    html: '<span style="color: green;">Are you sure you want to add service date ?</span>',
                    // text: 'Are you sure you want to add Service Date ?',
                    // icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#008000',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Add',
                    customClass: 'sweet-alerts',
                });

                if (confirmation.isConfirmed) {
                    const data = await response.json();
                    // console.log('Response:', response);
                    // console.log('Data:', data);

                    if (response.ok && data.success === '1') {
                        const message = data.response.message; // Corrected access to the success message
                        // console.log('Success Message:', message);
                        setModal3(false);
                        navigate('/Admin/ProjectCode', { state: { message } });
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
            // console.log(error);
        }
    };
    const [selectedAssessmentId, setSelectedAssessmentId] = useState<string | null>(null);

    const handleDelete = async (event: any, id: any) => {
        event.preventDefault();
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('assessment_id', id);

                const response = await fetch(`${API_BASE_URL}/deleteAssessmentServiceDates`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                // console.log(formData.toString());
                const data = await response.json();
                if (response.ok && data.success === '1') {
                    const message = 'Service Date Deleted!!!';
                    // console.log('Success Message:', message);
                    setModal5(false);
                    navigate('/Admin/ProjectCode', { state: { message } });
                } else {
                    const message2 = 'Service Date Was Not Deleted!!!';
                    Swal.fire({
                        // icon: 'error',
                        title: 'Something Went Wrong',
                        customClass: 'sweet-alerts',
                        text: message2, // Your error message
                    });
                }
            }
        } catch (error) {
            // console.error('Error deleting service date:', error);
        }
    };
    const fetchDownloadData = async (): Promise<any> => {
        try {
            if (access_token && admin_id) {
                const user_type = 'cadmin';
                const show_all_assessment_codes = '0';
                const Download = '1';

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('admin_id', admin_id);
                formData.append('user_type', user_type);
                formData.append('is_download', Download);
                formData.append('show_all_assessment_codes', show_all_assessment_codes);
                // console.log('Request Body:', formData.toString());

                const response = await fetch(`${API_BASE_URL}/getAllCodes`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const responseData = await response.json();
                //   console.log(responseData);
                return responseData.response.AssCodes; // Return the AssCodes array
            }
        } catch (error) {
            //   console.error('Error fetching data', error);
            throw error;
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

                // console.error('No data to download');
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
        saveAs(blob, 'Assessment-code.xlsx');
    };
    const handleModal = async () => {
        setModal1(false);
        setModal2(false);
        setModal3(false);
        setModal4(false);
        setModal5(false);
        setInputValues({
            Assessment_Code: '',
            assessment_id: '',
            Service_To: '',
            Service_From: '',
            Code_Desc: '',
            From_Date: '',
            To_Date: '',
            status: '',
        });
    };

    //Download the Basic excel sheet for a Bulk Booking
    const handleDownload = () => {
        const data = [
            {
                'Code Name': 'A123',
                'Code Description': 'Item A',

                // Status: 'Active',
            },
            {
                'Code Name': 'B123',
                'Code Description': 'Item B',

                // Status: 'Inactive',
            },
        ];

        const worksheet = XLSX.utils.json_to_sheet(data);

        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');

        const excelBuffer = XLSX.write(workbook, {
            bookType: 'xlsx',
            type: 'array',
        });

        // Save the file
        const fileData = new Blob([excelBuffer], {
            type: 'application/octet-stream',
        });

        saveAs(fileData, 'Sample.xlsx');
    };
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [file, setFile] = useState<File | null>(null);

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };
    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Validate file type
        if (!file.name.match(/\.(xlsx|xls)$/i)) {
            alert('Please upload an Excel file (.xlsx or .xls)');
            return;
        }

        try {
            if (!access_token) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Authentication Required',
                    text: 'Please log in to continue.',
                    customClass: 'sweet-alerts',
                    confirmButtonColor: '#f27474',
                });
                return;
            }

            const formData = new FormData();
            formData.append('excel_file', file);
            formData.append('access_token', access_token);

            const response = await fetch(`${API_BASE_URL}/addBulkAssessmentCodes`, {
                method: 'POST',
                body: formData,
                // Headers are automatically set by browser for FormData
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Upload failed');
            }

            const responseData = await response.json();
            // console.log('Upload successful:', responseData);
            Swal.fire({
                icon: 'success',
                title: 'Success!',
                text: 'File uploaded successfully!',
                confirmButtonColor: '#3085d6',
                customClass: 'sweet-alerts',
            }).then((result) => {
                if (result.isConfirmed) {
                    window.location.reload();
                }
            });

            // Clear the file input
            if (e.target) e.target.value = '';
        } catch (error) {
            console.error('Upload failed:', error);
            Swal.fire({
                icon: 'error',
                title: 'Upload Failed',
                text: error instanceof Error ? error.message : 'File upload failed. Please try again.',
                confirmButtonColor: '#d33',
                customClass: 'sweet-alerts',
            });
        }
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
                                            <div className="text-sm font-bold text-center get-text-middle">Add Project Code </div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={handleModal}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-5 ml-3">
                                            <form className="space-y-2" onSubmit={handleSubmit}>
                                                <div className="flex flex-row items-center w-full gap-2 sm:gap-4">
                                                    <label htmlFor="horizontalAssessment_Code" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Project Code<span className="text-red-500">*</span>
                                                    </label>

                                                    <input
                                                        id="horizontalAssessment_Code"
                                                        type="text"
                                                        placeholder="Project Code"
                                                        value={inputValues.Assessment_Code}
                                                        onChange={(e) => handleInputChange('Assessment_Code', e.target.value)}
                                                        className="form-input"
                                                    />
                                                    {/* {errors.Assessment_Code && <div className="text-red-500 test2">{errors.Assessment_Code}</div>} */}
                                                </div>
                                                {errors.Assessment_Code && <div className="error sm:pl-[calc(27%+0.5rem)]   sm:text-sm mt-1 ">{errors.Assessment_Code}</div>}
                                                <div className="flex flex-row items-center w-full gap-2  sm:gap-4">
                                                    <label htmlFor="horizontalCode_desc" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Code Description<span className="text-red-500">*</span>
                                                    </label>

                                                    <input
                                                        id="horizontalCode_desc"
                                                        type="text"
                                                        placeholder="Code Description"
                                                        value={inputValues.Code_Desc}
                                                        onChange={(e) => handleInputChange('Code_Desc', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div>
                                                {errors.Code_Desc && <div className="error sm:pl-[calc(27%+0.5rem)]   sm:text-sm mt-1">{errors.Code_Desc}</div>}

                                                {has_assessment_code_validity == '1' && (
                                                    <>
                                                        <div className="flex flex-row items-center w-full gap-7 sm:gap-4">
                                                            <label htmlFor="horizontalFrom_Date" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                From Date<span className="text-red-500">*</span>
                                                            </label>

                                                            <input
                                                                id="horizontalFrom_Date"
                                                                type="date"
                                                                className="form-input "
                                                                value={inputValues.From_Date}
                                                                onChange={(e) => handleInputChange('From_Date', e.target.value)}
                                                            />
                                                        </div>
                                                        {errors.From_Date && <div className="error sm:pl-[calc(27%+0.5rem)]  sm:text-sm mt-1 ">{errors.From_Date}</div>}
                                                        <div className="flex flex-row items-center w-full gap-7 sm:gap-4">
                                                            <label htmlFor="horizontalTo_Date" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                To Date<span className="text-red-500">*</span>
                                                            </label>

                                                            <input
                                                                id="horizontalTo_Date"
                                                                type="date"
                                                                className="form-input"
                                                                value={inputValues.To_Date}
                                                                onChange={(e) => handleInputChange('To_Date', e.target.value)}
                                                                min={inputValues.From_Date ? new Date(minToDate).toISOString().split('T')[0] : ''}
                                                            />
                                                        </div>
                                                        {errors.To_Date && <div className="error sm:pl-[calc(27%+0.5rem)]  sm:text-sm mt-1">{errors.To_Date}</div>}
                                                    </>
                                                )}

                                                {has_assessment_code == '1' && (
                                                    <>
                                                        <div className="flex flex-row items-center w-full gap-7 sm:gap-4">
                                                            <label htmlFor="horizontalService_From" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                Service From Date<span className="text-red-500">*</span>
                                                            </label>

                                                            <input
                                                                id="horizontalService_From"
                                                                type="date"
                                                                className="form-input "
                                                                value={inputValues.Service_From}
                                                                onChange={(e) => handleInputChange('Service_From', e.target.value)}
                                                            />
                                                        </div>
                                                        {errors.Service_From && <div className="error sm:pl-[calc(27%+0.5rem)]   sm:text-sm mt-1 ">{errors.Service_From}</div>}
                                                        <div className="flex flex-row items-center w-full gap-7 sm:gap-4">
                                                            <label htmlFor="horizontalService_To" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                Service To Date<span className="text-red-500">*</span>
                                                            </label>
                                                            <input
                                                                id="horizontalService_To"
                                                                type="date"
                                                                className="form-input"
                                                                value={inputValues.Service_To}
                                                                onChange={(e) => handleInputChange('Service_To', e.target.value)}
                                                                min={inputValues.Service_From ? new Date(minToDate2).toISOString().split('T')[0] : ''}
                                                            />
                                                        </div>
                                                        {errors.Service_To && <div className="error sm:pl-[calc(27%+0.5rem)]  sm:text-sm mt-1 ">{errors.Service_To}</div>}
                                                    </>
                                                )}
                                                <div className="mt-8 flex items-center justify-end">
                                                    <button type="button" className="btn btn-danger danger test2" onClick={handleModal}>
                                                        Close
                                                    </button>
                                                    <button type="submit" className="btn btn-primary button_color test2 ltr:ml-4 rtl:mr-4">
                                                        Add Code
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
                                            <div className="text-sm font-bold">Edit Project Code</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={handleModal}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-5  ml-3">
                                            <form className="space-y-3">
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalAssessmentCode" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Project Code
                                                    </label>
                                                    <input
                                                        id="horizontalAssessmentCode"
                                                        type="text"
                                                        value={inputValues.Assessment_Code}
                                                        onChange={(e) => handleInputChange('Assessment_Code', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalCode_desc" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Code Description
                                                    </label>
                                                    <input
                                                        id="horizontalCode_desc"
                                                        type="text"
                                                        className="form-input"
                                                        value={inputValues.Code_Desc}
                                                        onChange={(e) => handleInputChange('Code_Desc', e.target.value)}
                                                    />
                                                </div>
                                                {has_assessment_code_validity == '1' && (
                                                    <>
                                                        <div className="flex flex-row items-center w-full gap-7 sm:gap-4">
                                                            <label htmlFor="horizontalvalid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                Valid Form
                                                            </label>
                                                            <input
                                                                id="horizontalvalid"
                                                                type="date"
                                                                className="form-input"
                                                                value={inputValues.From_Date}
                                                                onChange={(e) => handleInputChange('From_Date', e.target.value)}
                                                            />
                                                        </div>
                                                        <div className="flex flex-row items-center w-full  gap-7 sm:gap-4">
                                                            <label htmlFor="horizontalvalidtill" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                                Valid till
                                                            </label>
                                                            <input
                                                                id="horizontalvalidtill"
                                                                type="date"
                                                                className="form-input"
                                                                value={inputValues.To_Date}
                                                                onChange={(e) => handleInputChange('To_Date', e.target.value)}
                                                                min={inputValues.From_Date ? new Date(minToDate).toISOString().split('T')[0] : ''}
                                                            />
                                                        </div>
                                                    </>
                                                )}
                                                <div className="flex flex-row items-center w-full gap-7 sm:gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Status
                                                    </label>
                                                    <select
                                                        id="ctnSelect1"
                                                        className="form-select text-white-dark"
                                                        value={inputValues.status}
                                                        onChange={(e) => handleInputChange('status', e.target.value)}
                                                        required
                                                    >
                                                        <option value="1">Yes</option>
                                                        <option value="0">No</option>
                                                    </select>
                                                </div>
                                            </form>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-danger danger test2" onClick={handleModal}>
                                                    Cancel
                                                </button>
                                                <button type="button" className="btn btn-primary button_color test2 ltr:ml-4 rtl:mr-4" onClick={handleEditAssessment}>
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
                <Transition appear show={modal3} as={Fragment}>
                    <Dialog as="div" open={modal3} onClose={() => setModal3(true)}>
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
                                            <div className="text-sm font-bold">Add Service Date</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={handleModal}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-5 ml-3">
                                            <form className="space-y-3">
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalAssessmentCode" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Assessment Code / Project Code
                                                    </label>
                                                    <input
                                                        id="horizontalAssessmentCode"
                                                        type="text"
                                                        value={inputValues.Assessment_Code}
                                                        onChange={(e) => handleInputChange('Assessment_Code', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalCode_desc" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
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
                                                <div className="flex flex-row items-center w-full gap-7 sm:gap-4">
                                                    <label htmlFor="horizontalvalid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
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
                                                <div className="flex flex-row items-center w-full gap-7 sm:gap-4">
                                                    <label htmlFor="horizontalvalidtill" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Service End Date
                                                    </label>
                                                    <input
                                                        id="horizontalvalidtill"
                                                        type="date"
                                                        value={inputValues.Service_To}
                                                        onChange={(e) => handleInputChange('Service_To', e.target.value)}
                                                        className="form-input"
                                                        min={inputValues.Service_From ? new Date(minToDate2).toISOString().split('T')[0] : ''}
                                                    />
                                                </div>
                                            </form>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-danger danger test2" onClick={handleModal}>
                                                    Close
                                                </button>
                                                <button type="button" className="btn btn-primary button_color test2 ltr:ml-4 rtl:mr-4" onClick={handleservicedate}>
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
                            <IconCode className="w-10 h-5 px-1" />
                            Project Code
                        </h5>

                        <div className="grid lg:grid-cols-5 ltr:ml-auto rtl:mr-auto flex gap-2">
                            {has_assessment_code_validity === '0' && (
                                <div>
                                    <button className="btn btn-success button_color ml-2  " onClick={handleDownload}>
                                        Download&nbsp;Sample&nbsp;Sheet
                                    </button>
                                </div>
                            )}
                            {has_assessment_code_validity === '0' && (
                                <div>
                                    {/* Hidden file input */}
                                    <input type="file" ref={fileInputRef} onChange={handleFileChange} style={{ display: 'none' }} accept=".xlsx, .xls" />

                                    {/* Upload button that triggers the hidden file input */}
                                    <button className="btn btn-success button_color" onClick={handleUploadClick}>
                                        Upload&nbsp;Sample&nbsp;Sheet
                                    </button>
                                </div>
                            )}
                            <div>
                                <button className="btn btn-success button_color test2 mr-3" onClick={handleDownloadClick} disabled={buttonDisabled}>
                                    Download&nbsp;Code&nbsp;List
                                </button>
                            </div>
                            <div>
                                <button className="btn btn-success button_color ml-2  " onClick={() => setModal2(true)}>
                                    Add&nbsp;Project&nbsp;Code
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
                                    accessor: 'assessment_code',
                                    title: 'Code Name',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Code Name </span>
                                                    <span className="data">{row.assessment_code}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.assessment_code; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'code_desc',
                                    title: 'Code description',
                                    sortable: true,
                                    render: (row) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Code description </span>
                                                    <span className="data">{row.code_desc}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.code_desc; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                ...(has_assessment_code_validity == '1'
                                    ? [
                                        {
                                            accessor: 'from_date',
                                            title: 'Valid From',
                                            sortable: true,
                                            render: (row: any) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                    return (
                                                        <div className="table-row">
                                                            <span className="label">Valid From </span>
                                                            <span className="data">{formatDate(row.from_date)}</span>
                                                        </div>
                                                    );
                                                } else {
                                                    return formatDate(row.from_date); // or return an empty string, or a different JSX element
                                                }
                                            },
                                        },
                                        {
                                            accessor: 'to_date',
                                            title: 'Valid Till',
                                            sortable: true,
                                            render: (row: any) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                    return (
                                                        <div className="table-row">
                                                            <span className="label">Valid Till </span>
                                                            <span className="data">{formatDate(row.to_date)}</span>
                                                        </div>
                                                    );
                                                } else {
                                                    return formatDate(row.to_date); // or return an empty string, or a different JSX element
                                                }
                                            },
                                        },
                                    ]
                                    : []),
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
                                                    <span className="label">Status </span>
                                                    <span className="data">{statuslabel()}</span>
                                                </div>
                                            );
                                        } else {
                                            return statuslabel(); // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                ...(has_project_code !== '1'
                                    ? [
                                        {
                                            accessor: '',
                                            title: 'Service Dates',
                                            sortable: true,
                                            render: (rowData: any) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                    return (
                                                        <div className="table-row">
                                                            <span className="label">Service Dates </span>
                                                            <span className="data">
                                                                <div onClick={() => handleservice(rowData)}>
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
                                                            <div onClick={() => handleservice(rowData)}>
                                                                <IconPlus className="datatable-icon" />
                                                            </div>
                                                            <div onClick={(event) => fetchServiceDates(event, rowData.id)}>
                                                                <IconEye className="datatable-icon" />
                                                            </div>
                                                        </div>
                                                    ); // or return an empty string, or a different JSX element
                                                }
                                            },
                                        },
                                    ]
                                    : []),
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
                </div>
            )}

            <div className="mb-5">
                <Transition appear show={modal5} as={Fragment}>
                    <Dialog as="div" open={modal5} onClose={() => setModal5(false)}>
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
                                            <div className="text-sm font-bold">All Service Dates</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={() => setModal5(false)}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-5">
                                            <table>
                                                <thead>
                                                    <tr>
                                                        <th className="mb-5 mr-5 text-xs">Sr No.</th>
                                                        <th className="mb-5 mr-5 text-xs">Service Start Date</th>
                                                        <th className="mb-5 mr-5 text-xs">Service End Date</th>
                                                        <th className="mb-5 mr-5 text-xs">Status</th>
                                                        <th className="mb-5 mr-5 text-xs">Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="table_border">
                                                    {serviceDates.map((date, index) => (
                                                        <tr key={date.id}>
                                                            <td className="mb-5 mr-5 text-xs">{index + 1}</td>
                                                            <td className="mb-5 mr-5 text-xs">{formatDate(date.valid_from)}</td>
                                                            <td className="mb-5 mr-5 text-xs">{formatDate(date.valid_till)}</td>
                                                            <td className="mb-5 mr-5 text-xs">{date.is_deleted === '0' ? 'Active' : 'Deleted'}</td>
                                                            <td className="mb-5 mr-5 text-xs">
                                                                <div onClick={(event) => handleDelete(event, date.id)} style={{ cursor: 'pointer' }}>
                                                                    <IconTrash />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-primary test2 ltr:ml-4 rtl:mr-4" onClick={() => setModal5(false)}>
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
        </div>
    );
};

export default Assessment;
