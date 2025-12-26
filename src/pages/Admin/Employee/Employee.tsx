import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../../store';
import { setPageTitle } from '../../../store/themeConfigSlice';
import IconBell from '../../../components/Icon/IconBell';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import IconCode from '../../../components/Icon/IconCode';
import IconPencil from '../../../components/Icon/IconPencil';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '../../../components/Icon/IconX';
import withReactContent from 'sweetalert2-react-content';
import Swal from 'sweetalert2';
import IconLoader from '../../../components/Icon/IconLoader';
import IconMenuMore from '../../../components/Icon/Menu/IconMenuMore';
import IconPlus from '../../../components/Icon/IconPlus';
import { API_BASE_URL } from '../../API';
import { saveAs } from 'file-saver';
import Select, { ActionMeta, MultiValue, StylesConfig } from 'react-select';
import * as XLSX from 'xlsx';
import IconUser from '../../../components/Icon/IconUser';
import useAuth from '../../UseAuth';
import CreatableSelect from 'react-select/creatable';
// import { IconEye } from './@tabler/icons-react';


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
    designation_id: string;
}
interface PickupOption {
    value: string;
    label: string;
}
interface DesignationOptions {
    value: string;
    label: string;
}
interface InputState {
    designation: any;
    reporting_manager_id: any;
    people_name: string;
    people_email: string;
    people_cid: string;
    people_contact: string;
    gender: string;
    date_of_birth: string;
    aadhar_card_number: string;
    is_active: string;
    spoc_name: string;
    spoc_id: string;
    Location: string;
    Age: string;
    band: string;
    department: string;
    designation_id: string;
    id: string;
    has_booking_access: string[];
    subgroup_name: string;
    designation_name: string;
    reporting_manager_name: string;
}
interface City {
    id: number;
    name: string;
    place_id: string;
}
interface Spoc {
    id: number;
    user_name: string;
    subgroup_name: string;
}
interface serviceoption {
    service_name: any;
    value: string;
    id: number;
    service_id: string;
}

