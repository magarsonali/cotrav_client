import React, { ChangeEvent, Fragment, useEffect, useState } from 'react';
import IconCode from '../../../components/Icon/IconCode';
import { Tab } from '@headlessui/react';
import ReactGoogleAutocomplete from 'react-google-autocomplete';
import { API_BASE_URL } from '../../API';
import Swal from 'sweetalert2';
import { Navigate, useNavigate } from 'react-router-dom';
import { useForm, SubmitHandler, Controller, FieldErrors } from 'react-hook-form';
import Select, { ActionMeta, SingleValue } from 'react-select';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import moment from 'moment';
import { useSelector } from 'react-redux';
import { IRootState } from '../../../store';
import useAuth from '../../UseAuth';

interface InputState {
    From_city: string;
    Room_type1: string;
    Room_type2: string;
    pickupLocation: string;
    pickupDateTime: string;
    taxiType: string;
    bookingReason: string;
    numberOfEmployees: string;
    Location: string;
    nearby_location: string;
    employee: string;
    numberOfDays: string;
    check_in: string;
    check_out: string;
    pickupTo: string;
    Preferred: string;
    room_occupancy: string;
    boarding: string;
    assessment_code: string;
    assessment_city: string;
    card: string;
}
interface Assessment {
    id: number;
    assessment_code: string;
    code_desc: string;
}
interface Assessment_city {
    id: number;
    name: string;
}
interface Employee {
    id: string;
    people_name: string;
    people_cid: string;
    people_contact: string;
    age: string;
    gender: string;
    id_proof_type: string;
    id_proof_no: string;
}

