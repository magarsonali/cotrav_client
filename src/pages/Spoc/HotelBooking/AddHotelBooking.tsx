import React, { ChangeEvent, Fragment, useEffect, useState } from 'react';
import IconCode from '../../../components/Icon/IconCode';
import { Tab } from '@headlessui/react';
import ReactGoogleAutocomplete from 'react-google-autocomplete';
import { API_BASE_URL } from '../../API';
import Swal from 'sweetalert2';
import { Navigate, useNavigate } from 'react-router-dom';
import { useForm, SubmitHandler, Controller, FieldErrors } from 'react-hook-form';
import Select, { ActionMeta, SingleValue } from 'react-select';
import Datetime from 'react-datetime';
import 'react-datetime/css/react-datetime.css';
import moment from 'moment';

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
const AddHotelBookings = () => {
    const navigate = useNavigate();
    const [numberOfEmployees, setNumberOfEmployees] = useState(1);
    const access_token = localStorage.getItem('access_token');
    const admin_id = localStorage.getItem('admin_id');
    const admin_id_1 = localStorage.getItem('admin_id') == '1';
    const subgroup_id = localStorage.getItem('subgroup_id');
    const group_id = localStorage.getItem('group_id');
    const user_type = localStorage.getItem('userRole');
    const [code, setCode] = useState<Assessment[]>([]);
    const [asseCity, setAsseCity] = useState<Assessment_city[]>([]);
    const [employee, setEmployee] = useState<Employee[]>([]);
    const [cities, setCities] = useState<City[]>([]);
    const has_auth_level = localStorage.getItem('has_auth_level') == '1';
    const has_auth_level2 = localStorage.getItem('has_auth_level') == '0';
    const has_assessment_codes = localStorage.getItem('has_assessment_city') == '1';
    const Hotel = localStorage.getItem('is_hotel') == '0';

    const [hasSingleEmployee, setHasSingleEmployee] = useState<number | null>(null);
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
        const value = localStorage.getItem('has_single_employee');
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
        numberOfEmployees: '',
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
    });

    const handle = (fieldName: keyof InputState, value: string) => {
        setInputValues((prevValues) => ({
            ...prevValues,
            [fieldName]: value,
        }));
    };
    const [employeeOptions, setEmployeeOptions] = useState<number[]>([]);
    const [hotelTime, setHotelTime] = useState<InputState>({
        Location: '',
        From_city: '',
        Room_type1: '',
        Room_type2: '',
        pickupLocation: '',
        pickupDateTime: '',
        taxiType: '',
        bookingReason: '',
        numberOfEmployees: '',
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

    const formatDate = (date: Date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${year}-${month}-${day}T${hours}:${minutes}`;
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

        // Also set hotelTime to the same initial values
        setHotelTime((prevValues) => ({
            ...prevValues,
            check_in: formattedCheckInDate,
            check_out: formattedCheckOutDate,
        }));
    }, []);
    const defaultCheckIn = moment();
    const defaultCheckOut = moment().add(1, 'hour');

    const Check_inTimeFrom = watch('check_in') || defaultCheckIn.format('YYYY-MM-DDTHH:mm');

    const handleDateChange = (newDate:any) => {
        if (!newDate) {
            setInputValues((prevValues) => ({
                ...prevValues,
                check_out: '',
            }));
            clearErrors('check_out');
            return;
        }

        const date = typeof newDate === 'string' ? moment(newDate) : newDate;
        const roundedDate = date.clone().minute(Math.round(date.minute() / 5) * 5).second(0);

        setInputValues((prevValues) => ({
            ...prevValues,
            check_out: roundedDate.format('YYYY-MM-DDTHH:mm'),
        }));
        setValue('check_out', roundedDate.format('YYYY-MM-DDTHH:mm'));
        clearErrors('check_out');
    };

    const handleDateChange2 = (newDate:any) => {
        if (!newDate) {
            setInputValues((prevValues) => ({
                ...prevValues,
                check_in: '',
                check_out: '', // Also reset check_out
            }));
            clearErrors('check_in');
            clearErrors('check_out');
            return;
        }

        const date = typeof newDate === 'string' ? moment(newDate) : newDate;
        const roundedDate = date.clone().minute(Math.round(date.minute() / 5) * 5).second(0);

        const newCheckOutDate = roundedDate.clone().add(1, 'hour');

        setInputValues((prevValues) => ({
            ...prevValues,
            check_in: roundedDate.format('YYYY-MM-DDTHH:mm'),
            check_out: newCheckOutDate.format('YYYY-MM-DDTHH:mm'),
        }));
        setValue('check_in', roundedDate.format('YYYY-MM-DDTHH:mm'));
        setValue('check_out', newCheckOutDate.format('YYYY-MM-DDTHH:mm'));
        clearErrors('check_in');
        clearErrors('check_out');
    };

    const minDateTo = inputValues.check_in ? new Date(inputValues.check_in) : new Date();
    minDateTo.setDate(minDateTo.getDate() + 0);

    const handleInputChange = (fieldName: string, value: string | Date) => {
        let newInputValues = { ...inputValues, [fieldName]: value };

        if (fieldName === 'check_in') {
            const newCheckInDate = new Date(value);
            const newCheckOutDate = new Date(newCheckInDate);
            newCheckOutDate.setHours(newCheckOutDate.getHours() + 1);
            newInputValues.check_out = formatDate(newCheckOutDate);
        }

        setInputValues(newInputValues);
        setHotelTime(newInputValues);

        if (fieldName === 'room_occupancy') {
            if (value === 'Single') {
                setEmployeeOptions([1]);
            } else {
                setEmployeeOptions([1, 2]);
            }
        }
    };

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

        console.log('Extracted city:', city);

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
                // console.log(data2);
                // const data3 = data2.people_cid();
                // console.log(data);
                setEmployee(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching :', error);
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
    const [idCardNumberError, setIdCardNumberError] = useState<string[]>([]);
    const [maxLength, setMaxLength] = useState(Infinity);
    const [contactErrors, setContactErrors] = useState<string[]>([]);
    const [contactNumber, setContactNumber] = useState('');
    const [emperror, setempError] = useState('');
    const handleValidSubmit = () => {
        let isContactValid = true;
        let isIdProofValid = true;
        let idCardNumberErrorTemp: React.SetStateAction<string[]> = [];

        employeeDetails.forEach((employee, index) => {
            const idProofType = (employeeDetails[index] as Employee)?.id_proof_type || '';
            const idCardNumber = (employeeDetails[index] as Employee)?.id_proof_no || '';

            let errorMessage = '';

            if (!idProofType) {
                isIdProofValid = false;
                errorMessage = `Please select an ID proof type for employee`;
            } else if (!idCardNumber) {
                isIdProofValid = false;
                errorMessage = `Please enter an ID card number for employee `;
            } else {
                switch (idProofType) {
                    case 'Adhar Card':
                        if (idCardNumber.length !== 12) {
                            isIdProofValid = false;
                            errorMessage = `Adhar card number for employee  must be 12 digits`;
                        } else if (!/^[0-9]{12}$/.test(idCardNumber)) {
                            isIdProofValid = false;
                            errorMessage = `Please enter the ADHAR CARD no. in proper format for employee `;
                        }
                        break;
                    case 'Pan Card':
                        if (idCardNumber.length !== 10) {
                            isIdProofValid = false;
                            errorMessage = `Pan card number for employee  must be 10 characters`;
                        } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(idCardNumber)) {
                            isIdProofValid = false;
                            errorMessage = `Please enter the PAN CARD no. in proper format for employee `;
                        }
                        break;
                    case 'Voter ID':
                        if (idCardNumber.length !== 10) {
                            isIdProofValid = false;
                            errorMessage = `Voter ID number for employee must be 10 digits`;
                        } else if (!/^[A-Z]{3}[0-9]{7}$/.test(idCardNumber)) {
                            isIdProofValid = false;
                            errorMessage = `Please enter the VOTER ID no. in proper format for employee `;
                        }
                        break;
                    case 'Driving License':
                        if (idCardNumber.length < 6 || idCardNumber.length > 15) {
                            isIdProofValid = false;
                            errorMessage = `Driving license number for employee  must be between 6 and 15 characters`;
                        } else if (!/^[A-Z]{2}[0-9]{2}[0-9]{11}$/.test(idCardNumber)) {
                            isIdProofValid = false;
                            errorMessage = `Please enter the DRIVING LICENSE no. in proper format for employee`;
                        }
                        break;
                    default:
                        isIdProofValid = false;
                        errorMessage = `Select ID proof type for employee ${index + 1}`;
                }
            }

            idCardNumberErrorTemp[index] = errorMessage;

            const contactNumber = (employeeDetails[index] as Employee)?.people_contact || '';
            console.log(contactNumber);
            if (contactNumber.length !== 10) {
                isContactValid = false;
                setContactErrors((prevErrors: any) => [...prevErrors, `Contact number  should be exactly 10 digits`]);
            } else {
                isContactValid = true;
                setContactErrors((prevErrors: any) => [...prevErrors, '']);
            }
        });
        setIdCardNumberError(idCardNumberErrorTemp);
        if (!isContactValid || !isIdProofValid) {
            // Prevent form submission if either ID proof or contact number validation fails
            return false;
        }
        return isContactValid && isIdProofValid;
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

    const handleIdCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const value = e.target.value;
        const idProofType = (employeeDetails[index] as Employee)?.id_proof_type;

        // Update maxLength based on ID proof type
        if (idProofType === 'Adhar Card') {
            setMaxLength(12);
        } else if (idProofType === 'Pan Card' || idProofType === 'Voter ID') {
            setMaxLength(10);
        } else if (idProofType === 'Driving License') {
            setMaxLength(15);
        } else {
            setMaxLength(Infinity); // Default to no limit
        }

        // Allow only valid characters based on ID proof type
        let isValidChar = true;
        switch (idProofType) {
            case 'Adhar Card':
                isValidChar = /^[0-9]*$/.test(value); // Allow only digits
                break;
            case 'Pan Card':
                isValidChar = /^[A-Z0-9]*$/.test(value); // Allow only uppercase letters and digits
                break;
            case 'Voter ID':
                isValidChar = /^[A-Z0-9]*$/.test(value); // Allow only digits
                break;
            case 'Driving License':
                isValidChar = /^[A-Z0-9]*$/.test(value); // Allow only uppercase letters and digits
                break;
            default:
                isValidChar = true; // Allow anything for other ID proof types
        }

        // Update the value only if it's within maxLength and contains valid characters
        if (value.length <= maxLength && isValidChar) {
            (employeeDetails[index] as Employee).id_proof_no = value;
        }
    };

    const [errorvalidMessage, setvalidErrorMessage] = useState('');
    //SubmitForm
    const OnSubmit = async (e: any) => {
        //  event.preventDefault();

        const isIdProofValid = handleValidSubmit();

        if (!isIdProofValid) {
            setvalidErrorMessage('Please fix the errors before submitting the form.');
            return;
        }
        try {
            if (hasSingleEmployee === 0) {
                if (access_token && admin_id_1 && subgroup_id && group_id && user_type) {
                    const admin_id_1 = '1';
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
                    formData.append('arrival_datetime', inputValues.check_in);
                    formData.append('dep_datetime', inputValues.check_out);
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('nearby_location', inputValues.nearby_location);
                    formData.append('to_city', inputValues.Location);
                    formData.append('from_city', inputValues.From_city);
                    formData.append('room_type', inputValues.Room_type1);
                    formData.append('room_type_2', inputValues.Room_type2);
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
                    console.log('Form Data:', formData.toString());
                    // console.log(inputValues.pickupDateTime);
                    const confirmation = await Swal.fire({
                        title: 'Confirm Booking',
                        text: 'Are you sure you want to Add this booking?',
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#d33',
                        cancelButtonColor: '#3085d6',
                        confirmButtonText: 'Yes!',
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
                    formData.append('arrival_datetime', inputValues.check_in);
                    formData.append('dep_datetime', inputValues.check_out);
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('nearby_location', inputValues.nearby_location);
                    formData.append('to_city', inputValues.Location);
                    formData.append('from_city', inputValues.From_city);
                    formData.append('room_type', inputValues.Room_type1);
                    formData.append('room_type_2', inputValues.Room_type2);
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
                    console.log('Form Data:', formData.toString());
                    // console.log(inputValues.pickupDateTime);
                    const confirmation = await Swal.fire({
                        title: 'Confirm Booking',
                        text: 'Are you sure you want to Add this booking?',
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#d33',
                        cancelButtonColor: '#3085d6',
                        confirmButtonText: 'Yes!',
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
                    formData.append('access_token', access_token);
                    formData.append('has_single_employee', hasSingleEmployee.toString());
                    formData.append('admin_id', admin_id);
                    formData.append('user_type', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('room_occupancy', inputValues.room_occupancy);
                    formData.append('arrival_datetime', inputValues.check_in);
                    formData.append('dep_datetime', inputValues.check_out);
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

                    const confirmation = await Swal.fire({
                        title: 'Confirm Booking',
                        text: 'Are you sure you want to Add this booking?',
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#d33',
                        cancelButtonColor: '#3085d6',
                        confirmButtonText: 'Yes!',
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
            console.error('Error adding booking:', error);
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
            <h5 className="text-sm font-semibold dark:text-white-light ml-2 text-center">ADD HOTEL BOOKINGS</h5>

            <form className="space-y-2 p-5 center " onSubmit={handleSubmit(OnSubmit)}>
                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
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
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="room_occupancy" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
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
                                // onBlur={() => handleBlur('room_occupancy')}
                            >
                                <option value="">--select--</option>
                                <option value="Single">Single</option>
                                <option value="Double">Double</option>
                            </select>
                            {errors.room_occupancy && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.room_occupancy.message)}</p>}
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Check-in Datetime<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <Controller
                                name="check_in"
                                control={control}
                                defaultValue={defaultCheckIn.format('YYYY-MM-DDTHH:mm')}
                                rules={{ required: 'Choose the Pickup Date' }}
                                render={({ field }) => (
                                    <Datetime
                                        {...field}
                                        value={field.value ? moment(field.value) : moment(defaultCheckIn)}
                                        onChange={(newDate) => {
                                            handleDateChange2(newDate);
                                            field.onChange(newDate);
                                        }}
                                        dateFormat="YYYY-MM-DD"
                                        timeFormat="HH:mm"
                                        timeConstraints={{ minutes: { min: 0, max: 59, step: 5 } }}
                                        inputProps={{ className: 'form-input', placeholder: 'yyyy-mm-dd HH:mm' }}
                                    />
                                )}
                            />
                            {errors.check_in && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.check_in.message)}</p>}
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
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
                                    />
                                )}
                            />
                            {errors.nearby_location && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.nearby_location.message)}</p>}
                        </div>
                    </div>
                </div>
                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Check-Out DateTime<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <Controller
                                name="check_out"
                                control={control}
                                defaultValue={defaultCheckOut.format('YYYY-MM-DDTHH:mm')}
                                rules={{
                                    required: 'Choose the Check Out Date',
                                    validate: (value) => {
                                        const Check_inTimeToDate = moment(value);
                                        const Check_inFromDate = moment(Check_inTimeFrom);
                                        return Check_inTimeToDate.isAfter(Check_inFromDate) || 'Check-in time must be before Check-out time';
                                    },
                                }}
                                render={({ field }) => (
                                    <Datetime
                                        {...field}
                                        value={field.value ? moment(field.value) : moment(defaultCheckOut)}
                                        onChange={(newDate) => {
                                            handleDateChange(newDate);
                                            field.onChange(newDate);
                                        }}
                                        dateFormat="YYYY-MM-DD"
                                        timeFormat="HH:mm"
                                        timeConstraints={{ minutes: { min: 0, max: 59, step: 5 } }}
                                        inputProps={{ className: 'form-input', placeholder: 'yyyy-mm-dd HH:mm' }}
                                        isValidDate={(current) => current.isAfter(moment(minDateTo))} // Ensure the selected date is after minDateTo
                                    />
                                )}
                            />
                            {errors.check_out && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.check_out.message)}</p>}
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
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
                </div>
                {has_assessment_codes && (
                    <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                        <div className="flex sm:flex-row flex-col center">
                            <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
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
                                {/* <select
                                id="ctnSelect1"
                                className="form-select text-white-dark"
                                onChange={(e) => handleInputChange('assessment_city', e.target.value)}
                                // onBlur={() => handleInputBlur('assessment_city')}
                                required
                            >
                                <option value="">--Select--</option>
                                {asseCity.length > 0 &&
                                    asseCity.map((Assessment_city) => (
                                        <option key={Assessment_city.id} value={Assessment_city.name}>
                                            {Assessment_city.name}
                                        </option>
                                    ))}
                            </select> */}
                            </div>
                        </div>
                        <div className="flex sm:flex-row flex-col center">
                            <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                Assessment Code<span>*</span>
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
                                {/* <select id="ctnSelect1" className="form-select text-white-dark" onChange={(e) => handleInputChange('assessment_code', e.target.value)} required>
                                <option value="">--Select--</option>
                                {code.length > 0 &&
                                    code.map((Assessment) => (
                                        <option key={Assessment.id} value={Assessment.assessment_code}>
                                            {Assessment.assessment_code} {Assessment.code_desc}
                                        </option>
                                    ))}
                            </select> */}
                            </div>
                        </div>
                    </div>
                )}
                {admin_id_1 && (
                    <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                        <div className="flex sm:flex-row flex-col center">
                            <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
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
                        <div className="flex sm:flex-row flex-col center">
                            <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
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
                    </div>
                )}
                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                    {hasSingleEmployee === 0 && (
                        <div className="flex sm:flex-row flex-col center">
                            <label htmlFor="numberOfEmployees" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                Number Of Employee<span>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <select
                                    id="numberOfEmployees"
                                    className="form-select text-white-dark"
                                    // value={inputValues.numberOfEmployees || ''}
                                    onChange={(e) => handleNumberOfEmployeesChange(e.target.value)}
                                >
                                    {/* /<option value="">--select--</option> */}
                                    {employeeOptions.map((option) => (
                                        <option key={option} value={option}>
                                            {option}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    )}
                    {admin_id_1 && (
                        <div className="flex sm:flex-row flex-col center">
                            <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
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
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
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

                <hr></hr>
                <br></br>

                <div>
                    {hasSingleEmployee === 0 && numberOfEmployees > 0 && (
                        <>
                            <div>
                                <h5 className="text-sm font-semibold dark:text-white-light ml-2 text-center">EMPLOYEE DETAILS</h5>
                            </div>
                            {/* {errorMessage && (
                        <div style={{ color: 'red', fontSize: '14px', textAlign: 'center' }}>{errorMessage}</div>
                    )} */}
                            <br />
                            <div className="grid lg:grid-cols-1 p-2 Add_form space-y-2">
                                {[...Array(numberOfEmployees)].map((_, index) => (
                                    <div key={index} className="flex sm:flex-row flex-col center">
                                        <label htmlFor={`horizontalEmail${index + 1}`} className="mb-0 label_width_employee sm:ltr:mr-2 rtl:ml-2">
                                            Employee {index + 1}
                                            <span>*</span>
                                        </label>
                                        <div className="grid lg:grid-cols-6 w-full">
                                            <div>
                                                <Controller
                                                    name={`employeeDetails[${index}].people_name`}
                                                    control={control}
                                                    // defaultValue={(employeeDetails[index] || {}).people_name || ''}
                                                    rules={{ required: 'Select the Employee' }}
                                                    render={({ field }) => (
                                                        <select
                                                            id={`employee${index + 1}`}
                                                            className="form-select text-white-dark"
                                                            value={(employeeDetails[index] as Employee)?.people_name || ''}
                                                            // {...register(`employeeDetails[${index}].people_name`, { required: 'Select the Employee' })}
                                                            onChange={(e) => {
                                                                handleEvent(index, e.target.value);
                                                                clearErrors(`employeeDetails[${index}].people_name`);
                                                                field.onChange(e);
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
                                                    )}
                                                />
                                                {/* {(employeeDetails[index] as Employee)?.people_name === '' && errors.people_name && (
                                    <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.people_name.message)}</p>
                                    )} */}
                                                {getErrorMessage(index, 'people_name') && <p style={{ color: 'red', fontSize: '10px' }}>{getErrorMessage(index, 'people_name')}</p>}
                                                {/* {errors.people_name && (
                                    <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.people_name.message)}</p>
                                    )} */}
                                            </div>
                                            <div className="sm:flex-row flex-col center w-full">
                                                <input
                                                    id={`contact_number${index + 1}`}
                                                    type="text"
                                                    placeholder="Contact Number"
                                                    className="form-input"
                                                    value={(employeeDetails[index] as Employee)?.people_contact || ''}
                                                    {...register(`employeeDetails[${index}].people_contact`, { required: 'Enter the Contact No.' })}
                                                    onChange={(e) => {
                                                        handleChange(index, 'people_contact', e.target.value);
                                                        setContactNumber(e.target.value);
                                                        clearErrors(`employeeDetails[${index}].people_contact`);
                                                    }}
                                                    onKeyPress={handleKeypress}
                                                />

                                                {contactErrors[index] && <div style={{ color: 'red', fontSize: '10px' }}>{contactErrors[index]}</div>}
                                                {errors.people_contact && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.people_contact.message)}</p>}
                                            </div>
                                            <div className="sm:flex-row flex-col center w-full">
                                                <input
                                                    id={`Age${index + 1}`}
                                                    type="text"
                                                    placeholder="Age Of Passenger"
                                                    className="form-input"
                                                    value={(employeeDetails[index] as Employee)?.age || ''}
                                                    {...register(`employeeDetails[${index}].age`, { required: 'Enter the Age' })}
                                                    onChange={(e) => {
                                                        handleChange(index, 'age', e.target.value);
                                                        clearErrors(`employeeDetails[${index}].age`);
                                                    }}
                                                    onKeyPress={(e) => {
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
                                                />
                                                {(employeeDetails[index] as Employee)?.age === '' && errors.age && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.age.message)}</p>}
                                                {/* {errors.age && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.age.message)}</p>} */}
                                            </div>
                                            <div className="sm:flex-row flex-col center w-full">
                                                <select
                                                    id={`gender${index + 1}`}
                                                    className="form-select text-white-dark"
                                                    value={(employeeDetails[index] as Employee)?.gender || ''}
                                                    {...register(`employeeDetails[${index}].gender`, { required: 'Select the Gender' })}
                                                    onChange={(e) => {
                                                        handleChange(index, 'gender', e.target.value);
                                                        clearErrors(`employeeDetails[${index}].gender`);
                                                    }}
                                                >
                                                    <option value="">Gender</option>
                                                    <option value="Male">Male</option>
                                                    <option value="Female">Female</option>
                                                    <option value="Other">Other</option>
                                                </select>
                                                {(employeeDetails[index] as Employee)?.gender === '' && errors.gender && (
                                                    <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.gender.message)}</p>
                                                )}
                                                {/* {errors.gender && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.gender.message)}</p>} */}
                                            </div>
                                            <div className="sm:flex-row flex-col center w-full">
                                                <select
                                                    id={`idProofType${index + 1}`}
                                                    className="form-select text-white-dark"
                                                    value={(employeeDetails[index] as Employee)?.id_proof_type || ''}
                                                    {...register(`employeeDetails[${index}].id_proof_type`, { required: 'Select the Id Proof' })}
                                                    onChange={(e) => {
                                                        handleChange(index, 'id_proof_type', e.target.value), clearErrors(`employeeDetails[${index}].id_proof_type`);
                                                    }}
                                                >
                                                    <option value="">ID Proof Type</option>
                                                    <option value="Adhar Card">Adhar Card</option>
                                                    <option value="Pan Card">Pan Card</option>
                                                    <option value="Voter ID">Voter ID</option>
                                                    <option value="Driving License">Driving License</option>
                                                </select>
                                                {/* {(employeeDetails[index] as Employee)?.id_proof_type === '' && errors.id_proof_type && (
                                            <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.id_proof_type.message)}</p>
                                        )}   */}
                                                {/* {errors.id_proof_type && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.id_proof_type.message)}</p>} */}
                                            </div>
                                            <div className="flex sm:flex-row flex-col center w-full">
                                                <div className="grid sm:grid-rows-2">
                                                    <input
                                                        id={`idCardNumber${index + 1}`}
                                                        type="text"
                                                        placeholder="ID Card Number"
                                                        className="form-textarea"
                                                        value={(employeeDetails[index] as Employee)?.id_proof_no || ''}
                                                        {...register(`employeeDetails[${index}].id_proof_no`, { required: 'Enter the Id No.' })}
                                                        onChange={(e) => {
                                                            handleChange(index, 'id_proof_no', e.target.value);
                                                            handleIdCardNumberChange(e, index);
                                                            clearErrors(`employeeDetails[${index}].id_proof_no`);
                                                        }}
                                                        maxLength={maxLength}
                                                        onKeyDown={(e) => {
                                                            // Prevent entering extra digits after maxLength
                                                            if (e.key.match(/[0-9]/) && (e.target as HTMLInputElement).value.length >= maxLength) {
                                                                e.preventDefault();
                                                            }
                                                        }}
                                                    />
                                                    <div>
                                                        {/* {(employeeDetails[index] as Employee)?.id_proof_no === '' && idCardNumberError && (
                                        <div style={{ color: 'red', fontSize: '10px' }}>{idCardNumberError}</div>
                                        )} */}
                                                        {idCardNumberError[index] && <div style={{ color: 'red', fontSize: '12px' }}>{idCardNumberError[index]}</div>}
                                                        {/* {(employeeDetails[index] as Employee)?.id_proof_no === '' && errors.id_proof_no && (
                                            <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.id_proof_no.message)}</p>
                                        )} */}

                                                        {/* {errors.id_proof_no && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.id_proof_no.message)}</p>} */}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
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
                {has_auth_level && (
                    <div className="flex justify-center mb-5 gap-20 mt-6">
                        <div>
                            <button type="submit" className="btn btn-primary mr-2">
                                Apply For Approval And Book
                            </button>
                        </div>
                    </div>
                )}
                {has_auth_level2 && (
                    <div className="flex justify-center">
                        <div>
                            <button type="submit" className="btn btn-primary mr-2">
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