const Employee: React.FC = () => {
    useAuth();
    const dispatch = useDispatch();
    // const navigate = useNavigate();

    useEffect(() => {
        dispatch(setPageTitle('Employee'));
    }, [dispatch]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass === 'rtl');
    const navigate = useNavigate();
    const [modal1, setModal1] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    // const [tourType, setTourType] = useState([]);
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [filteredRecords, setFilteredRecords] = useState<RowData[]>([]);
    const [initialRecords, setInitialRecords] = useState<RowData[]>([]);
    const [recordsData, setRecordsData] = useState<RowData[]>([]);
    const [search, setSearch] = useState('');
    const [cities, setCities] = useState<City[]>([]);
    const access_token = localStorage.getItem('admin_access_token');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'reference_no', direction: 'asc' });
    const [loading, setLoading] = useState(true); // State to track loading
    const currentRole = localStorage.getItem('currentRole');
    const has_reporting_manager = localStorage.getItem(`${currentRole}_has_reporting_manager`) || '';
    const admin_id = localStorage.getItem(`${currentRole}_admin_id`) || '';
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
    const generateEmployeeId = () => {
        return Math.floor(1000000000 + Math.random() * 9000000000).toString();
    };
    const generateDefaultEmail = () => {
        const now = new Date();

        const timestamp =
            now.getFullYear().toString() +
            String(now.getMonth() + 1).padStart(2, "0") +
            String(now.getDate()).padStart(2, "0") +
            String(now.getHours()).padStart(2, "0") +
            String(now.getMinutes()).padStart(2, "0") +
            String(now.getSeconds()).padStart(2, "0");

        return `${timestamp}@cotrav.co`;
    };

    const [inputValues, setInputValues] = useState<InputState>(() => {
        const baseState: InputState = {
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
            designation_id: '',
            id: '',
            spoc_id: '',
            subgroup_name: '',
            has_booking_access: [],
            designation: '',
            reporting_manager_id: '',
            reporting_manager_name: '',
            designation_name: '',
        };

        if (String(admin_id) === "13") {
            return {
                ...baseState,
                // override only what you need
                people_email: generateDefaultEmail(),
                people_cid: generateEmployeeId(),
                // gender: "Male",
                // date_of_birth: '1992-02-13',
            };
        } else {
            return baseState;
        }
    });


    useEffect(() => {
        // Fetch data from API
        fetchData();
    }, []);

    const handleViewClick = (rowData: any) => {
        localStorage.setItem("people_id", rowData.id);
        console.log("people_id");

        navigate("/Employee/Details", { state: rowData });
    };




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

    const [errors, setErrors] = useState<Partial<InputState>>({});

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
        label: `${spoc.user_name} (${spoc.user_cid})`,
    }));

    const [designation, setdesignation] = useState<DesignationOptions[]>([]);
    const [selectedDesignationId, setSelectedDesignationId] = useState<any | null>(null);
    useEffect(() => {
        fetchdesignationData();
    }, []);

    const fetchdesignationData = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                // formData.append('access_token', access_token);
                formData.append('admin_id', admin_id);
                const response = await fetch(`${API_BASE_URL}/allDesignations`, {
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
                const formatted: DesignationOptions[] = responseData.result.map((designation: any) => ({
                    value: designation.id,
                    label: designation.name,
                }));
                setdesignation(formatted);
                // console.log(designation)
            }
        } catch (error) {
            console.error('Error fetching Spocs:', error);
        }
    };
    const handledesignation = (selectedOption: any | null) => {
        setSelectedDesignationId(selectedOption); // Update the selected designation ID
            setErrors((prev: any) => ({
        ...prev,
        designation: selectedOption ? "" : "Designation is required"
    }));
        // console.log(selectedOption ? selectedOption.value : selectedOption); // Log the selected ID
    };
    const handleCreateDesignation = (inputValue: string) => {
        const newOption = { value: inputValue, label: inputValue };
        setdesignation((prev) => [...prev, newOption]); // Add new option to state
        handledesignation(newOption); // Select newly created option
    };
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

    const [serviceTypeOptions, setServiceTypeOptions] = useState<serviceoption[]>([]);
    const [selectedServiceTypes, setSelectedServiceTypes] = useState([]);
    useEffect(() => {
        // Fetch service types from the API
        const fetchServiceTypes = async () => {
            try {
                if (access_token) {
                    const formData = new URLSearchParams();
                    const user_type = 'admin';
                    formData.append('user_type', user_type);
                    formData.append('access_token', access_token);

                    const response = await fetch(`${API_BASE_URL}/getAllServiceTypesCotrav`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();

                    const formatted: serviceoption[] = data.response.ServiceTypes.map((service: any) => ({
                        value: service.id,
                        label: service.service_name,
                    }));
                    setServiceTypeOptions(formatted);
                    // console.log(formatted)
                }
            } catch (error) {
                console.error('Error fetching service types:', error);
            }
        };

        fetchServiceTypes();
    }, []);

    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    // const handleSelectChange = (
    //     selectedOptions: MultiValue<serviceoption>, // Correctly type the options
    //     actionMeta: ActionMeta<serviceoption> // Add the action meta parameter if needed
    // ) => {
    //     const ids = selectedOptions.map((option) => option.value);
    //     setSelectedIds(ids);
    // };
    const handleSelectChange = (
        selectedOptions: MultiValue<serviceoption>, // Correctly type the options
        actionMeta: ActionMeta<serviceoption> // Add the action meta parameter if needed
    ) => {
        const ids = selectedOptions.map((option) => option.value);
        setSelectedIds(ids);
        setInputValues((prevValues) => ({
            ...prevValues,
            has_booking_access: ids, // Correct: `has_booking_access` is a string[]
        }));

        setErrors((prevErrors) => ({
            ...prevErrors,
            has_booking_access: [], // Clear the error by setting it to an empty array
        }));
    };
    const containerClass = selectedIds.length > 0 ? 'mb-4' : '';
    const stylecustom = {
        control: (base: any, state: any) => ({
            ...base,
            minHeight: selectedIds.length > 4 ? '48px' : '25px', // Adjust height
            overflowY: 'auto', // Allow scrolling if needed
        }),
        valueContainer: (base: any) => ({
            ...base,
            maxHeight: '100px', // Limit max height for selected values
            overflowY: selectedIds.length > 4 ? 'auto' : 'hidden', // Enable scrolling
        }),
        option: (base: any, state: any) => ({
            ...base,
            fontSize: '12px', // Set font size for option text
            color: state.isSelected ? 'white' : 'black', // Adjust text color based on selection
            backgroundColor: state.isSelected ? '#007BFF' : 'white', // Adjust background color for selected option
            '&:hover': {
                backgroundColor: '#f0f0f0', // Background color on hover
            },
        }),
    };
    const updateTableData = (peopleCid: any, updatedValues: any) => {
        // Get the current record to preserve calculated fields
        const currentRecord = recordsData.find(record =>
            record.people_cid === peopleCid || record.id === peopleCid
        );

        // Calculate age from date_of_birth
        const calculateAge = (dob: string) => {
            if (!dob) return 'NA';
            const birthDate = new Date(dob);
            const today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();
            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            return age.toString();
        };

        // Update the recordsData state
        const updatedRecords = recordsData.map((record) => {
            if (record.people_cid === peopleCid || record.id === peopleCid) {
                return {
                    ...record,
                    people_cid: updatedValues.people_cid,
                    people_contact: updatedValues.people_contact,
                    people_email: updatedValues.people_email,
                    is_active: updatedValues.is_active, // Changed from 'status' to 'is_active'
                    people_name: updatedValues.people_name,
                    spoc_id: updatedValues.spoc_id,
                    spoc_name: updatedValues.spoc_name || record.spoc_name, // Preserve spoc_name
                    designation_name: selectedDesignationId?.label || updatedValues.designation_name || record.designation_name,
                    age: calculateAge(updatedValues.date_of_birth) || record.age,
                    date_of_birth: updatedValues.date_of_birth,
                    gender: updatedValues.gender,
                    Location: updatedValues.Location,
                    aadhar_card_number: updatedValues.aadhar_card_number,
                    // Add other fields as needed
                };
            }
            return record;
        });

        // Update the state that holds your records
        setRecordsData(updatedRecords);

        // Also update initialRecords if you're using it for filtering/sorting
        const updatedInitialRecords = initialRecords.map((record) => {
            if (record.people_cid === peopleCid || record.id === peopleCid) {
                return {
                    ...record,
                    people_cid: updatedValues.people_cid,
                    people_contact: updatedValues.people_contact,
                    people_email: updatedValues.people_email,
                    is_active: updatedValues.is_active, // Changed from 'status' to 'is_active'
                    people_name: updatedValues.people_name,
                    spoc_id: updatedValues.spoc_id,
                    spoc_name: updatedValues.spoc_name || record.spoc_name,
                    designation_name: selectedDesignationId?.label || updatedValues.designation_name || record.designation_name,
                    age: calculateAge(updatedValues.date_of_birth) || record.age,
                    date_of_birth: updatedValues.date_of_birth,
                    gender: updatedValues.gender,
                    Location: updatedValues.Location,
                    aadhar_card_number: updatedValues.aadhar_card_number,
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

            // Loop through all localStorage keys - changed to employee-specific keys
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && key.startsWith('updatedEmployee_')) {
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
                    // Calculate age for saved updates
                    const calculateAge = (dob: string) => {
                        if (!dob) return 'NA';
                        const birthDate = new Date(dob);
                        const today = new Date();
                        let age = today.getFullYear() - birthDate.getFullYear();
                        const monthDiff = today.getMonth() - birthDate.getMonth();
                        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                            age--;
                        }
                        return age.toString();
                    };

                    updatedRecords = updatedRecords.map((record) =>
                        (record.people_cid === update.people_cid || record.id === update.people_cid)
                            ? {
                                ...record,
                                ...update,
                                age: calculateAge(update.date_of_birth) || record.age
                            }
                            : record
                    );

                    updatedInitialRecords = updatedInitialRecords.map((record) =>
                        (record.people_cid === update.people_cid || record.id === update.people_cid)
                            ? {
                                ...record,
                                ...update,
                                age: calculateAge(update.date_of_birth) || record.age
                            }
                            : record
                    );
                });

                setRecordsData(updatedRecords);
                setInitialRecords(updatedInitialRecords);
            }
        };

        loadSavedUpdates();
    }, []); // Empty dependency array means this runs once on mount

    useEffect(() => {
        fetchCities();
    }, []);
    const handleSumbit = async () => {
        try {

            if (!validateForm2()) return;

            const confirmation = await Swal.fire({
                title: 'Edit Employee Details',
                html: '<span style="color: green;">Are you sure you want to edit employee details ?</span><br/> <span>(Please ask the employee to re-login to reflect the changes)</span>',
                // icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#008000',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Edit',
                customClass: 'sweet-alerts',
            });
            // if(!confirmation.isConfirmed){
            //     return null;
            // }
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('people_id', inputValues.id);
                formData.append('people_name', inputValues.people_name);
                formData.append('people_cid', inputValues.people_cid);
                formData.append('spoc_id', inputValues.spoc_id);
                formData.append('people_contact', inputValues.people_contact);
                formData.append('people_email', inputValues.people_email);
                formData.append('date_of_birth', inputValues.date_of_birth);
                formData.append('gender', inputValues.gender);
                formData.append('home_city', inputValues.Location);
                formData.append('aadhar_card_number', inputValues.aadhar_card_number);
                formData.append('is_active', inputValues.is_active);
                if (selectedDesignationId) {
                    if (!selectedDesignationId?.__isNew__) formData.append('designation_id', selectedDesignationId.value || '');
                    else formData.append('designation_name', selectedDesignationId.value || '');
                } else {
                    formData.append('designation_id', inputValues.designation || '');
                }
                // console.log('end');
                const hasBookingAccess =
                    selectedIds.length > 0
                        ? selectedIds // Use updated values if selected
                        : inputValues.has_booking_access; // Use default values if unchanged
                // console.log('hello');
                formData.append('has_booking_access', JSON.stringify(hasBookingAccess));
                formData.append('reporting_manager_id', inputValues.reporting_manager_id);
                // console.log(formData.toString());
                const response = await fetch(`${API_BASE_URL}/editPeople`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
                //    console.log(data)

                if (confirmation.isConfirmed) {
                    if (response.ok && data.success === '1') {
                        const message = data.response.message; // Corrected access to the success message
                        // console.log('Success Message:', message);
                        const updatedData = {
                            ...inputValues,
                            // Include calculated fields
                            spoc_name: inputValues.spoc_name, // Make sure this is set in your form
                            designation_name: selectedDesignationId?.label || inputValues.designation_name,
                            age: calculateAge(inputValues.date_of_birth), // Add calculateAge function
                            updatedAt: new Date().toISOString(),
                        };

                        localStorage.setItem(`updatedEmployee_${inputValues.people_cid}`, JSON.stringify(updatedData));

                        // Update the records data without reloading
                        updateTableData(inputValues.people_cid, updatedData);

                        setModal1(false);

                        Swal.fire({
                            title: 'Success!',
                            text: 'Employee details updated successfully!',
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
            console.error('Error updating employee:', error);
            Swal.fire({
                title: 'Error',
                text: 'An error occurred while updating employee details.',
                icon: 'error',
                customClass: 'sweet-alerts',
            });
        }
    };
    const calculateAge = (dob: string) => {
        if (!dob) return 'NA';
        const birthDate = new Date(dob);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age.toString();
    };
    const validateForm = () => {
        const newErrors: Partial<InputState> = {};

        // Check required fields
        // if (!inputValues.people_cid) newErrors.people_cid = 'Employee ID is required';
        if (admin_id !== '13' && !inputValues.people_cid) {
            newErrors.people_cid = 'Employee ID is required';
        }

        if (!inputValues.people_name) newErrors.people_name = 'Employee Name is required';
        if (!inputValues.people_contact) {
            newErrors.people_contact = 'Contact Number is required';
        } else if (inputValues.people_contact.length !== 10) {
            newErrors.people_contact = 'Contact number must be 10 digits long';
        }
if (!selectedDesignationId) {
    newErrors.designation = "Designation is required";
}


        // if (!inputValues.people_email) {
        //     newErrors.people_email = 'Email is required';
        // } else if (!/\S+@\S+\.\S+/.test(inputValues.people_email)) {
        //     newErrors.people_email = 'Email is invalid';
        // }
        if (admin_id !== '13') {
            if (!inputValues.people_email) {
                newErrors.people_email = 'Email is required';
            } else if (!/\S+@\S+\.\S+/.test(inputValues.people_email)) {
                newErrors.people_email = 'Email is invalid';
            }
        }

        if (!inputValues.spoc_id) newErrors.spoc_id = 'Spoc is required';
        // if (!inputValues.Location) newErrors.Location = 'Location is required';
        // if (!inputValues.date_of_birth) newErrors.date_of_birth = 'Date Of Birth is required';
        // if (admin_id !== '13' && !inputValues.date_of_birth) {
        //     newErrors.date_of_birth = 'Date Of Birth is required';
        // }

        if (!inputValues.gender) newErrors.gender = 'Gender is required';
        // if (admin_id !== '13' && !inputValues.gender) {
        //     newErrors.gender = 'Gender is required';
        // }

        // if (!inputValues.aadhar_card_number) {
        //     newErrors.aadhar_card_number = 'Aadhar Card Number is required';
        // } else if (inputValues.aadhar_card_number.length !== 12) {
        //     newErrors.aadhar_card_number = 'Aadhar card number must be 12 digits long';
        // }

        // Ensure `has_booking_access` is always an array of strings
        let hasBookingAccess: string[] = [];
        if (typeof inputValues.has_booking_access === 'string') {
            hasBookingAccess = [inputValues.has_booking_access]; // Convert string to array if it's a single string
        } else if (Array.isArray(inputValues.has_booking_access)) {
            hasBookingAccess = inputValues.has_booking_access; // If it's already an array, use it
        }

        // Assign the converted value back to inputValues (although this step may not be necessary in your case)
        inputValues.has_booking_access = hasBookingAccess;

        // Check if `has_booking_access` array is empty
        // if (hasBookingAccess.length === 0) {
        //     newErrors.has_booking_access = ['Please select at least one service type']; // Assign an array as the error
        // }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validateForm2 = () => {
        const newErrors: Partial<InputState> = {};

        // if (!inputValues.Location) newErrors.Location = 'Location is required';
        if (!inputValues.people_contact) {
            newErrors.people_contact = 'Contact Number is required';
        } else if (inputValues.people_contact.length !== 10) {
            newErrors.people_contact = 'Contact number must be 10 digits long';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const handleAddEmployee = async () => {
        if (!validateForm()) return;
        // if (!selectedDesignationId && !inputValues.designation) {
        //     await Swal.fire({
        //         title: 'Missing Designation',
        //         text: 'Please select or enter a designation before submitting.',
        //         icon: 'warning',
        //         confirmButtonColor: '#3085d6',
        //         confirmButtonText: 'OK',
        //         customClass: 'sweet-alerts',
        //     });
        //     return;
        // }

        try {
            const confirmation = await Swal.fire({
                title: 'Add New Employee',
                html: '<span style="color:green">Are you sure you want to add new employee ?</span>',
                showCancelButton: true,
                confirmButtonColor: '#008000',
                cancelButtonColor: '#3085d6',
                confirmButtonText: 'Add',
                customClass: 'sweet-alerts',
            });
            if (!confirmation.isConfirmed) {
                return;
            }
            if (access_token) {
                console.log('he;llo');
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('people_name', inputValues.people_name);
                formData.append('people_cid', inputValues.people_cid);
                formData.append('user_id', inputValues.spoc_id);
                formData.append('people_contact', inputValues.people_contact);
                formData.append('people_email', inputValues.people_email);
                formData.append('date_of_birth', inputValues.date_of_birth);
                formData.append('gender', inputValues.gender);
                formData.append('home_city', inputValues.Location);
                formData.append('aadhar_card_number', inputValues.aadhar_card_number);

                if (!selectedDesignationId?.__isNew__) formData.append('designation_id', selectedDesignationId.value || '');
                else formData.append('designation_name', selectedDesignationId.value || '');
               

                formData.append('has_booking_access', JSON.stringify(selectedIds));
                formData.append('reporting_manager_id', inputValues.reporting_manager_id);

            
                const response = await fetch(`${API_BASE_URL}/addPeople`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();

                if (confirmation.isConfirmed) {
                    if (response.ok && data.success === '1') {
                     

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
                            designation_id: '',
                            id: '',
                            spoc_id: '',
                            subgroup_name: '',
                            has_booking_access: [],
                            designation: selectedDesignationId,
                            reporting_manager_name: '',
                            designation_name: '',
                            reporting_manager_id: '',
                        });
                        navigate('/Admin/Employee', { state: { message } });
                    } else {
                        const message2 = data.error;
                        Swal.fire({
                            title: 'Something Went Wrong',
                            customClass: 'sweet-alerts',
                            text: message2, 
                        });
                    }
                }
            }
        } catch (error) {
        }
    };
   

    const handleEditClick = (rowData: any) => {
        // console.log(rowData);
        const updatedValues = {
            people_name: rowData.people_name || '',
            people_cid: rowData.people_cid || '',
            people_contact: rowData.people_contact || '',
            people_email: rowData.people_email || '',
            date_of_birth: rowData.date_of_birth || '',
            gender: rowData.gender || '',
            aadhar_card_number: rowData.aadhar_card_number || '',
            is_active: rowData.is_active || '',
            spoc_id: rowData.user_id || '', // Ensure the spoc_id is passed
            spoc_name: rowData.spoc_name || '', // Ensure the spoc_name is passed (just for display if needed)
            Location: rowData.city_name || '',
            Age: rowData.age || '',
            band: rowData.band || '',
            department: rowData.department || '',
            designation_id: rowData.designation_id || '',
            id: rowData.id || '',
            subgroup_name: rowData.subgroup_name || '',
            has_booking_access: rowData.booking_access || '',
            designation: rowData.designation || '',
            designation_name: rowData.designation_name || '',
            reporting_manager_name: rowData.reporting_manager_name || '',
            reporting_manager_id: rowData.reporting_manager_id || '',

            //   console.log(has_booking_access);
        };
        // console.log('Updated Values:', updatedValues); // Check if spoc_id is correct

        setInputValues(updatedValues);
        setModal1(true);
    };
    const defaultSelectedOptions = serviceTypeOptions.filter((option) => inputValues.has_booking_access.includes(option.value));
    const defaultDesignationOptions = designation.filter((option) => inputValues.id.includes(option.label));
    const [people, setpeople] = useState<any[]>([]);

    const fetchData = async () => {
        try {
            if (access_token) {
                // const access_token = '9183df851e2d7d5ee6fe409d287d70d8'; // Replace this with your actual access token

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                // Fetch data from API

                const response = await fetch(`${API_BASE_URL}/getAllPeople`, {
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

                const bookings = data;
                setpeople(bookings);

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
    const peopleoption = people.map((people) => ({
        value: people.id,
        label: `${people.people_name} [${people.people_cid} , ${people.designation_name}]`,
    }));
    // console.log(peopleoption)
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
                const user = 'cadmin';
                const Download = '1';

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user', user);
                formData.append('is_download', Download);

                const response = await fetch(`${API_BASE_URL}/getAllPeople`, {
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

                // console.error('No data to download');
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
        saveAs(blob, 'Employee.xlsx');
    };
    const handleModal = async () => {
        setModal1(false);
        setModal2(false);

        // Base state (same for both admin and non-admin)
        const baseState: InputState = {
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
            designation_id: '',
            id: '',
            spoc_id: '',
            subgroup_name: '',
            has_booking_access: [],
            designation: '',
            reporting_manager_id: '',
            reporting_manager_name: '',
            designation_name: '',
        };

        // FINAL STATE based on admin_id
        const finalState =
            String(admin_id) === "13"
                ? {
                    ...baseState,
                    // Only override if needed
                    people_email: generateDefaultEmail(),
                    people_cid: generateEmployeeId(),
                    // gender: "Male",
                    // date_of_birth: '1992-02-13',
                }
                : baseState;

        setInputValues(finalState);
    };

    const customStyles: StylesConfig = {
        menu: (provided: any) => ({
            ...provided,
            maxHeight: '150px', // Set max height
            overflowY: 'auto', // Ensure scroll appears when content overflows
        }),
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
                                            <div className="text-sm font-bold">Edit Employee</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={handleModal}>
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
                                                <div className="flex flex-row items-center w-full gap-1 sm:gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Select Base Location City
                                                    </label>

                                                    <Select
                                                        id="ctnSelect1"
                                                        className="Select input "
                                                        onChange={handleChange}
                                                        value={PickupOptions.find((option) => option.value === inputValues.Location)}
                                                        options={PickupOptions}
                                                        defaultInputValue={`${inputValues.Location}`}
                                                        isSearchable={true} // Makes the dropdown searchable
                                                        placeholder="Select Base Location City"
                                                    />
                                                </div>
                                                {errors.Location && <div className="error sm:pl-[calc(27%+0.5rem)]  sm:text-sm mt-1">{errors.Location}</div>}
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalvalidtill" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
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
                                                {  /* <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalvalidtill" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Date Of Birth
                                                    </label>
                                                    <input
                                                        id="horizontalvalidtill"
                                                        type="date"
                                                        className="form-input"
                                                        value={inputValues.date_of_birth}
                                                        onChange={(e) => handleInputChange('date_of_birth', e.target.value)}
                                                    />
                                                </div>*/}

                                                {/* <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalvalidtill" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Band
                                                    </label>
                                                    <input
                                                        id="horizontalvalidtill"
                                                        type="text"
                                                        className="form-input"
                                                        value={inputValues.band}
                                                        onChange={(e) => handleInputChange('band', e.target.value)}
                                                    />
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-2 sm:gap-4">
                                                    <label htmlFor="horizontalvalidtill" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Department
                                                    </label>
                                                    <input
                                                        id="horizontalvalidtill"
                                                        type="text"
                                                        className="form-input"
                                                        value={inputValues.department}
                                                        onChange={(e) => handleInputChange('department', e.target.value)}
                                                    />
                                                </div> */}
                                                <div className="flex flex-row items-center w-full gap-2 sm:gap-4">
                                                    <label htmlFor="horizontalvalidtill" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Designation
                                                    </label>
                                                    <CreatableSelect
                                                        id="horizontalvalidtill"
                                                        className="select-input input"
                                                        options={designation} // Dropdown options
                                                        onChange={handledesignation}
                                                        defaultInputValue={`${inputValues.designation_name}`}
                                                        placeholder="Select or Type"
                                                        isClearable
                                                        menuPlacement="auto"
                                                    />
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-1 sm:gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Select Spoc
                                                    </label>

                                                    {/* React Select component */}
                                                    <Select
                                                        id="horizontalSpocid"
                                                        className="Select input"
                                                        options={spocOptions}
                                                        onChange={(selectedOption: any) => handleInputChange('spoc_id', selectedOption?.value || inputValues.spoc_id)}
                                                        defaultInputValue={`${inputValues.spoc_name} (${inputValues.spoc_id})`}
                                                        isClearable
                                                        menuPlacement="auto"
                                                        required
                                                    />
                                                </div>
                                                {has_reporting_manager == '1' && (
                                                    <div className="flex flex-row items-center w-full gap-4 ">
                                                        <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Reporting Manager
                                                        </label>
                                                        <Select
                                                            id="horizontalSpocid"
                                                            className="Select input"
                                                            options={peopleoption}
                                                            onChange={(selectedOption: any) => handleInputChange('reporting_manager_id', selectedOption?.value || inputValues.reporting_manager_id)}
                                                            value={peopleoption.find((option) => option.value.toString() === inputValues.reporting_manager_id)}
                                                            defaultInputValue={`${inputValues.reporting_manager_name} [${inputValues.people_cid} , ${inputValues.designation_name}]`}
                                                            menuPlacement="auto"
                                                            isClearable
                                                            required
                                                        />
                                                    </div>
                                                )}
                                                <div className="flex flex-row items-center w-full gap-1 sm:gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Gender
                                                    </label>
                                                    <select
                                                        id="ctnSelect1"
                                                        className="form-select input-width"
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
                                                {/* <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="aadhar_card_number" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Aadhar Card Number
                                                    </label>
                                                    <input
                                                        id="aadhar_card_number"
                                                        type="text"
                                                        className="form-input"
                                                        value={inputValues.aadhar_card_number}
                                                        onChange={(e) => handleInputChange('aadhar_card_number', e.target.value)}
                                                        onKeyUp={(e) => {
                                                            if (!/^\d*$/.test(e.currentTarget.value)) {
                                                                e.currentTarget.value = e.currentTarget.value.replace(/\D/g, '');
                                                            }
                                                        }}
                                                    />
                                                </div> */}

                                                <div
                                                    className="flex flex-row items-center w-full gap-4"
                                                    style={{
                                                        marginBottom: selectedIds.length > 4 ? '16px' : '0', // Dynamically adjust margin
                                                    }}
                                                >
                                                    <label htmlFor="serviceTypeSelect" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Select Service Types
                                                    </label>
                                                    <Select
                                                        id="serviceTypeSelect"
                                                        className="selectwidth"
                                                        // onChange={handleInputChange}
                                                        options={serviceTypeOptions}
                                                        isSearchable={true}
                                                        menuPlacement="auto"
                                                        placeholder="Select Service Types"
                                                        isMulti={true} // Enable multiple selection
                                                        styles={stylecustom}
                                                        onChange={handleSelectChange}
                                                        defaultValue={serviceTypeOptions.filter((option) => inputValues.has_booking_access.includes(option.value))}
                                                    />
                                                </div>

                                                <div className="flex flex-row items-center w-full gap-1 sm:gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Is Active
                                                    </label>
                                                    <select
                                                        id="ctnSelect1"
                                                        className="form-select input-width"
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
                                                <button type="button" className="btn btn-danger  danger test2" onClick={handleModal}>
                                                    cancel
                                                </button>
                                                <button type="button" className="btn btn-primary button_color test2 ltr:ml-4 rtl:mr-4" onClick={handleSumbit}>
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
                                            <div className="text-sm font-bold text-center get-text-middle">Add New Employee</div>
                                            <button type="button" className="text-white-dark hover:text-dark" style={{ color: 'red' }} onClick={handleModal}>
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-5 ml-3">
                                            <form className="space-y-3">
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalCode_desc" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Employee Name<span className="text-red-500">*</span>
                                                    </label>

                                                    <input
                                                        id="horizontalCode_desc"
                                                        type="text"
                                                        placeholder="Employee Name"
                                                        value={inputValues.people_name}
                                                        onChange={(e) => handleInputChange('people_name', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div>
                                                {errors.people_name && <div className="error sm:pl-[calc(27%+0.5rem)]   sm:text-sm mt-1">{errors.people_name}</div>}

                                                {/* <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalCode_desc" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Employee ID<span className="text-red-500">*</span>
                                                    </label>

                                                    <input
                                                        id="horizontalCode_desc"
                                                        type="text"
                                                        placeholder="Employee ID"
                                                        value={inputValues.people_cid}
                                                        onChange={(e) => handleInputChange('people_cid', e.target.value)}
                                                        className="form-input"
                                                    />
                                                </div> */}
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalCode_desc" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Employee ID<span className="text-red-500">*</span>
                                                    </label>

                                                    <input
                                                        id="horizontalCode_desc"
                                                        type="text"
                                                        placeholder="Employee ID"
                                                        // maxLength={10}
                                                        value={inputValues.people_cid}
                                                        onChange={(e) => {
                                                            handleInputChange("people_cid", e.target.value);
                                                        }}
                                                        className="form-input"
                                                    />

                                                </div>

                                                {errors.people_cid && <div className="error sm:pl-[calc(27%+0.5rem)]   sm:text-sm mt-1">{errors.people_cid}</div>}
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="people_contact" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Contact Number<span className="text-red-500">*</span>
                                                    </label>

                                                    <input
                                                        id="people_contact"
                                                        type="text"
                                                        className="form-input"
                                                        placeholder="Employee Contact"
                                                        value={inputValues.people_contact}
                                                        onChange={(e) => handleInputChange('people_contact', e.target.value)}
                                                        onKeyUp={(e) => {
                                                            if (!/^\d*$/.test(e.currentTarget.value)) {
                                                                e.currentTarget.value = e.currentTarget.value.replace(/\D/g, '');
                                                            }
                                                        }}
                                                    />
                                                </div>
                                                {errors.people_contact && <div className="error sm:pl-[calc(27%+0.5rem)]   sm:text-sm mt-1">{errors.people_contact}</div>}
                                                {/* <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalCode_desc" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Employee Email<span className="text-red-500">*</span>
                                                    </label>

                                                    <input
                                                        id="horizontalCode_desc"
                                                        type="email"
                                                        className="form-input"
                                                        placeholder="Employee Email"
                                                        value={inputValues.people_email}
                                                        onChange={(e) => handleInputChange('people_email', e.target.value)}
                                                    />
                                                </div>
                                                {errors.people_email && <div className="error sm:pl-[calc(27%+0.5rem)]   sm:text-sm mt-1">{errors.people_email}</div>} */}
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalCode_desc" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Employee Email<span className="text-red-500">*</span>
                                                    </label>

                                                    <input
                                                        id="horizontalCode_desc"
                                                        type="email"
                                                        className="form-input"
                                                        placeholder="Employee Email"
                                                        value={inputValues.people_email}
                                                        onChange={(e) => handleInputChange('people_email', e.target.value)}
                                                    />
                                                </div>                                       
                                                         {errors.people_email && <div className="error sm:pl-[calc(27%+0.5rem)]   sm:text-sm mt-1">{errors.people_email}</div>}


                                                <div className="flex flex-row items-center w-full gap-2 sm:gap-4">
                                                    <label htmlFor="horizontalvalidtill" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Designation<span className="text-red-500">*</span>
                                                    </label>
                                                    <CreatableSelect
                                                        id="horizontaldesihnation"
                                                        className=" select-input input"
                                                        options={designation} // Dropdown options
                                                        onChange={handledesignation}
                                                        placeholder="Select or Type"
                                                        isClearable
                                                    />
                                                </div>                                                  
                                                       {errors.designation && <div className="error sm:pl-[calc(27%+0.5rem)]   sm:text-sm mt-1">{errors.designation}</div>}


                                                <div className="flex flex-row items-center w-full gap-4 ">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Select Spoc<span className="text-red-500">*</span>
                                                    </label>
                                                    <Select
                                                        id="horizontalSpocid"
                                                        className="Select input"
                                                        options={spocOptions}
                                                        onChange={(selectedOption: any) => handleInputChange('spoc_id', selectedOption?.value || inputValues.spoc_id)}
                                                        value={spocOptions.find((option) => option.value.toString() === inputValues.spoc_name)}
                                                        menuPlacement="auto"
                                                        isClearable
                                                        required
                                                    />
                                                </div>
                                                {errors.spoc_id && <div className="error sm:pl-[calc(27%+0.5rem)]  sm:text-sm mt-1">{errors.spoc_id}</div>}
                                                {has_reporting_manager == '1' && (
                                                    <div className="flex flex-row items-center w-full gap-4 ">
                                                        <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Reporting Manager
                                                        </label>
                                                        <Select
                                                            id="horizontalSpocid"
                                                            className="Select input"
                                                            options={peopleoption}
                                                            onChange={(selectedOption: any) => handleInputChange('reporting_manager_id', selectedOption?.value || inputValues.reporting_manager_id)}
                                                            value={peopleoption.find((option) => option.value.toString() === inputValues.reporting_manager_id)}
                                                            menuPlacement="auto"
                                                            isClearable
                                                            required
                                                        />
                                                    </div>
                                                )}
                                                {/* {errors.spoc_id && <div className="error sm:pl-[calc(27%+0.5rem)]  sm:text-sm mt-1">{errors.spoc_id}</div>} */}

                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Select Base Location City<span className="text-red-500">*</span>
                                                    </label>

                                                    <Select
                                                        id="ctnSelect1"
                                                        className="Select input"
                                                        onChange={handleChange}
                                                        value={PickupOptions.find((option) => option.value === inputValues.Location)}
                                                        options={PickupOptions}
                                                        isSearchable={true} // Makes the dropdown searchable
                                                        placeholder="Select Base Location City"
                                                        // menuPlacement='auto'
                                                        styles={customStyles}
                                                    />
                                                </div>
                                                {errors.Location && <div className="error sm:pl-[calc(27%+0.5rem)]  sm:text-sm mt-1">{errors.Location}</div>}

                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalCode_desc" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Date Of Birth
                                                    </label>

                                                    <input
                                                        id="horizontalCode_desc"
                                                        type="date"
                                                        className="form-input"
                                                        value={inputValues.date_of_birth}
                                                        onChange={(e) => handleInputChange('date_of_birth', e.target.value)}
                                                    />
                                                </div>
                                                {/* {errors.date_of_birth && <div className="error sm:pl-[calc(27%+0.5rem)]   sm:text-sm mt-1">{errors.date_of_birth}</div>} */}
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="horizontalSpocid" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Gender<span className="text-red-500">*</span>
                                                    </label>

                                                    <select id="ctnSelect1" className="form-select  " value={inputValues.gender} onChange={(e) => handleInputChange('gender', e.target.value)} required>
                                                        <option value="">select</option>
                                                        <option value="Male">Male</option>
                                                        <option value="Female">Female</option>
                                                        <option value="Others">Others</option>
                                                    </select>
                                                    {/* <select
                                                        id="ctnSelect1"
                                                        className="form-select"
                                                        value={inputValues.gender}
                                                        onChange={(e) => handleInputChange('gender', e.target.value)}
                                                        required
                                                    >
                                                        <option value="">select</option>
                                                        <option value="Male">Male</option>
                                                        <option value="Female">Female</option>
                                                        <option value="Others">Others</option>
                                                    </select> */}

                                                </div>
                                                {errors.gender && <div className="error sm:pl-[calc(27%+0.5rem)]   sm:text-sm mt-1">{errors.gender}</div>}
                                                {/* <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="aadhar_card_number" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Aadhar Card Number
                                                    </label>

                                                    <input
                                                        id="aadhar_card_number"
                                                        type="text"
                                                        className="form-input"
                                                        value={inputValues.aadhar_card_number}
                                                        onChange={(e) => handleInputChange('aadhar_card_number', e.target.value)}
                                                        onKeyUp={(e) => {
                                                            if (!/^\d*$/.test(e.currentTarget.value)) {
                                                                e.currentTarget.value = e.currentTarget.value.replace(/\D/g, '');
                                                            }
                                                        }}
                                                    />


                                                </div>
                                                {errors.aadhar_card_number && <div className="error sm:pl-[calc(27%+0.5rem)]   sm:text-sm mt-1 ">{errors.aadhar_card_number}</div>} */}
                                                <div className="flex flex-row items-center w-full gap-4">
                                                    <label htmlFor="serviceTypeSelect" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Select Service Types
                                                    </label>
                                                    <Select
                                                        id="serviceTypeSelect"
                                                        className="selectwidth"
                                                        options={serviceTypeOptions}
                                                        isSearchable={true}
                                                        menuPlacement="auto"
                                                        placeholder="Select Service Types"
                                                        isMulti={true} // Enable multiple selection
                                                        onChange={handleSelectChange}
                                                        styles={stylecustom}
                                                    />
                                                </div>
                                                {/* {errors.has_booking_access && (
                                                    <div className="error sm:pl-[calc(27%+0.5rem)] sm:text-sm mt-1">
                                                        {errors.has_booking_access}
                                                    </div>
                                                )} */}
                                            </form>

                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-danger danger test2" onClick={handleModal}>
                                                    Close
                                                </button>
                                                <button type="submit" className="btn btn-primary button_color test2 ltr:ml-4 rtl:mr-4" onClick={handleAddEmployee}>
                                                    Add Employee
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
            {/* {loading ? ( 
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
                        <IconUser className="w-10 h-5 px-1" />
                        Employees
                    </h5>
                    <div className="grid lg:grid-cols-3 ltr:ml-auto rtl:mr-auto flex gap-2">
                        <div>
                            <button className="btn btn-success button_color test2 mr-2" onClick={handleDownloadClick} disabled={buttonDisabled}>
                                Download&nbsp;Employee&nbsp;List
                            </button>
                        </div>
                        <div>
                            <button className="btn btn-success test2 mr-2 button_color " onClick={() => setModal2(true)}>
                                Add&nbsp;New&nbsp;Employee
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
                                    accessor: 'people_name',
                                    title: 'Employee Name',
                                    sortable: true,
                                    render: (row: any) => {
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
                                    render: (row: any) => {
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
                                    render: (row: any) => {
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
                                    render: (row: any) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Employee Mobile </span>
                                                    <span className="data">{row.people_contact || 'NA'}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.people_contact || 'NA'; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'age',
                                    title: 'Age',
                                    sortable: true,
                                    render: (row: any) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Age </span>
                                                    <span className="data">{row.age ? row.age : 'NA'}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.age ? row.age : 'NA'; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'designation',
                                    title: 'Designation',
                                    sortable: true,
                                    render: (row: any) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Designation </span>
                                                    <span className="data">{row.designation_name ? row.designation_name : 'NA'}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.designation_name ? row.designation_name : 'NA'; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                ...(has_reporting_manager == '1'
                                    ? [
                                        {
                                            accessor: 'reporting_manager_name',
                                            title: 'Reporting Manager',
                                            sortable: true,
                                            render: (row: any) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                    return (
                                                        <div className="table-row">
                                                            <span className="label">Reporting Manager </span>
                                                            <span className="data">{row.reporting_manager_name ? row.reporting_manager_name : 'NA'}</span>
                                                        </div>
                                                    );
                                                } else {
                                                    return row.reporting_manager_name ? row.reporting_manager_name : 'NA'; // or return an empty string, or a different JSX element
                                                }
                                            },
                                        },
                                    ]
                                    : []),
                                {
                                    accessor: 'band',
                                    title: 'Band',
                                    sortable: true,
                                    render: (row: any) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Band </span>
                                                    <span className="data">{row.band_name ? row.band_name : 'NA'}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.band_name ? row.band_name : 'NA'; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                ...(has_reporting_manager !== '1'
                                    ? [
                                        {
                                            accessor: 'group_name',
                                            title: 'Group Name',
                                            sortable: true,
                                            render: (row: any) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                    return (
                                                        <div className="table-row">
                                                            <span className="label">Group Name </span>
                                                            <span className="data">{row.group_name ? row.group_name : 'NA'}</span>
                                                        </div>
                                                    );
                                                } else {
                                                    return row.group_name ? row.group_name : 'NA'; // or return an empty string, or a different JSX element
                                                }
                                            },
                                        },
                                        {
                                            accessor: 'subgroup_name',
                                            title: 'Sub Group Name',
                                            sortable: true,
                                            render: (row: any) => {
                                                const isMobileView = window.innerWidth <= 768;
                                                if (isMobileView) {
                                                    return (
                                                        <div className="table-row">
                                                            <span className="label">Sub Group Name </span>
                                                            <span className="data">{row.subgroup_name ? row.subgroup_name : 'NA'}</span>
                                                        </div>
                                                    );
                                                } else {
                                                    return row.subgroup_name ? row.subgroup_name : 'NA'; // or return an empty string, or a different JSX element
                                                }
                                            },
                                        },
                                    ]
                                    : []),
                                {
                                    accessor: 'spoc_name',
                                    title: 'Spoc Name',
                                    sortable: true,
                                    render: (row: any) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Spoc Name </span>
                                                    <span className="data">{row.spoc_name ? row.spoc_name : 'NA'}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.spoc_name ? row.spoc_name : 'NA'; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'cost_centre_code',
                                    title: 'Cost Center Code',
                                    sortable: true,
                                    render: (row: any) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Cost Center Code </span>
                                                    <span className="data">{row.cost_centre_code ? row.cost_centre_code : 'NA'}</span>
                                                </div>
                                            );
                                        } else {
                                            return row.cost_centre_code ? row.cost_centre_code : 'NA'; // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'is_active',
                                    title: 'Is Active',
                                    sortable: true,
                                    render: (rowData: any) => {
                                        const isMobileView = window.innerWidth <= 768;
                                        const IsActive = () => {
                                            if (rowData.is_active === '1') {
                                                return <span style={{ color: 'green' }}>Active</span>;
                                            } else if (rowData.is_active === '0') {
                                                return <span style={{ color: 'red' }}>Inactive</span>;
                                            }
                                            return 'NA';
                                        };
                                        if (isMobileView) {
                                            return (
                                                <div className="table-row">
                                                    <span className="label">Is Active </span>
                                                    <span className="data">{IsActive()}</span>
                                                </div>
                                            );
                                        } else {
                                            return IsActive(); // or return an empty string, or a different JSX element
                                        }
                                    },
                                },
                                {
                                    accessor: 'edit',
                                    title: 'Edit',
                                    sortable: false,
                                    render: (rowData: any) => {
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
                                // {
                                //     accessor: 'details',
                                //     title: 'Details',
                                //     sortable: false,
                                //     render: (rowData: any) => {
                                //         const isMobileView = window.innerWidth <= 768;
                                //         const button = (
                                //             <button className="btn btn-primary datatable-icon details-button" onClick={() => handleViewClick(rowData)}>
                                //                 Details
                                //             </button>


                                //         );

                                //         if (isMobileView) {
                                //             return (
                                //                 <div className="table-row">
                                //                     <span className="label">Details </span>
                                //                     <span className="data">{button}</span>
                                //                 </div>
                                //             );
                                //         } else {
                                //             return <div>{button}</div>;
                                //         }
                                //     },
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
                )}
            </div>
            {/* )} */}
        </div>
    );
};

export default Employee;