interface City {
    id: number;
    name: string;
    place_id: string;
}
interface AssessmentOption {
    value: string;
    label: string;
}
interface codeOption {
    value: string;
    label: string;
}
interface CityOption {
    value: string;
    label: string;
}
const AddHotelBookings: React.FC = () => {
    useAuth();
    const navigate = useNavigate();
    const [numberOfEmployees, setNumberOfEmployees] = useState(1);
    const access_token = localStorage.getItem('spoc_access_token');
    const admin_id = localStorage.getItem('spoc_admin_id');
    const admin_id_1 = localStorage.getItem('spoc_admin_id') == '1';
    const subgroup_id = localStorage.getItem('spoc_subgroup_id');
    const group_id = localStorage.getItem('spoc_group_id');
    const user_type = localStorage.getItem('userRole');
    const [code, setCode] = useState<Assessment[]>([]);
    const [asseCity, setAsseCity] = useState<Assessment_city[]>([]);
    const [employee, setEmployee] = useState<Employee[]>([]);
    const [cities, setCities] = useState<City[]>([]);
    // const has_auth_level = localStorage.getItem('has_auth_level') == '1';
    // const has_auth_level2 = localStorage.getItem('has_auth_level') == '0';
    // const has_assessment_codes = localStorage.getItem('has_assessment_codes') == '1';
    // const is_hotel = localStorage.getItem('spoc_is_hotel') == '1';
    // const is_hotel_0 = localStorage.getItem('spoc_is_hotel') == '0';
    const [reqerrors, setReqErrors] = useState<Partial<InputState>>({});
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;
    const currentRole = localStorage.getItem('currentRole');
    const [hasSingleEmployee, setHasSingleEmployee] = useState<number | null>(null);
    const [is_hotel, setIsHotel] = useState<boolean | null>(null);
    const [is_hotel_0, setIsHotel_0] = useState<boolean | null>(null);
    const [has_assessment_codes, setHasAsessementCodes] = useState<boolean | null>(null);
    const [has_auth_level, setHasAuthLevel] = useState<boolean | null>(null);
    const [has_auth_level2, setHasAuthLevel_2] = useState<boolean | null>(null);

    useEffect(() => {
        if (currentRole) {
            const is_hotel_0 = localStorage.getItem(`${currentRole}_is_hotel`) == '0';
            const is_hotel = localStorage.getItem(`${currentRole}_is_hotel`) == '1';
            const has_auth_level = localStorage.getItem(`${currentRole}_has_auth_level`) === '1';
            const has_auth_level_2 = localStorage.getItem(`${currentRole}_has_auth_level`) === '0';
            const has_assessment_codes = localStorage.getItem(`${currentRole}_has_assessment_codes`) === '1';

            setHasAuthLevel(has_auth_level);
            setHasAuthLevel_2(has_auth_level_2);
            setIsHotel(is_hotel);
            setIsHotel_0(is_hotel_0);
            setHasAsessementCodes(has_assessment_codes);
        }
    }, [currentRole]);
    const {
        register,
        handleSubmit,
        formState: { errors },
        clearErrors,
        control,
        setValue,
        watch,
    } = useForm();
    useEffect(() => {
        const value = localStorage.getItem('has_single_employee') == '0';
        setHasSingleEmployee(value !== null ? Number(value) : null);
    }, []);

    const [inputValues, setInputValues] = useState<InputState>({
        Location: '',
        From_city: '',
        Room_type1: '',
        Room_type2: '',
        pickupLocation: '',
        pickupDateTime: '',
        taxiType: '',
        bookingReason: '',
        numberOfEmployees: '1',
        employee: '',
        nearby_location: '',
        numberOfDays: '',
        check_in: '',
        check_out: '',
        pickupTo: '',
        Preferred: '',
        room_occupancy: 'single',
        boarding: '',
        assessment_code: '',
        assessment_city: '',
        card: '',
    });

    const handle = (fieldName: keyof InputState, value: string) => {
        setInputValues((prevValues) => ({
            ...prevValues,
            [fieldName]: value,
        }));
    };
    const [employeeOptions, setEmployeeOptions] = useState<number>(1);
    const [hotelTime, setHotelTime] = useState<InputState>({
        Location: '',
        From_city: '',
        Room_type1: '',
        Room_type2: '',
        pickupLocation: '',
        pickupDateTime: '',
        taxiType: '',
        bookingReason: '',
        numberOfEmployees: '1',
        employee: '',
        nearby_location: '',
        numberOfDays: '',
        check_in: '',
        check_out: '',
        pickupTo: '',
        Preferred: '',
        room_occupancy: '',
        boarding: '',
        assessment_code: '',
        assessment_city: '',
        card: '',
        // Initialize other properties here...
    });
    const [room, setRoom]= useState<boolean| null>(null);

    //Employee Details
    useEffect(() => {
        fetchEmployee();
    }, []);

    const fetchEmployee = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/employeeBySpoc`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
                const data2 = data.response.People;
                console.log(data2);
                if (data2.length === 1) {
                   
                    setRoom(true);

                }
                
                setEmployee(data2); // Set the fetched employees to state
            }
               
            
        } catch (error) {
            console.error('Error fetching :', error);
        }
    };
    const formatDate = (date: Date) => {
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${day}-${month}-${year} ${hours}:${minutes}`; // Updated format to DD-MM-YYYY HH:mm
    };

    const getCurrentDateTime = () => {
        const date = new Date();
        return formatDate(date);
    };

    const roundToNearest15Minutes = (date: Date) => {
        const minutes = date.getMinutes();
        const roundedMinutes = Math.ceil(minutes / 15) * 15;
        date.setMinutes(roundedMinutes);
        return date;
    };

    useEffect(() => {
        // Get current time and round to the nearest 15 minutes
        const now = new Date();
        const checkInDate = roundToNearest15Minutes(now);

        // Set check-out time to check-in time + 1 hour
        const checkOutDate = new Date(checkInDate);
        checkOutDate.setHours(checkOutDate.getHours() + 1);

        const formattedCheckInDate = formatDate(checkInDate);
        const formattedCheckOutDate = formatDate(checkOutDate);

        setInputValues((prevValues) => ({
            ...prevValues,
            check_in: formattedCheckInDate,
            check_out: formattedCheckOutDate,
        }));

        setHotelTime((prevValues) => ({
            ...prevValues,
            check_in: formattedCheckInDate,
            check_out: formattedCheckOutDate,
        }));
    }, []);

    const defaultCheckIn = moment().format('DD-MM-YYYY HH:mm'); // This is a string
    const defaultCheckOut = moment().add(1, 'hour').format('DD-MM-YYYY HH:mm'); // This is a string

    const Check_inTimeFrom = watch('check_in') || defaultCheckIn;
    const computedDefaultCheckOut = moment(Check_inTimeFrom, 'DD-MM-YYYY HH:mm').add(1, 'hour').format('DD-MM-YYYY HH:mm');
    const validDate = (current: moment.Moment) => {
        return current.isSameOrAfter(moment(), 'day');
    };

    const handleDateChange = (field: any) => (date: any) => {
        const formattedDate = date[0] ? moment(date[0]).format('DD-MM-YYYY HH:mm') : '';

        setInputValues((prevValues) => ({
            ...prevValues,
            check_in: formattedDate,
            check_out: moment(formattedDate, 'DD-MM-YYYY HH:mm').add(1, 'hour').format('DD-MM-YYYY HH:mm'),
        }));
        setValue('check_in', formattedDate);
        clearErrors(field);
    };

    const handleDateChange2 = (field: any) => (date: any) => {
        const formattedDate = date[0] ? moment(date[0]).format('DD-MM-YYYY HH:mm') : ''; // Format the date as needed
        setInputValues({ ...inputValues, check_out: formattedDate });
        setValue(field, formattedDate);
        clearErrors(field);
    };

    const minDateTo = inputValues.check_in ? new Date(moment(inputValues.check_in, 'DD-MM-YYYY HH:mm').toDate()) : new Date();
    minDateTo.setDate(minDateTo.getDate() + 0);

    const handleInputChange = async (fieldName: string, value: string | Date) => {  // Marked as async
        let newInputValues = { ...inputValues, [fieldName]: value };
    
        if (fieldName === 'check_in') {
            const newCheckInDate = moment(value, 'DD-MM-YYYY HH:mm').toDate();
            const newCheckOutDate = new Date(newCheckInDate);
            newCheckOutDate.setHours(newCheckOutDate.getHours() + 1);
            newInputValues.check_out = formatDate(newCheckOutDate);
        }
    
        setInputValues(newInputValues);
        setHotelTime(newInputValues);
    
        if (fieldName === 'room_occupancy') {
            if (typeof value === 'string') {  // Ensure value is a string
                setInputValues((prevValues) => ({
                    ...prevValues,
                    [fieldName]: value,  // Assign only if it's a string
                }));
    
                // Handle room occupancy changes
                if (value === 'Double') {
                    if (room === true) {  // Check if room indicates employee availability
                        // Show alert for Double occupancy
                        await Swal.fire({  // Now it can use await
                            title: 'Employee Limit Alert',
                            html: '<span style="color: red;">It looks like you do not have that many employees available</span>',
                            confirmButtonColor: '#008000',
                            confirmButtonText: 'Cancel!',
                            customClass: 'sweet-alerts',
                        });
                        
                        // Automatically set room occupancy to 'Single'
                        setInputValues((prevValues) => ({
                            ...prevValues,
                            room_occupancy: 'Single',  // Change to 'Single'
                        }));
                        setNumberOfEmployees(1);  // Set employee count to 1
                    } else {
                        setNumberOfEmployees(2);  // Set employee count for Double if room is available
                    }
                } else if (value === 'Single') {
                    setNumberOfEmployees(1);  // Set employee count for Single
                }
    
                // Clear selected employees and reset employee details
                setEmployeeDetails([]);
                setSelectedEmployees(new Set());
                setPreviousSelections([]);
                setErrorMessage(null); // Clear any error messages
            }
        } else {
            setInputValues((prevValues) => ({
                ...prevValues,
                [fieldName]: value,
            }));
        }
    };
    
    
    
    const optionsArray = Array.from({ length: employeeOptions }, (_, i) => i + 1);

    const handleSelect = (field: string, place: google.maps.places.PlaceResult) => {
        // console.log('Selected place:', place);
        let city = '';
        const addressComponents = place.address_components;

        if (addressComponents) {
            for (let i = 0; i < addressComponents.length; i++) {
                if (addressComponents[i].types.includes('locality')) {
                    city = addressComponents[i].long_name;
                    break;
                }
            }
        }

        // console.log('Extracted city:', city);

        setInputValues((prevValues) => ({
            ...prevValues,
            [field]: place.formatted_address || '',
            nearby_location: place.formatted_address || '',
        }));
    };

    useEffect(() => {
        fetchCode();
    }, []);

    // Function to fetch code
    const [codeoptions, setcodeOptions] = useState<codeOption[]>([]);
    const fetchCode = async () => {
        try {
            if (access_token && admin_id && user_type) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user_type', user_type);
                formData.append('admin_id', admin_id);

                const response = await fetch(`${API_BASE_URL}/getAllCodesByServiceDate`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
                const data2 = data.response.AssCodes;
                const formatted: codeOption[] = data.response.AssCodes.map((Assessment: any) => ({
                    key: Assessment.id,
                    value: `${Assessment.assessment_code}  ${Assessment.code_desc}`,
                    label: `${Assessment.assessment_code}  ${Assessment.code_desc}`,
                }));
                setcodeOptions(formatted);
                // console.log(data2);
                // setCode(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching :', error);
        }
    };
    const handleCodeChange = (selectedOption: SingleValue<codeOption>, fieldName: string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, assessment_code: selectedOption.value });
        } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, assessment_code: '' });
        }
    };
    useEffect(() => {
        fetchCities();
    }, []);

    // Function to fetch cities
    const [cityoptions, setcityOptions] = useState<CityOption[]>([]);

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
                const data2 = data.response.Cities;
                const formatted: CityOption[] = data.response.Cities.map((city: any) => ({
                    key: city.id,
                    value: city.name,
                    label: city.name,
                }));
                setcityOptions(formatted);
                // console.log(data2);
                // setCities(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching cities:', error);
        }
    };
    const handleCityChange = (selectedOption: SingleValue<CityOption>, fieldName: string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, Location: selectedOption.value });
        } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, Location: '' });
        }
    };
    useEffect(() => {
        fetchAssCities();
    }, []);

    // Function to fetch Assessmentcities
    const [options, setOptions] = useState<AssessmentOption[]>([]);
    const fetchAssCities = async () => {
        try {
            if (access_token && admin_id) {
                // const admin_id='admin_id';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('admin_id', admin_id);

                const response = await fetch(`${API_BASE_URL}/getAllAssessmentCities`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
                const data2 = data.response.Cities;
                const formatted: AssessmentOption[] = data.response.Cities.map((Assessment_city: any) => ({
                    key: Assessment_city.id,
                    value: Assessment_city.name,
                    label: Assessment_city.name,
                }));
                setOptions(formatted);
                // console.log(data2);
                // setAsseCity(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching :', error);
        }
    };
    const handleAssCityChange = (selectedOption: SingleValue<AssessmentOption>, fieldName: string) => {
        const value = selectedOption ? selectedOption.value : '';
        if (selectedOption) {
            setInputValues({ ...inputValues, assessment_city: selectedOption.value });
        } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, assessment_city: '' });
        }
    };
   
    const [employeeDetails, setEmployeeDetails] = useState<Array<Employee | {}>>([]);
    const [selectedEmployees, setSelectedEmployees] = useState<Set<string>>(new Set());
    const [previousSelections, setPreviousSelections] = useState<Array<string | null>>([]);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const handleNumberOfEmployeesChange = (value: any) => {
        const num = parseInt(value, 10);
        setNumberOfEmployees(num);
        setEmployeeDetails((prevDetails) => {
            const updatedDetails = new Array(num).fill({}).map((_, index) => prevDetails[index] || {});
            setPreviousSelections((prevSelections) => new Array(num).fill(null).map((_, index) => prevSelections[index] || null));
            return updatedDetails;
        });
        setReqErrors({});
        setSelectedEmployees((prevSelected) => {
            const updatedSelected = new Set(Array.from(prevSelected).filter((name, index) => index < num));
            return updatedSelected;
        });
    };

    const handleEvent = (employeeIndex: number, people_name: string) => {
        if (selectedEmployees.has(people_name) && previousSelections[employeeIndex] !== people_name) {
            setErrorMessage('Select another employee');
            return;
        } else {
            setErrorMessage(null);
        }
    
        const selectedEmployee = employee.find((emp) => emp.people_name === people_name) || {};
    
        setEmployeeDetails((prevDetails) => {
            const updatedDetails = [...prevDetails];
            updatedDetails[employeeIndex] = { ...updatedDetails[employeeIndex], ...selectedEmployee };
            return updatedDetails;
        });
    
        setSelectedEmployees((prevSelected) => {
            const updatedSelected = new Set(prevSelected);
            const previousSelection = previousSelections[employeeIndex];
    
            if (previousSelection) {
                updatedSelected.delete(previousSelection);
            }
    
            if (people_name) {
                updatedSelected.add(people_name);
            }
    
            const updatedSelections = [...previousSelections];
            updatedSelections[employeeIndex] = people_name;
            setPreviousSelections(updatedSelections);
    
            return updatedSelected;
        });
    };
    
    // const handleEvent = (index: number, value: string) => {
    //     const updatedEmployeeDetails = [...employeeDetails];
    //     updatedEmployeeDetails[index] = { ...updatedEmployeeDetails[index], people_name: value };
    //     setEmployeeDetails(updatedEmployeeDetails);
    //     setSelectedEmployees((prev) => {
    //       const newSelected = new Set(prev);
    //       newSelected.add(value);
    //       return newSelected;
    //     });
    //   };
    const handleChange = (index: number, field: string, value: string) => {
        setEmployeeDetails((prevDetails) => {
            const updatedDetails = [...prevDetails];
            updatedDetails[index] = {
                ...updatedDetails[index],
                [field]: value,
            };
            return updatedDetails;
        });
    };

    // const handleChange = (index: number, field: keyof Employee, value: string) => {
    //     const updatedEmployeeDetails = [...employeeDetails];
    //     updatedEmployeeDetails[index] = { ...updatedEmployeeDetails[index], [field]: value };
    //     setEmployeeDetails(updatedEmployeeDetails);
    //   };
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
    //validationfor employee details
    const validateForm = (Details: any) => {
        let valid = true;
        const newErrors: Partial<InputState> = {};

        // Dynamic employee validation
        if (hasSingleEmployee === 0) {
            for (let i = 0; i < numberOfEmployees; i++) {
                const employee = employeeDetails[i] as Employee;
                const employeeKey = `employee${i + 1}` as keyof InputState;
                const contactKey = `contact_number${i + 1}` as keyof InputState;
                const ageKey = `age${i + 1}` as keyof InputState;
                const genderKey = `gender${i + 1}` as keyof InputState;

                if (!employee || !employee.people_name) {
                    newErrors[employeeKey] = `Select Employee`;
                    valid = false;
                }
                if (employee && (!employee.people_contact || employee.people_contact.trim() === '')) {
                    newErrors[contactKey] = `Enter Contact Number `;
                    valid = false;
                } else if (employee && employee.people_contact && !/^\d{10}$/.test(employee.people_contact.trim())) {
                    newErrors[contactKey] = `Contact Number must be exactly 10 digits`;
                    valid = false;
                }
                if (employee && (!employee.age || employee.age.trim() === '')) {
                    newErrors[ageKey] = `Enter Age for Employee`;
                    valid = false;
                } else if (employee && employee.age && (!/^\d+$/.test(employee.age.trim()) || parseInt(employee.age.trim()) < 1 || parseInt(employee.age.trim()) > 99)) {
                    newErrors[ageKey] = `Age  must be a number between 1 and 99`;
                    valid = false;
                }
                if (employee && (!employee.gender || employee.gender.trim() === '')) {
                    newErrors[genderKey] = `Select Gender for Employee `;
                    valid = false;
                }
            }
        }

        setReqErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const clearempErrors = (key: keyof InputState) => {
        setReqErrors((prevErrors) => {
            const newErrors = { ...prevErrors };
            delete newErrors[key];
            return newErrors;
        });
    };

    const clearAllErrors = (index: number) => {
        setReqErrors((prevErrors) => {
            const newErrors = { ...prevErrors };
            const employeeKey = `employee${index + 1}` as keyof InputState;
            const contactKey = `contact_number${index + 1}` as keyof InputState;
            const ageKey = `age${index + 1}` as keyof InputState;
            const genderKey = `gender${index + 1}` as keyof InputState;

            delete newErrors[employeeKey];
            delete newErrors[contactKey];
            delete newErrors[ageKey];
            delete newErrors[genderKey];

            return newErrors;
        });
    };
    const formatForApi = (dateString: string) => {
        return moment(dateString, 'DD-MM-YYYY HH:mm').format('YYYY-MM-DD HH:mm:ss');
    };
    const [buttonDisabled, setButtonDisabled] = useState(false); // State to manage button disabled state
    //SubmitForm
    const OnSubmit = async (e: any) => {
        //  event.preventDefault();

        if (!validateForm(employeeDetails)) return false;
        try {
            setButtonDisabled(true); // Disable the button
            if (hasSingleEmployee === 0) {
                if (access_token && admin_id_1 && subgroup_id && group_id && user_type) {
                    const admin_id_1 = '1';
                    const send_sms = '1';
                    const send_email = '1';
                    // const token ='f1f3402b6adbcf051f458ade9733abbd';

                    // const user_type  ='userRole';

                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('has_single_employee', hasSingleEmployee.toString());
                    formData.append('admin_id', admin_id_1);
                    formData.append('user_type', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('room_occupancy', inputValues.room_occupancy);
                    formData.append('arrival_datetime', formatForApi(inputValues.check_in));
                    formData.append('dep_datetime', formatForApi(inputValues.check_out));
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('nearby_location', inputValues.nearby_location);
                    formData.append('to_city', inputValues.Location);
                    formData.append('from_city', inputValues.From_city);
                    formData.append('room_type', inputValues.Room_type1);
                    formData.append('room_type_2', inputValues.Room_type2);
                    formData.append('send_sms', send_sms);
                    formData.append('send_email', send_email);
                    formData.append('preferred_hotel', inputValues.Preferred);
                    formData.append('no_of_seats', numberOfEmployees.toString());

                    employeeDetails.forEach((emp, index) => {
                        if (emp) {
                            formData.append(`employee_id_${index + 1}`, (emp as Employee).id); // Assuming people_cid is the id
                            formData.append(`employee_name_${index + 1}`, (emp as Employee).people_name);
                            formData.append(`contact_${index + 1}`, (emp as Employee).people_contact);
                            formData.append(`age_${index + 1}`, (emp as Employee).age);
                            formData.append(`gender_${index + 1}`, (emp as Employee).gender);
                            formData.append(`id_proof_type_${index + 1}`, (emp as Employee).id_proof_type);
                            formData.append(`id_proof_no_${index + 1}`, (emp as Employee).id_proof_no);
                        }
                    });
                    // console.log('Form Data:', formData.toString());
                    // console.log(inputValues.pickupDateTime);
                    const confirmation = await Swal.fire({
                        title: 'Confirm Booking',
                        html: '<span style="color: green;">Are you sure you want to add the hotel booking?</span>',
                        // text: 'Are you sure you want to add the flight booking?',
                        // icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#008000',
                        cancelButtonColor: '#d33',
                        cancelButtonText: 'No, cancel!',
                        confirmButtonText: 'Yes, confirm!',
                        customClass: 'sweet-alerts',
                    });

                    if (confirmation.isConfirmed) {
                        const response = await fetch(`${API_BASE_URL}/hotels/addHotelBooking`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: formData.toString(),
                        });
                        const data = await response.json();

                        if (response.ok && data.success === '1') {
                            const message = data.response.Message;

                            navigate('/Spoc/Hotel', { state: { message } });
                        } else {
                            const message2 = data.error;
                            alert(message2);
                            //  navigate('/Spoc/Hotel', { state: { message2 } });
                        }
                        //   console.log(data);
                    } //   console.log(data);
                } else if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    // const admin_id_1= '1';
                    // const token ='f1f3402b6adbcf051f458ade9733abbd';
                    const send_sms = '1';
                    const send_email = '1';

                    // const user_type  ='userRole';
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('has_single_employee', hasSingleEmployee.toString());
                    formData.append('admin_id', admin_id);
                    formData.append('user_type', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('room_occupancy', inputValues.room_occupancy);
                    formData.append('arrival_datetime', formatForApi(inputValues.check_in));
                    formData.append('dep_datetime', formatForApi(inputValues.check_out));
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('nearby_location', inputValues.nearby_location);
                    formData.append('to_city', inputValues.Location);
                    formData.append('from_city', inputValues.From_city);
                    formData.append('room_type', inputValues.Room_type1);
                    formData.append('room_type_2', inputValues.Room_type2);
                    formData.append('preferred_hotel', inputValues.Preferred);
                    formData.append('send_sms', send_sms);
                    formData.append('send_email', send_email);
                    formData.append('no_of_seats', numberOfEmployees.toString());
                    

                    employeeDetails.forEach((emp, index) => {
                        if (emp) {
                            formData.append(`employee_id_${index + 1}`, (emp as Employee).id); // Assuming people_cid is the id
                            formData.append(`employee_name_${index + 1}`, (emp as Employee).people_name);
                            formData.append(`contact_${index + 1}`, (emp as Employee).people_contact);
                            formData.append(`age_${index + 1}`, (emp as Employee).age);
                            formData.append(`gender_${index + 1}`, (emp as Employee).gender);
                            formData.append(`id_proof_type_${index + 1}`, (emp as Employee).id_proof_type);
                            formData.append(`id_proof_no_${index + 1}`, (emp as Employee).id_proof_no);
                        }
                    });
                    // console.log('Form Data:', formData.toString());
                    // console.log(inputValues.pickupDateTime);
                    const confirmation = await Swal.fire({
                        title: 'Confirm Booking',
                        // text: 'Are you sure you want to add the hotel booking?',
                        html: '<span style="color: green;">Are you sure you want to add the hotel booking?</span>',
                        // icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#008000',
                        cancelButtonColor: '#d33',
                        cancelButtonText: 'No, cancel!',
                        confirmButtonText: 'Yes, confirm!',
                        customClass: 'sweet-alerts',
                    });

                    if (confirmation.isConfirmed) {
                        const response = await fetch(`${API_BASE_URL}/hotels/addHotelBooking`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: formData.toString(),
                        });

                        const data = await response.json();
                        if (response.ok && data.success === '1') {
                            const message = data.response.Message;

                            navigate('/Spoc/Hotel', { state: { message } });
                        } else {
                            const message2 = data.error;
                            alert(message2);
                            //  navigate('/Spoc/Hotel', { state: { message2 } });
                        }
                        //   console.log(data);
                    } //   console.log(data);
                }
            } else if (hasSingleEmployee === 1) {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    const formData = new URLSearchParams();
                    const send_sms = '1';
                    const send_email = '1';
                    formData.append('access_token', access_token);
                    formData.append('has_single_employee', hasSingleEmployee.toString());
                    formData.append('admin_id', admin_id);
                    formData.append('user_type', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('room_occupancy', inputValues.room_occupancy);
                    formData.append('arrival_datetime', formatForApi(inputValues.check_in));
                    formData.append('dep_datetime', formatForApi(inputValues.check_out));
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('nearby_location', inputValues.nearby_location);
                    formData.append('to_city', inputValues.Location);
                    formData.append('preferred_hotel', inputValues.Preferred);
                    formData.append('employee_id_1', '');
                    formData.append('contact_1"', '');
                    formData.append('age_1', '');
                    formData.append('gender_1', '');
                    formData.append('id_proof_type_1', '');
                    formData.append('id_proof_no_1', '');
                    formData.append('send_sms', send_sms);
                    formData.append('send_email', send_email);

                    const confirmation = await Swal.fire({
                        title: 'Confirm Booking',
                        html: '<span style="color: green;">Are you sure you want to add the hotel booking?</span>',
                        // text: 'Are you sure you want to add the flight booking?',
                        // icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#008000',
                        cancelButtonColor: '#d33',
                        cancelButtonText: 'No, cancel!',
                        confirmButtonText: 'Yes, confirm!',
                        customClass: 'sweet-alerts',
                    });

                    // console.log(inputValues.pickupDateTime);

                    if (confirmation.isConfirmed) {
                        const response = await fetch(`${API_BASE_URL}/hotels/addHotelBooking`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: formData.toString(),
                        });

                        const data = await response.json();
                        if (response.ok && data.success === '1') {
                            const message = data.response.Message;

                            navigate('/Spoc/Hotel', { state: { message } });
                        } else {
                            const message2 = data.error;
                            alert(message2);
                            //  navigate('/Spoc/Hotel', { state: { message2 } });
                        }
                        //   console.log(data);
                    }
                    //   console.log(data);
                }
            }
        } catch (error) {
            // console.error('Error adding booking:', error);
        } finally {
            setButtonDisabled(false); // Re-enable the button once the action is complete
        }
        // }
        // else {
        //    setErrorMessage(idCardNumberError);
        //   }
    };
    // console.log(inputValues.room_occupancy);

    const selectStyles = {
        option: (styles: any, { isSelected }: any) => ({
            ...styles,
            fontSize: 10, // Change font size
            color: isSelected ? 'black' : 'black', // Change text color
            backgroundColor: isSelected ? 'lightgray' : 'white', // Change background color
        }),
        singleValue: (styles: any) => ({
            ...styles,
            fontSize: 10,
            color: 'black', // Change text color of selected option in input box
        }),
    };
    const getErrorMessage = (index: number, field: keyof Employee) => {
        const fieldError = (errors.employeeDetails as FieldErrors<Employee>[] | undefined)?.[index]?.[field];
        return fieldError ? (fieldError.message as string) : null;
    };

    return (
        <div className="panel" id="justify_pills">
            <h5 className="heading_text font-bold dark:text-white-light ml-2 text-center">ADD HOTEL BOOKINGS</h5>

            <form className="md:space-y-2 md:p-5 center " onSubmit={handleSubmit(OnSubmit)}>
                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                    <div className="lg:grid-rows-6">
                        <div className="flex flex-row items-center w-full gap-4 mt-5">
                            <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                Visiting City<span>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <Controller
                                    name="Location"
                                    control={control}
                                    rules={{ required: 'Select the City' }}
                                    render={({ field }) => (
                                        <Select
                                            id="Location"
                                            className="Select input text-white-dark"
                                            value={cityoptions.find((option) => option.value === inputValues.Location)}
                                            onChange={(selectedOption) => {
                                                handleCityChange(selectedOption, 'Location');
                                                clearErrors('Location');
                                                field.onChange(selectedOption);
                                            }}
                                            options={cityoptions}
                                            isClearable
                                            placeholder="--Select--"
                                            classNamePrefix="select"
                                            styles={selectStyles}
                                        />
                                    )}
                                />
                                {errors.Location && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.Location.message)}</p>}
                                {/* <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                onChange={(e) => handle('Location', e.target.value)}
                                // onBlur={() => handleInputBlur('Location')}
                                // onChange={(e)=> handle}
                                value={inputValues.Location}
                                required
                            >
                                <option value="">Select a city</option>
                                {cities.length > 0 &&
                                    cities.map((city) => (
                                        <option key={city.id} value={city.name}>
                                            {city.name}
                                        </option>
                                    ))}
                            </select> */}
                            </div>
                        </div>
                        <div className="flex flex-row items-center w-full gap-4 mt-5">
                            <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                Check-in Datetime<span>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <Controller
                                    name="check_in"
                                    control={control}
                                    defaultValue={defaultCheckIn} // Use the already formatted string here
                                    rules={{ required: 'Choose the Pickup Date' }}
                                    render={({ field }) => (
                                        <Flatpickr
                                            data-enable-time
                                            options={{
                                                enableTime: true,
                                                dateFormat: 'd-m-Y h:i K', // Update to 12-hour AM/PM format
                                                time_24hr: false, // Use 12-hour format with AM/PM
                                                position: isRtl ? 'auto right' : 'auto left',
                                                minDate: getCurrentDateTime(),
                                            }}
                                            placeholder="DD-MM-YYYY"
                                            className="form-input"
                                            value={inputValues.check_in}
                                            onChange={(dates) => {
                                                if (dates.length) {
                                                    const selectedDate = moment(dates[0]).format('DD-MM-YYYY HH:mm'); // Format date to DD-MM-YYYY HH:mm
                                                    handleInputChange('check_in', selectedDate);
                                                    field.onChange(selectedDate);
                                                }
                                            }}
                                        />
                                    )}
                                />
                                {errors.check_in && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.check_in.message)}</p>}
                            </div>
                        </div>
                        <div className="flex flex-row items-center w-full gap-4 mt-5">
                            <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                Check-Out DateTime<span>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <Controller
                                    name="check_out"
                                    control={control}
                                    defaultValue={defaultCheckOut}
                                    rules={{
                                        required: 'Choose the Check Out Date',
                                        validate: (value) => {
                                            const checkOutTimeToDate = moment(value, 'DD-MM-YYYY HH:mm');
                                            const checkInFromDate = moment(inputValues.check_in, 'DD-MM-YYYY HH:mm');
                                            return checkOutTimeToDate.isAfter(checkInFromDate) || 'Check-in time must be before Check-out time';
                                        },
                                    }}
                                    render={({ field }) => (
                                        <Flatpickr
                                            data-enable-time
                                            options={{
                                                enableTime: true,
                                                dateFormat: 'd-m-Y h:i K', // Update to 12-hour AM/PM format
                                                time_24hr: false, // Use 12-hour format with AM/PM
                                                position: isRtl ? 'auto right' : 'auto left',
                                                minDate: inputValues.check_in || undefined,
                                            }}
                                            placeholder="DD-MM-YYYY"
                                            className="form-input"
                                            value={inputValues.check_out || computedDefaultCheckOut}
                                            onChange={(dates2) => {
                                                if (dates2.length) {
                                                    const selectedDate2 = moment(dates2[0]).format('DD-MM-YYYY HH:mm'); // Format date to DD-MM-YYYY HH:mm
                                                    handleInputChange('check_out', selectedDate2);
                                                    field.onChange(selectedDate2);
                                                }
                                            }}
                                        />
                                    )}
                                />
                                {errors.check_out && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.check_out.message)}</p>}
                            </div>
                        </div>
                        {has_assessment_codes && (
                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    Assessment City<span>*</span>
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <Controller
                                        name="assessment_city"
                                        control={control}
                                        rules={{ required: 'Select the Assessment City' }}
                                        render={({ field }) => (
                                            <Select
                                                id="assessment_city"
                                                className="Select input text-white-dark"
                                                value={options.find((option) => option.value === inputValues.assessment_city)}
                                                // {...register('assessment_city', { required: 'Select the Assessment City' })}
                                                onChange={(selectedOption) => {
                                                    handleAssCityChange(selectedOption, 'assessment_city');
                                                    clearErrors('assessment_city');
                                                    field.onChange(selectedOption);
                                                    clearErrors('assessment_city');
                                                }}
                                                options={options}
                                                isClearable
                                                placeholder="--Select--"
                                                classNamePrefix="select"
                                                styles={selectStyles}
                                            />
                                        )}
                                    />
                                    {errors.assessment_city && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.assessment_city.message)}</p>}
                                </div>
                            </div>
                        )}
                        {admin_id_1 && (
                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    From City<span>*</span>
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <select
                                        id="From_city"
                                        className="form-select text-white-dark"
                                        {...register('From_city', { required: 'Select the City' })}
                                        onChange={(e) => {
                                            handle('From_city', e.target.value);
                                            clearErrors('From_city');
                                        }}
                                        // onBlur={() => handleInputBlur('From_city')}
                                        // onChange={(e)=> handle}
                                        value={inputValues.From_city}
                                    >
                                        <option value="">Select a city</option>
                                        {cities.length > 0 &&
                                            cities.map((city) => (
                                                <option key={city.id} value={city.name}>
                                                    {city.name}
                                                </option>
                                            ))}
                                    </select>
                                    {errors.From_city && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.From_city.message)}</p>}
                                </div>
                            </div>
                        )}
                        {admin_id_1 && (
                            <div className="flex sm:flex-row flex-col center">
                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    Room Type 2<span>*</span>
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <select
                                        id="Room_type2"
                                        className="form-select text-white-dark"
                                        value={inputValues.Room_type2}
                                        {...register('Room_type2', { required: 'Select the Room Type' })}
                                        onChange={(e) => {
                                            handleInputChange('Room_type2', e.target.value);
                                            clearErrors('Room_type2');
                                        }}
                                        // onBlur={() => handleInputBlur('Room_type2')}
                                    >
                                        <option value="">--select--</option>
                                        <option value="Bucket 0">Bucket 0</option>
                                        <option value="Bucket 1">Bucket 1</option>
                                    </select>
                                    {errors.Room_type2 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.Room_type2.message)}</p>}
                                </div>
                            </div>
                        )}
                        <div className="flex flex-row items-center w-full gap-4 mt-5">
                            <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                Booking Reason/ Comment<span>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <textarea
                                    id="bookingReason"
                                    // type="text"
                                    placeholder="Reason/Comment For Booking"
                                    className="textarea"
                                    value={inputValues.bookingReason}
                                    {...register('bookingReason', { required: 'Enter the Booking Reason' })}
                                    onChange={(e) => {
                                        handleInputChange('bookingReason', e.target.value);
                                        clearErrors('bookingReason');
                                    }}
                                    // onBlur={() => handleInputBlur('bookingReason')}
                                />
                                {errors.bookingReason && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.bookingReason.message)}</p>}
                            </div>
                        </div>
                    </div>

                    <div className="lg:grid-rows-6">
                        <div className="flex flex-row items-center w-full gap-4 mt-5">
                            <label htmlFor="room_occupancy" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                Room Occupancy<span>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <select
                                    id="room_occupancy"
                                    className="form-select text-white-dark"
                                    value={inputValues.room_occupancy}
                                    {...register('room_occupancy', { required: 'Select the Room Occupancy' })}
                                    onChange={(e) => {
                                        handleInputChange('room_occupancy', e.target.value);
                                        clearErrors('room_occupancy');
                                    }}
                                >
                                    <option value="Single">Single</option>
                                    <option value="Double">Double</option>
                                    {/* <option value="Double">Double</option> */}
                                </select>
                                {errors.room_occupancy && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.room_occupancy.message)}</p>}
                            </div>
                        </div>
                        <div className="flex flex-row items-center w-full gap-4 mt-5">
                            <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                Nearby Location<span>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <Controller
                                    name="nearby_location"
                                    control={control}
                                    rules={{ required: 'Enter the Near By Location' }}
                                    render={({ field }) => (
                                        <ReactGoogleAutocomplete
                                            apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                            id="nearby_location"
                                            language="en"
                                            className="form-input"
                                            // {...field}
                                            // componentRestrictions={{ country: ['in', 'ca'] }}
                                            // {...register('nearby_location', { required: 'Enter the Near By Location' })}
                                            onPlaceSelected={(place) => {
                                                field.onChange(place);
                                                handleSelect('nearby_location', place);
                                            }}
                                            onChange={() => {
                                                clearErrors('nearby_location');
                                            }}
                                            options={{
                                                types: ['geocode'],
                                                componentRestrictions: { country: 'in' },
                                            }}
                                        />
                                    )}
                                />
                                {errors.nearby_location && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.nearby_location.message)}</p>}
                            </div>
                        </div>
                        <div className="flex flex-row items-center w-full gap-4 mt-5">
                            <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                Preferred Hotel<span>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <textarea
                                    id="Preferred"
                                    // type="text"
                                    placeholder="Preferred Hotel"
                                    className="textarea"
                                    value={inputValues.Preferred}
                                    {...register('Preferred', { required: 'Enter the Preferred Hotel' })}
                                    onChange={(e) => {
                                        handleInputChange('Preferred', e.target.value);
                                        clearErrors('Preferred');
                                    }}
                                    // onBlur={() => handleInputBlur('bookingReason')}
                                />
                                {errors.Preferred && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.Preferred.message)}</p>}
                            </div>
                        </div>
                        {has_assessment_codes && (
                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    Assessment Code / Project Code<span>*</span>
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <Controller
                                        name="assessment_code"
                                        control={control}
                                        rules={{ required: 'Select the Assessment code' }}
                                        render={({ field }) => (
                                            <Select
                                                id="code"
                                                className="Select input text-white-dark"
                                                value={options.find((option) => option.value === inputValues.assessment_code)}
                                                // {...register('code', { required: 'Select the Assessment Code' })}
                                                onChange={(selectedOption) => {
                                                    handleCodeChange(selectedOption, 'assessment_code');
                                                    field.onChange(selectedOption);
                                                    clearErrors('assessment_code');
                                                }}
                                                options={codeoptions}
                                                isClearable
                                                placeholder="--Select--"
                                                classNamePrefix="select"
                                                styles={selectStyles}
                                                // styles={customStyles}
                                            />
                                        )}
                                    />
                                    {errors.assessment_code && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.assessment_code.message)}</p>}
                                </div>
                            </div>
                        )}
                        {admin_id_1 && (
                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    Room Type 1<span>*</span>
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <select
                                        id="Room_type1"
                                        className="form-select text-white-dark"
                                        value={inputValues.Room_type1}
                                        {...register('Room_type1', { required: 'Select the Room Type' })}
                                        onChange={(e) => {
                                            handleInputChange('Room_type1', e.target.value);
                                            clearErrors('Room_type1');
                                        }}
                                        // onBlur={() => handleInputBlur('Room_type1')}
                                    >
                                        <option value="">--select--</option>
                                        <option value="1">Bucket 0</option>
                                        <option value="2">Bucket 1</option>
                                    </select>
                                    {errors.Room_type1 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.Room_type1.message)}</p>}
                                </div>
                            </div>
                        )}
                        {/* {hasSingleEmployee === 0 && (
                        <div className="flex flex-row items-center w-full gap-4 mt-5">
                            <label htmlFor="numberOfEmployees" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                Number Of Employee<span>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <select
                                    id="numberOfEmployees"
                                    className="form-select text-white-dark"
                                    value={numberOfEmployees} // Set the default value to 1
                                    value={inputValues.numberOfEmployees || ''}
                                    onChange={(e) => handleNumberOfEmployeesChange(e.target.value)}
                                >
                                    /<option value="">--select--</option>
                                    {optionsArray.map((option) => (
                                        <option key={option} value={option}>
                                            {option}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    )} */}
                    </div>
                </div>

                <hr></hr>
                <br></br>

                <div>
                    {numberOfEmployees > 0 && (
                        <>
                            <div>
                                <h5 className="text-sm font-semibold dark:text-white-light ml-2 text-center">EMPLOYEE DETAILS</h5>
                            </div>
                            {/* {errorMessage && (
                        <div style={{ color: 'red', fontSize: '14px', textAlign: 'center' }}>{errorMessage}</div>
                    )} */}
                            <br />
                            <div className="grid lg:grid-cols-1 p-2 Add_form space-y-2">
                                {[...Array(numberOfEmployees)].map((_, index) => {
                                    const employeeKey = `employee${index + 1}` as keyof InputState;
                                    //   const contactKey = `contact_number${index + 1}` as keyof InputState;
                                    //   const ageKey = `age${index + 1}` as keyof InputState;
                                    //   const genderKey = `gender${index + 1}` as keyof InputState;
                                    return (
                                        <div key={index} className="flex flex-row  w-full gap-4 ">
                                            <label htmlFor={`horizontalEmail${index + 1}`} className="w-1/4_employee sm:ltr:mr-2 rtl:ml-2">
                                                Employee {index + 1}
                                                <span>*</span>
                                            </label>
                                            <div className="grid lg:grid-cols-6 w-full">
                                                <div className="mb-3">
                                                    <select
                                                        id={`employee${index + 1}`}
                                                        className="form-select text-white-dark border-black "
                                                        value={(employeeDetails[index] as Employee)?.people_name || ''}
                                                        onChange={(e) => {
                                                            handleEvent(index, e.target.value);
                                                            clearAllErrors(index);
                                                        }}
                                                    >
                                                        <option value="">--Select--</option>
                                                        {employee.map((emp) => (
                                                            <option
                                                                key={emp.people_cid}
                                                                value={emp.people_name}
                                                                className={
                                                                    selectedEmployees.has(emp.people_name) && (employeeDetails[index] as Employee)?.people_name !== emp.people_name
                                                                        ? 'option-faded'
                                                                        : 'option-dark'
                                                                }
                                                                disabled={selectedEmployees.has(emp.people_name) && (employeeDetails[index] as Employee)?.people_name !== emp.people_name}
                                                            >
                                                                {emp.people_name} | {emp.people_cid}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    {reqerrors[employeeKey] && <div className="error">{reqerrors[employeeKey]}</div>}
                                                </div>
                                                <div className="sm:flex-row flex-col mb-3 center w-full">
                                                    <input
                                                        id={`contact_number${index + 1}`}
                                                        type="text"
                                                        placeholder="Contact Number"
                                                        className="form-input"
                                                        value={(employeeDetails[index] as Employee)?.people_contact || ''}
                                                        // {...register(`employeeDetails[${index}].people_contact`, { required: 'Enter the Contact No.', })}
                                                        onChange={(e) => {
                                                            handleChange(index, 'people_contact', e.target.value);
                                                            clearAllErrors(index);
                                                        }}
                                                        onKeyPress={handleKeypress}
                                                        style={{ color: 'grey' }}
                                                        readOnly
                                                    />

                                                    {/* {reqerrors[contactKey] && <div className="error">{reqerrors[contactKey]}</div>} */}
                                                </div>
                                                <div className="sm:flex-row flex-col mb-3 center w-full">
                                                    <input
                                                        id={`age${index + 1}`}
                                                        type="text"
                                                        placeholder="Age Of Passenger"
                                                        className="form-input"
                                                        value={(employeeDetails[index] as Employee)?.age || ''}
                                                        // {...register(`employeeDetails[${index}].age`, { required: 'Enter the Age' })}
                                                        onChange={(e) => {
                                                            handleChange(index, 'age', e.target.value);
                                                        }}
                                                        onKeyDown={(e) => {
                                                            const key = e.key;
                                                            const value = (e.target as HTMLInputElement).value;

                                                            // Allow digits, backspace, and delete keys
                                                            if (!/^[0-9]$/.test(key) && key !== 'Backspace' && key !== 'Delete') {
                                                                e.preventDefault();
                                                            } else if (
                                                                /^[0-9]$/.test(key) &&
                                                                value.length >= 2 &&
                                                                (e.target as HTMLInputElement).selectionStart === (e.target as HTMLInputElement).selectionEnd
                                                            ) {
                                                                e.preventDefault();
                                                            }
                                                        }}
                                                        style={{ color: 'grey' }}
                                                        readOnly
                                                    />
                                                    {/* {reqerrors[ageKey] && <div className="error">{reqerrors[ageKey]}</div>} */}
                                                </div>
                                                <div className="sm:flex-row flex-col mb-3 center w-full">
                                                    <input
                                                        id={`gender${index + 1}`}
                                                        className="form-input text-white-dark"
                                                        style={{ color: 'grey' }}
                                                        readOnly
                                                        value={(employeeDetails[index] as Employee)?.gender || ''}
                                                        // {...register(`employeeDetails[${index}].gender`, { required: 'Select the Gender' })}
                                                        onChange={(e) => {
                                                            handleChange(index, 'gender', e.target.value);
                                                        }}
                                                    />

                                                    {/* {reqerrors[genderKey] && <div className="error">{reqerrors[genderKey]}</div>} */}
                                                </div>
                                                <div className="sm:flex-row flex-col mb-3 center w-full">
                                                    <input
                                                        id={`idProofType${index + 1}`}
                                                          className="form-input text-white-dark"
                                                        placeholder="Id Proof Type"
                                                        value={(employeeDetails[index] as Employee)?.id_proof_type || ''}
                                                        // {...register(`employeeDetails[${index}].id_proof_type`, { required: 'Select the Id Proof' })}
                                                        // onChange={(e) => {handleChange(index, 'id_proof_type', e.target.value)}}
                                                        style={{ color: 'grey' }}
                                                        readOnly
                                                    />
                                                </div>
                                                <div className=" sm:flex-row flex-col mb-3 center w-full">
                                                    <div className="grid sm:grid-rows-2">
                                                        <input
                                                            id={`idCardNumber${index + 1}`}
                                                            type="text"
                                                            placeholder="ID Card Number"
                                                             className="form-input text-white-dark"
                                                            value={(employeeDetails[index] as Employee)?.id_proof_no || ''}
                                                            // {...register(`employeeDetails[${index}].id_proof_no`, { required: 'Enter the Id No.' })}
                                                            onChange={(e) => {
                                                                handleChange(index, 'id_proof_no', e.target.value);
                                                            }}
                                                            style={{ color: 'grey' }}
                                                            readOnly
                                                        />
                                                        <div></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="grid lg:grid-cols-3 p-2 gap-5">
                                {/* {emperror && (
                                            <div style={{ color: 'red', fontSize: '10px' }}>{emperror}</div>
                                        )} */}
                                {/* {idCardNumberError && (
                                            <div style={{ color: 'red', fontSize: '10px' }}>{idCardNumberError}</div>
                                        )} */}
                            </div>
                        </>
                    )}
                </div>
                {is_hotel_0 && <h6 className="red-text text-center">You do not have access to request Hotel Booking.</h6>}

                {has_auth_level && is_hotel && (
                    <div className="flex justify-center mb-5 gap-20 mt-6">
                        <div>
                            <button type="submit" className="btn btn-primary mr-2" onClick={validateForm} disabled={buttonDisabled}>
                                Apply For Approval And Book
                            </button>
                        </div>
                    </div>
                )}
                {has_auth_level2 && is_hotel && (
                    <div className="flex justify-center">
                        <div>
                            <button type="submit" className="btn btn-primary mr-2 button_color" onClick={validateForm} disabled={buttonDisabled}>
                                Book Now
                            </button>
                        </div>
                    </div>
                )}
            </form>
        </div>
    );
};

export default AddHotelBookings;
