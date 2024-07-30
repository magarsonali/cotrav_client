import React, { ChangeEvent, Fragment, useEffect, useState } from 'react';
import IconCode from '../../../components/Icon/IconCode';
// import { GoogleComponent } from 'react-google-autocomplete';
import { Field, Form, Formik } from 'formik';
import { Tab } from '@headlessui/react';
import ReactGoogleAutocomplete from 'react-google-autocomplete';
import IconX from '../../../components/Icon/IconX';
import Swal from 'sweetalert2';
import { API_BASE_URL } from '../../API';
import { useNavigate } from 'react-router-dom';
import { useForm, SubmitHandler, Controller } from 'react-hook-form';
import { SingleValue } from 'react-select';
import Select from 'react-select';
import Datetime from 'react-datetime';
import 'react-datetime/css/react-datetime.css';
import moment from 'moment';
interface InputState {
    [key: string]: any;
    pickupLocation: string;
    pickupDateTime: string;
    taxiType: string;
    expectedHoursUsage: string;
    expectedKmsUsage: string;
    suggestedPackage: string;
    selectedPackage: string;
    bookingReason: string;
    numberOfEmployees: string;
    pickupCity: string;
    id: string;
    employee: string;
    numberOfDays: string;
    assessment_code: string;
    assessment_city: string;

    pickupLocation2: string;
    pickupDateTime2: string;
    taxiType2: string;
    suggestedPackage2: string;
    selectedPackage2: string;
    bookingReason2: string;
    numberOfEmployees2: string;
    pickupCity2: string;
    dropLocation: string;
    employee2: string;
    numberOfDays2: string;
    assessment_code2: string;
    assessment_city2: string;
    people_contact: string;
    people_cid: string;
    people_name: string;
}
interface Package {
    package_name: string;
    id: number;
}
interface City {
    id: number;
    name: string;
    place_id: string;
}
interface Taxi {
    id: number;
    name: string;
}
interface Employee {
    people_name: string;
    id: string;
    people_cid: string;
    people_contact: string;
    age: string;
    gender: string;
    id_proof_type: string;
    id_proof_no: string;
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
interface AssessmentOption {
    value: string;
    label: string;
  }
interface Prediction {
    description: string;
    place_id: string;
}
interface codeOption{
    value:string;
    label:string;
}
interface PickupOption{
    value:string;
    label:string;
}
const AddTaxiBookings = () => {
    const navigate = useNavigate();
    const [numberOfEmployees, setNumberOfEmployees] = useState(1);
    const [numberOfEmployees2, setNumberOfEmployees2] = useState(1);
    // const [suggestedPackage, setSuggestedPackage] = useState<>('');
    const access_token = localStorage.getItem('access_token');
    const admin_id = localStorage.getItem('admin_id');
    const subgroup_id = localStorage.getItem('subgroup_id');
    const group_id = localStorage.getItem('group_id');
    const user_type = localStorage.getItem('userRole');
    const [errors, setErrors] = useState<Partial<InputState>>({});

    const has_auth_level = localStorage.getItem('has_auth_level') == '1';
    const has_auth_level2 = localStorage.getItem('has_auth_level') == '0';
    const has_assessment_codes = localStorage.getItem('has_assessment_codes') == '1';
    // const has_single_employee = localStorage.getItem('has_single_employee') == '0';
    const { register,control,clearErrors } = useForm();
    const [hasSingleEmployee, setHasSingleEmployee] = useState<number | null>(null);
    useEffect(() => {
        const value = localStorage.getItem('has_single_employee');
        setHasSingleEmployee(value !== null ? Number(value) : null);
    }, []);
    const [pickupLocation, setPickupLocation] = useState<string>('');
    // const [city, setCity] = useState<string>('');

    const handleSelect = (fieldName: keyof InputState, place: google.maps.places.PlaceResult) => {
        console.log('handleSelect called with place:', place); // Check what place contains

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

        const formattedAddress = place.formatted_address || '';
        console.log('Formatted Address:', formattedAddress); // Check the address value
        setPickupLocation(formattedAddress);

        if (fieldName === 'pickupLocation') {
            setInputValues((prevState) => ({
                ...prevState,
                pickupLocation: formattedAddress,
            }));
        } else {
            setInputValues((prevState) => ({
                ...prevState,
                [fieldName]: formattedAddress,
            }));
        }

        setErrors((prevState) => ({
            ...prevState,
            [fieldName]: '',
        }));
    };
    type Timer = ReturnType<typeof setTimeout>;

    const debounce = <T extends (...args: any[]) => void>(func: T, delay: number): ((...args: Parameters<T>) => void) => {
        let timer: Timer;

        return function (...args: Parameters<T>) {
            clearTimeout(timer);
            timer = setTimeout(() => func(...args), delay);
        };
    };

    const handleSelectDebounced = debounce(handleSelect, 300);

    const [dropLocation, setDropLocation] = useState<string>('');
    // const [city, setCity] = useState<string>('');

    const handleSelect3 = (fieldName: keyof InputState, place: google.maps.places.PlaceResult) => {
        console.log('handleSelect called with place:', place); // Check what place contains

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

        const formattedAddress = place.formatted_address || '';
        console.log('Formatted Address:', formattedAddress); // Check the address value
        setDropLocation(formattedAddress);

        if (fieldName === 'dropLocation') {
            setInputValues((prevState) => ({
                ...prevState,
                dropLocation: formattedAddress,
            }));
        } else {
            setInputValues((prevState) => ({
                ...prevState,
                [fieldName]: formattedAddress,
            }));
        }

        setErrors((prevState) => ({
            ...prevState,
            [fieldName]: '',
        }));
    };
    const [pickUpLocation2, setPickupLocation2] = useState<string>('');
    // const [city, setCity] = useState<string>('');
    const handleDateChange = (newDate: moment.Moment | string | undefined) => {
        if (!newDate) {
            // Handle the case where newDate is undefined or null
            setInputValues((prevValues) => ({
                ...prevValues,
                pickupDateTime: '', // Default value if needed
            }));
            clearErrors('pickupDateTime');
            return;
        }

        // Convert to moment object if newDate is a string
        const date = typeof newDate === 'string' ? moment(newDate) : newDate;

        // Round the date to the nearest 5 minutes
        const roundedDate = date
            .clone()
            .minute(Math.round(date.minute() / 5) * 5)
            .second(0);

        // Update state with the rounded date in ISO 8601 format
        setInputValues((prevValues) => ({
            ...prevValues,
            pickupDateTime: roundedDate.format('YYYY-MM-DDTHH:mm'),
        }));

        setErrors((prevState) => ({
            ...prevState,
            pickupDateTime: '',
        }));
    };

    const handleDateChange2 = (newDate: moment.Moment | string | undefined) => {
        if (!newDate) {
            // Handle the case where newDate is undefined or null
            setInputValues((prevValues) => ({
                ...prevValues,
                pickupDateTime2: '', // Default value if needed
            }));
            clearErrors('pickupDateTime2');
            return;
        }

        // Convert to moment object if newDate is a string
        const date = typeof newDate === 'string' ? moment(newDate) : newDate;

        // Round the date to the nearest 5 minutes
        const roundedDate = date
            .clone()
            .minute(Math.round(date.minute() / 5) * 5)
            .second(0);

        // Update state with the rounded date in ISO 8601 format
        setInputValues((prevValues) => ({
            ...prevValues,
            pickupDateTime2: roundedDate.format('YYYY-MM-DDTHH:mm'),
        }));

        setErrors((prevState) => ({
            ...prevState,
            pickupDateTime2: '',
        }));
    };

    const handleSelect2 = (fieldName: keyof InputState, place: google.maps.places.PlaceResult) => {
        console.log('handleSelect called with place:', place); // Check what place contains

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

        const formattedAddress = place.formatted_address || '';
        console.log('Formatted Address:', formattedAddress); // Check the address value
        setPickupLocation2(formattedAddress);

        if (fieldName === 'pickupLocation2') {
            setInputValues((prevState) => ({
                ...prevState,
                pickupLocation2: formattedAddress,
            }));
        } else {
            setInputValues((prevState) => ({
                ...prevState,
                [fieldName]: formattedAddress,
            }));
        }

        setErrors((prevState) => ({
            ...prevState,
            [fieldName]: '',
        }));
    };
    const [selectedPackage, setSelectedPackage] = useState('');
    const [selectedPackage2, setSelectedPackage2] = useState('');

    const handleselected = (e: any) => {
        setInputValues({
            ...inputValues,
            selectedPackage: e,
        });

        // Clear the error for the selectedPackage if it exists
        if (errors.selectedPackage) {
            setErrors({
                ...errors,
                selectedPackage: '',
            });
        }
    };
    const handleselected2 = (e: any) => {
        setInputValues({
            ...inputValues,
            selectedPackage2: e,
        });

        // Clear the error for the selectedPackage if it exists
        if (errors.selectedPackage2) {
            setErrors({
                ...errors,
                selectedPackage2: '',
            });
        }
    };

    const [inputValues, setInputValues] = useState<InputState>({
        pickupCity: '',
        pickupLocation: '',
        pickupDateTime: '',
        taxiType: '',
        expectedHoursUsage: '8',
        expectedKmsUsage: '80',
        suggestedPackage: '',
        selectedPackage: '',
        bookingReason: '',
        numberOfEmployees: '',
        employee: '',
        dropLocation: '',
        numberOfDays: '',
        assessment_code: '',
        assessment_city: '',
        people_cid: '',
        people_contact: '',
        people_name: '',
        pickupCity2: '',
        pickupLocation2: '',
        pickupDateTime2: '',
        taxiType2: '',
        suggestedPackage2: '',
        selectedPackage2: '',
        id: '',
        bookingReason2: '',
        numberOfEmployees2: '',
        employee2: '',
        // dropLocation: '',
        numberOfDays2: '',
        assessment_code2: '',
        assessment_city2: '',
    });

    const handle = (fieldName: keyof InputState, value: string) => {
        setInputValues((prevValues) => ({
            ...prevValues,
            [fieldName]: value,
        }));
    };
    const [cities, setCities] = useState<City[]>([]);
    const [taxiType, setTaxiType] = useState<Taxi[]>([]);
    const [employee, setEmployee] = useState<Employee[]>([]);
    const [code, setCode] = useState<Assessment[]>([]);
    const [asseCity, setAsseCity] = useState<Assessment_city[]>([]);
    const [packages2, setPackage2] = useState<Package[]>([]);
    const [employeeOptions, setEmployeeOptions] = useState<number[]>([]);
    const [employeeOptions2, setEmployeeOptions2] = useState<number[]>([]);
    const validateForm = () => {
        let valid = true;
        const newErrors: Partial<InputState> = {};

        // Static validation
        if (!inputValues.pickupCity) newErrors.pickupCity = 'Select Pickup City';
        if (!inputValues.taxiType) newErrors.taxiType = 'Select Taxi Type';
        if (!inputValues.pickupLocation) {
            newErrors.pickupLocation = 'Pickup Location is required';
            valid = false;
        }
        if (!inputValues.pickupDateTime) newErrors.pickupDateTime = 'Enter Pickup Date';
        if (has_assessment_codes) {
            if (!inputValues.assessment_city) newErrors.assessment_city = 'Select Assessment City';
            if (!inputValues.assessment_code) newErrors.assessment_code = 'Select Assessment Code';
        }

        if (!inputValues.selectedPackage) newErrors.selectedPackage = 'Select Package';
        if (!inputValues.bookingReason) newErrors.bookingReason = 'Enter Booking Reason';

        // Dynamic employee validation
        if (hasSingleEmployee === 0) {
            for (let i = 0; i < numberOfEmployees; i++) {
                const employee = employeeDetails[i] as Employee;
                const employeeKey = `employee${i + 1}` as keyof InputState;
                const contactKey = `contact_number${i + 1}` as keyof InputState;

                if (!employee || !employee.people_name) {
                    newErrors[employeeKey] = `Select Employee ${i + 1}`;
                    valid = false;
                }
                if (employee && (employee.people_contact === null || employee.people_contact === undefined)) {
                    newErrors[contactKey] = `Enter Contact Number ${i + 1}`;
                    valid = false;
                }
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validateForm2 = () => {
        let valid = true;
        const newErrors: Partial<InputState> = {};

        // Static validation
        if (!inputValues.pickupCity2) newErrors.pickupCity2 = 'Select Pickup City';
        if (!inputValues.taxiType2) newErrors.taxiType2 = 'Select Taxi Type';
        if (!inputValues.dropLocation) newErrors.dropLocation = 'Select Drop City';
        if (!inputValues.numberOfDays2) newErrors.numberOfDays2 = 'Enter The Days';
        if (!inputValues.pickupLocation2) {
            newErrors.pickupLocation2 = 'Pickup Location is required';
            valid = false;
        }
        if (!inputValues.pickupDateTime2) newErrors.pickupDateTime2 = 'Enter Pickup Date';
        if (has_assessment_codes) {
            if (!inputValues.assessment_city2) newErrors.assessment_city2 = 'Select Assessment City';
            if (!inputValues.assessment_code2) newErrors.assessment_code2 = 'Select Assessment Code';
        }

        if (!inputValues.selectedPackage2) newErrors.selectedPackage2 = 'Select Package';
        if (!inputValues.bookingReason2) newErrors.bookingReason2 = 'Enter Booking Reason';

        // Dynamic employee validation
        if (hasSingleEmployee === 0) {
            for (let i = 0; i < numberOfEmployees2; i++) {
                const employee = employeeDetails2[i] as Employee;

                const employeeKey2 = `employee${i + 1}` as keyof InputState;
                const contactKey2 = `contact_number${i + 1}` as keyof InputState;

                if (!employee || !employee.people_name) {
                    newErrors[employeeKey2] = `Select Employee ${i + 1}`;
                    valid = false;
                }
                if (employee && (!employee.people_contact || employee.people_contact.trim() === '')) {
                    newErrors[contactKey2] = `Enter Contact Number ${i + 1}`;
                    valid = false;
                }
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (event: any) => {
        event.preventDefault();
        if (!validateForm()) return;
        // console.log('hello');
        try {
            if (hasSingleEmployee === 0) {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    const tour_type = '1';
                    const days = '0';
                    const formData = new URLSearchParams();
                    formData.append('has_single_employee', hasSingleEmployee.toString());
                    formData.append('access_token', access_token);
                    formData.append('admin_id', admin_id);
                    formData.append('user_type', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('tour_type', tour_type);
                    formData.append('days', days);
                    formData.append('city_id', inputValues.pickupCity);
                    formData.append('taxi_type_id', inputValues.taxiType);
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('suggested_package', suggestedPackage.toString());
                    formData.append('expected_hrs', inputValues.expectedHoursUsage);
                    formData.append('expected_kms', inputValues.expectedKmsUsage);
                    formData.append('booking_type', inputValues.taxiType);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('pickup_location', pickupLocation);
                    formData.append('rate_id', selectedPackage);
                    formData.append('pickup_datetime', inputValues.pickupDateTime);
                    formData.append('no_of_seats', numberOfEmployees.toString());

                    employeeDetails.forEach((emp, index) => {
                        if (emp) {
                            formData.append(`employee_id_${index + 1}`, (emp as Employee).id); // Assuming people_cid is the id
                            formData.append(`employee_name_${index + 1}`, (emp as Employee).people_name);
                            formData.append(`employee_contact_${index + 1}`, (emp as Employee).people_contact);
                        }
                    });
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
                    console.log('Form Data:', formData.toString());
                    if (confirmation.isConfirmed) {
                        const response = await fetch(`${API_BASE_URL}/taxis/addBooking`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: formData.toString(),
                        });

                        const data = await response.json();

                        if (response.ok && data.success === '1') {
                            const message = data.response.Message;
                            // console.log

                            navigate('/Spoc/Taxi', { state: { message } });
                        } else {
                            const message2 = data.error;
                            alert(message2);

                            // navigate('/Spoc/Taxi', { state: { message2 } });
                        }
                    }
                }
            } else if (access_token && admin_id && subgroup_id && group_id && user_type) {
                const tour_type = '1';
                const days = '0';
                // const user_type  ='userRole';
                const hasSingleEmployee = '1';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('has_single_employee', hasSingleEmployee);
                formData.append('admin_id', admin_id);
                formData.append('days', days);
                formData.append('user_type', user_type);
                formData.append('group_id', group_id);
                formData.append('subgroup_id', subgroup_id);
                formData.append('tour_type', tour_type);
                formData.append('city_id', inputValues.pickupCity);
                formData.append('taxi_type_id', inputValues.taxiType);
                formData.append('ass_code', inputValues.assessment_code);
                formData.append('assessment_city', inputValues.assessment_city);
                formData.append('rate_id', inputValues.selectedPackage);
                formData.append('suggested_package', suggestedPackage.toString());
                formData.append('expected_hrs', inputValues.expectedHoursUsage);
                formData.append('expected_kms', inputValues.expectedKmsUsage);
                formData.append('booking_type', inputValues.taxiType);
                formData.append('reason_booking', inputValues.bookingReason);
                formData.append('pickup_location', inputValues.pickupLocation);
                formData.append('pickup_datetime', inputValues.pickupDateTime);
                formData.append('employee_id_1', '');
                formData.append('employee_contact_1', '');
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
                    const response = await fetch(`${API_BASE_URL}/taxis/addBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();
                    if (response.ok && data.success === '1') {
                        const message = data.response.Message;

                        navigate('/Spoc/Taxi', { state: { message } });
                    } else {
                        const message2 = data.error;
                        alert(message2);
                        // navigate('/Spoc/Taxi', { state: { message2 } });
                    }
                }
            }
        } catch (error) {
            console.error('Error adding booking:', error);
        }
    };

    const handleSubmit2 = async (e: any) => {
        e.preventDefault();
        if (!validateForm2()) return;

        try {
            if (hasSingleEmployee === 0) {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    const tour_type = '2';
                    const formData = new URLSearchParams();
                    formData.append('has_single_employee', hasSingleEmployee.toString());
                    formData.append('access_token', access_token);
                    formData.append('admin_id', admin_id);
                    formData.append('user_type', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('tour_type', tour_type);
                    formData.append('city_id', inputValues.pickupCity2);
                    formData.append('days', inputValues.numberOfDays2);
                    formData.append('taxi_type_id', inputValues.taxiType2);
                    formData.append('ass_code', inputValues.assessment_code2);
                    formData.append('assessment_city', inputValues.assessment_city2);
                    formData.append('suggested_package', inputValues.selectedPackage2);
                    formData.append('booking_type', inputValues.taxiType2);
                    formData.append('reason_booking', inputValues.bookingReason2);
                    formData.append('pickup_location', pickUpLocation2);
                    formData.append('drop_location', dropLocation);
                    formData.append('rate_id', selectedPackage2);
                    formData.append('pickup_datetime', inputValues.pickupDateTime2);
                    formData.append('no_of_seats', numberOfEmployees2.toString());

                    employeeDetails2.forEach((emp, index) => {
                        if (emp) {
                            formData.append(`employee_id_${index + 1}`, (emp as Employee).id); // Assuming people_cid is the id
                            formData.append(`employee_name_${index + 1}`, (emp as Employee).people_name);
                            formData.append(`employee_contact_${index + 1}`, (emp as Employee).people_contact);
                        }
                    });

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

                    // console.log('Form Data:', formData.toString());
                    if (confirmation.isConfirmed) {
                        const response = await fetch(`${API_BASE_URL}/taxis/addBooking`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: formData.toString(),
                        });

                        const data = await response.json();

                        console.log(data);
                        if (response.ok && data.success === '1') {
                            const message = data.response.Message;

                            navigate('/Spoc/Taxi', { state: { message } });
                        } else {
                            const message2 = data.error;
                            alert(message2);
                            // navigate('/Spoc/Taxi', { state: { message2 } });
                        }
                    }
                }
            } else if (access_token && admin_id && subgroup_id && group_id && user_type) {
                const tour_type = '2';

                // const user_type  ='userRole';
                const hasSingleEmployee = '1';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('has_single_employee', hasSingleEmployee);
                formData.append('admin_id', admin_id);
                formData.append('user_type', user_type);
                formData.append('days', inputValues.numberOfDays2);
                formData.append('group_id', group_id);
                formData.append('subgroup_id', subgroup_id);
                formData.append('tour_type', tour_type);
                formData.append('city_id', inputValues.pickupCity2);
                formData.append('taxi_type_id', inputValues.taxiType2);
                formData.append('ass_code', inputValues.assessment_code);
                formData.append('assessment_city', inputValues.assessment_city2);
                formData.append('suggested_package', inputValues.selectedPackage2);

                formData.append('booking_type', inputValues.taxiType2);
                formData.append('rate_id', selectedPackage2);
                formData.append('reason_booking', inputValues.bookingReason);
                formData.append('pickup_location', pickUpLocation2);
                formData.append('drop_location', dropLocation);
                formData.append('pickup_datetime', inputValues.pickupDateTime);
                formData.append('employee_id_1', '');
                formData.append('employee_contact_1', '');

                // console.log(inputValues.pickupDateTime);
                const confirmation = await Swal.fire({
                    title: 'Confirm Booking',
                    text: 'Are you sure you want to Add this booking?',
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Yes!',
                    customClass: 'sweet-alerts ',
                });
                if (confirmation.isConfirmed) {
                    const response = await fetch(`${API_BASE_URL}/taxis/addBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();
                    if (response.ok && data.success === '1') {
                        const message = data.response.Message;

                        navigate('/Spoc/Taxi', { state: { message } });
                    } else {
                        const message2 = data.error;
                        alert(message2);
                        // navigate('/Spoc/Taxi', { state: { message2 } });
                    }

                    // console.log(data);
                }
            }
        } catch (error) {
            console.error('Error adding booking:', error);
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
        const updatedSelected = new Set(
            Array.from(prevSelected).filter((name, index) => index < num)
        );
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

      const selectedEmployee: Employee | {} = employee.find((emp) => emp.people_name === people_name) || {};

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
      if (people_name) {
        const employeeKey = `employee${employeeIndex + 1}` as keyof InputState;
        setErrors((prevErrors) => {
            const newErrors = { ...prevErrors };
            delete newErrors[employeeKey];
            return newErrors;
        });
    }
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

   

        // Clear error if a contact number is entered
        if (field === 'people_contact' && value) {
            const contactKey = `contact_number${index + 1}` as keyof InputState;
            setErrors((prevErrors) => {
                const newErrors = { ...prevErrors };
                delete newErrors[contactKey];
                return newErrors;
            });
        }
    };

    const [employeeDetails2, setEmployeeDetails2] = useState<Array<Employee | {}>>([]);
    const [selectedEmployees2, setSelectedEmployees2] = useState<Set<string>>(new Set());
  const [previousSelections2, setPreviousSelections2] = useState<Array<string | null>>([]);
  const [errorMessage2, setErrorMessage2] = useState<string | null>(null);
  const handleNumberOfEmployeesChange2 = (value: any) => {
      const num = parseInt(value, 10);
      setNumberOfEmployees2(num);
      setEmployeeDetails2((prevDetails) => {
        const updatedDetails = new Array(num).fill({}).map((_, index) => prevDetails[index] || {});
        setPreviousSelections2((prevSelections) => new Array(num).fill(null).map((_, index) => prevSelections[index] || null));
        return updatedDetails;
    });

    setSelectedEmployees2((prevSelected) => {
        const updatedSelected = new Set(
            Array.from(prevSelected).filter((name, index) => index < num)
        );
        return updatedSelected;
    });
   
  };

  const handleEvent2 = (employeeIndex: number, people_name: string) => {
      if (selectedEmployees2.has(people_name) && previousSelections[employeeIndex] !== people_name) {
          setErrorMessage2('Select another employee');
          return;
      } else {
          setErrorMessage2(null);
      }

      const selectedEmployee2: Employee | {} = employee.find((emp) => emp.people_name === people_name) || {};

      setEmployeeDetails2((prevDetails) => {
          const updatedDetails = [...prevDetails];
          updatedDetails[employeeIndex] = { ...updatedDetails[employeeIndex], ...selectedEmployee2 };
          return updatedDetails;
      });

      setSelectedEmployees2((prevSelected) => {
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
          setPreviousSelections2(updatedSelections);

          return updatedSelected;
      });
             if (people_name) {
                const employeeKey2 = `employee${employeeIndex + 1}` as keyof InputState;
                setErrors((prevErrors) => {
                    const newErrors = { ...prevErrors };
                    delete newErrors[employeeKey2];
                    return newErrors;
                });
            }
  };

 
  const handleChange2 = (index: number, field: string, value: string) => {
      setEmployeeDetails2((prevDetails) => {
          const updatedDetails = [...prevDetails];
          updatedDetails[index] = {
              ...updatedDetails[index],
              [field]: value,
          };
          return updatedDetails;
      });
     

    // const [employeeDetails2, setEmployeeDetails2] = useState<Array<Employee | {}>>([]);
    // const [selectedEmployees2, setSelectedEmployees2] = useState<Set<string>>(new Set());
    // const [previousSelections2, setPreviousSelections2] = useState<Array<string | null>>([]);
    // const [errorMessage2, setErrorMessage2] = useState<string | null>(null);
    // const handleNumberOfEmployeesChange2 = (value: any) => {
    //     const num = parseInt(value, 10);
    //     setNumberOfEmployees2(num);
    //     setEmployeeDetails2((prevDetails) => {
    //         const updatedDetails = new Array(num).fill({}).map((_, index) => prevDetails[index] || {});
    //         setPreviousSelections2(new Array(num).fill(null));
    //         return updatedDetails;
    //     });
    // };

    // const handleEvent2 = (employeeIndex: number, people_name: string) => {
    //     if (selectedEmployees2.has(people_name) && previousSelections2[employeeIndex] !== people_name) {
    //         setErrorMessage2('Select another employee');
    //         return;
    //     } else {
    //         setErrorMessage2(null);
    //     }

    //     const selectedEmployee2: Employee | {} = employee.find((emp) => emp.people_name === people_name) || {};

    //     setEmployeeDetails2((prevDetails) => {
    //         const updatedDetails = [...prevDetails];
    //         updatedDetails[employeeIndex] = { ...updatedDetails[employeeIndex], ...selectedEmployee2 };
    //         return updatedDetails;
    //     });

    //     setSelectedEmployees2((prevSelected) => {
    //         const updatedSelected = new Set(prevSelected);
    //         const previousSelection = previousSelections2[employeeIndex];

    //         if (previousSelection) {
    //             updatedSelected.delete(previousSelection);
    //         }

    //         if (people_name) {
    //             updatedSelected.add(people_name);
    //         }

    //         const updatedSelections = [...previousSelections2];
    //         updatedSelections[employeeIndex] = people_name;
    //         setPreviousSelections2(updatedSelections);

    //         return updatedSelected;
    //     });

    //     // Clear error if an employee is selected
    //     if (people_name) {
    //         const employeeKey2 = `employee${employeeIndex + 1}` as keyof InputState;
    //         setErrors((prevErrors) => {
    //             const newErrors = { ...prevErrors };
    //             delete newErrors[employeeKey2];
    //             return newErrors;
    //         });
    //     }
    // };

    // const handleChange2 = (index: number, field: keyof Employee, value: string) => {
    //     setEmployeeDetails2((prevDetails) => {
    //         const updatedDetails = [...prevDetails];
    //         updatedDetails[index] = {
    //             ...updatedDetails[index],
    //             [field]: value,
    //         };
    //         return updatedDetails;
    //     });

        // Clear error if a contact number is entered
        if (field === 'people_contact' && value) {
            const contactKey2 = `contact_number${index + 1}` as keyof InputState;
            setErrors((prevErrors) => {
                const newErrors = { ...prevErrors };
                delete newErrors[contactKey2];
                return newErrors;
            });
        }
    };

    useEffect(() => {
        fetchCities();
    }, []);

    // Function to fetch cities
    const [Pickupoptions, setPickupOptions] = useState<PickupOption[]>([]);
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
                // console.log(data);
                const data2 = data.response.Cities;
                const formatted: PickupOption[]= data.response.Cities.map((city:any)=> ({
                    key: city.id,
                    value: city.id,
                    label: city.name,
                }));
                setPickupOptions(formatted)
                // setCities(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching cities:', error);
        }
    };
    const handlePickupChange = (selectedOption: SingleValue<codeOption>, fieldName:string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, pickupCity: selectedOption.value });
          } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, pickupCity: '' });
          }
    };
    const handlePickupChange1 = (selectedOption: SingleValue<codeOption>, fieldName:string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, pickupCity2: selectedOption.value });
          } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, pickupCity2: '' });
          }
    };
    useEffect(() => {
        fetchEmployee();
    }, []);

    // Function to fetch cities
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
                setEmployee(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching :', error);
        }
    };
    useEffect(() => {
        fetchPackage();
    }, []);

    // Function to fetch cities
    const fetchPackage = async () => {
        try {
            if (access_token && admin_id) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/taxis/getRateByCityAndTaxi`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
                // const data2 = data.response.People;
                // console.log(data2);
                // setPackage(data); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching :', error);
        }
    };
    useEffect(() => {
        fetchCode();
    }, []);

    // Function to fetch Assessment code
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
                const formatted: codeOption[]= data.response.AssCodes.map((Assessment:any)=> ({
                    key: Assessment.id,
                    value: `${Assessment.assessment_code}  ${Assessment.code_desc}`,
                    label: `${Assessment.assessment_code}  ${Assessment.code_desc}`,
                }));
                setcodeOptions(formatted)
                // setCode(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching :', error);
        }
    };
    const handleCodeChange = (selectedOption: SingleValue<codeOption>, fieldName:string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, assessment_code: selectedOption.value });
          } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, assessment_code: '' });
          }
    };
    const handleCodeChange2 = (selectedOption: SingleValue<codeOption>, fieldName:string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, assessment_code2: selectedOption.value });
          } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, assessment_code2: '' });
          }
    };
    useEffect(() => {
        fetchAssCities();
    }, []);

    // Function to fetch Assessment cities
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
                const formatted: AssessmentOption[]= data.response.Cities.map((Assessment_city:any)=> ({
                    key: Assessment_city.id,
                    value: Assessment_city.name,
                    label: Assessment_city.name,
                }));
                setOptions(formatted)
                // console.log(data2);
                // setAsseCity(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching :', error);
        }
    };
    const handleCityChange = (selectedOption: SingleValue<AssessmentOption>, fieldName:string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, assessment_city: selectedOption.value });
          } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, assessment_city: '' });
          }
    };
    const handleCityChange2 = (selectedOption: SingleValue<AssessmentOption>, fieldName:string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, assessment_city2: selectedOption.value });
          } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, assessment_city2: '' });
          }
    };
    useEffect(() => {
        fetchTaxiType();
    }, []);

    // Function to fetch cities
    const fetchTaxiType = async () => {
        try {
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/taxis/getAllTaxiTypes`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
                const data2 = data.response.TaxiTypes;

                // console.log(data2);
                setTaxiType(data2);
            }
        } catch (error) {
            console.error('Error fetching cities:', error);
        }
    };

    const [packages, setPackage] = useState<Package[]>([]);
    const [suggestedPackage, setSuggestedPackage] = useState<Package[]>([]);

    const showAlert = async (type: number) => {
        if (type === 1) {
            await Swal.fire({
                // icon: 'success',
                title: 'demo.taxivaxi.com says',
                text: 'No Package of this city found. Please select another',
                padding: '2em',
                customClass: 'sweet-alerts',
            });
            // setAlertVisible(true);
        }
    };

    const handleInputChange = async (fieldName: keyof InputState, value: string) => {
        // console.log(`Updating ${name} to ${value}`); // Debugging log
        setInputValues((prevValues) => ({ ...prevValues, [fieldName]: value }));
        if (fieldName === 'taxiType') {
            setEmployeeDetails([1]);
            if (value === '2') {
                setEmployeeOptions([1, 2, 3, 4, 5, 6]);
            } else {
                setEmployeeOptions([1, 2, 3, 4]);
            }
        }
        if (fieldName === 'taxiType2') {
            if (value === '2') {
                setEmployeeOptions2([1, 2, 3, 4, 5, 6]);
            } else {
                setEmployeeOptions2([1, 2, 3, 4]);
            }
        }
        if (fieldName === 'people_contact') {
            const numericValue = value.replace(/\D/g, '');
            if (numericValue.length <= 10) {
                setInputValues({
                    ...inputValues,
                    [fieldName]: numericValue,
                });
            }
        } else {
            setInputValues({
                ...inputValues,
                [fieldName]: value,
            });
        }
        setErrors({
            ...errors,
            [fieldName]: '',
        });

        // Fetch data when pickupCity or taxiType changes
        try {
            if (fieldName === 'pickupCity' || fieldName === 'taxiType') {
                const newPickupCity = fieldName === 'pickupCity' ? value : inputValues.pickupCity;
                const newTaxiType = fieldName === 'taxiType' ? value : inputValues.taxiType;
                if (newPickupCity && newTaxiType) {
                    if (access_token && admin_id) {
                        const user_type = 'spoc';

                        const tour_type = '1';
                        const formData = new URLSearchParams();
                        formData.append('city_id', newPickupCity);
                        formData.append('taxi_type_id', newTaxiType);
                        formData.append('tour_type', tour_type);
                        formData.append('admin_id', admin_id);
                        formData.append('user_type', user_type);
                        formData.append('access_token', access_token);

                        // console.log('Form Data:', formData.toString());

                        const response = await fetch(`${API_BASE_URL}/taxis/getRateByCityAndTaxi`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: formData.toString(),
                        });

                        const data = await response.json();
                        // console.log(data);

                        if (data.success === '1') {
                            const data2 = data.response.Pkages;
                            console.log(data2);

                            const data3 = data2[0].package_name;
                            // console.log(dara);
                            setSuggestedPackage(data3);
                            console.log(data3);
                            setPackage(data2);
                        } else {
                            setPackage([]);
                            await showAlert(1); // Call showAlert function to display the alert
                            // setPackage('false');
                        }

                        // console.log(inputValues.pickupCity);
                        // console.log(inputValues.taxiType);
                        if (!response.ok) {
                            throw new Error('Failed to fetch data from API');
                        }

                        // Update state or do something with the response data if needed
                    } else {
                        console.error('Access token is not defined');
                    }
                }
            }
        } catch (error) {
            console.error('Error fetching:', error);
        }

        try {
            if (fieldName === 'pickupCity2' || fieldName === 'taxiType2') {
                const newPickupCity = fieldName === 'pickupCity2' ? value : inputValues.pickupCity2;
                const newTaxiType = fieldName === 'taxiType2' ? value : inputValues.taxiType2;

                // Check if both pickupCity2 and taxiType2 are selected
                if (newPickupCity && newTaxiType) {
                    if (access_token && admin_id && user_type) {
                        const tour_type = '2';
                        const formData = new URLSearchParams();
                        formData.append('city_id', newPickupCity);
                        formData.append('taxi_type_id', newTaxiType);
                        formData.append('tour_type', tour_type);
                        formData.append('admin_id', admin_id);
                        formData.append('user_type', user_type);
                        formData.append('access_token', access_token);

                        console.log(formData.toString());

                        const response = await fetch(`${API_BASE_URL}/taxis/getRateByCityAndTaxi`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: formData.toString(),
                        });

                        const data = await response.json();
                        console.log(data);

                        if (data.success === '1') {
                            const data2 = data.response.Pkages;
                            setPackage2(data2);
                        } else {
                            setPackage2([]);
                            await showAlert(1); // Call showAlert function to display the alert
                        }

                        if (!response.ok) {
                            throw new Error('Failed to fetch data from API');
                        }

                        // Update state or do something with the response data if needed
                    } else {
                        console.error('Access token is not defined');
                    }
                } else {
                    console.log('Please select both pickupCity2 and taxiType2');
                    // Handle case where one or both fields are not selected
                }
            }
        } catch (error) {
            console.error('Error fetching:', error);
        }
    };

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
    const currentDateTime = getCurrentDateTime();
    const [contactNumber, setContactNumber] = useState('');
    const [emperror, setError] = useState('');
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
    const handleContact = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;

        if (value.length < 10) {
            setError('Contact number should be  10 digits');
        } else {
            setError('');
        }

        setContactNumber(value);
    };
    const selectStyles = {
        option: (styles: any, { isSelected }: any) => ({
          ...styles,
          fontSize: 10, // Change font size
          color: isSelected ? 'black' : 'black', // Change text color
          backgroundColor: isSelected ? 'lightgray' : 'white', // Change background color
        }),
        singleValue: (styles: any) => ({
          ...styles,
          fontSize:10,
          color: 'black', // Change text color of selected option in input box
        }),
      };
    return (
        <div className="panel" id="justify_pills">
            <div className="text-center">
                <h5 className="text-sm font-semibold dark:text-white-light ml-2">ADD TAXI BOOKING</h5>
            </div>
            <div className="mb-5">
                <Tab.Group>
                    <Tab.List className="mt-3 flex flex-wrap justify-center border-b border-white-light dark:border-[#191e3a]">
                        <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                    className={`${
                                        selected ? '!border-white-light !border-b-white  nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''
                                    } ' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white dark:hover:border-[#191e3a] dark:hover:border-b-black`}
                                >
                                    Local
                                </button>
                            )}
                        </Tab>
                        <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                    className={`${
                                        selected ? '!border-white-light !border-b-white  nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''
                                    } dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white dark:hover:border-[#191e3a]`}
                                >
                                    Outstation
                                </button>
                            )}
                        </Tab>
                    </Tab.List>
                    <Tab.Panels>
                        <Tab.Panel>
                            <form className="space-y-0.5 p-5 ">
                                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Pickup City<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                        <Controller
                                            name="pickupCity"
                                            control={control}
                                            rules={{ required: 'Enter the Assessment Code' }}
                                            render={({ field }) => (
                                        <Select
                                            id="pickupCity"
                                            className="Select input text-white-dark"
                                            // {...register('assessment_code', { required: 'Select the Assessment Code' })}
                                            value={Pickupoptions.find(option => option.value === inputValues.pickupCity) }
                                            onChange={(selectedOption)=>{handlePickupChange(selectedOption,'pickupCity');field.onChange(selectedOption);clearErrors('pickupCity')}}
                                            options={Pickupoptions}
                                            isClearable
                                            placeholder="--Select--"
                                            classNamePrefix="select"
                                           
                                            styles={selectStyles}
                                            />
                                            )}
                                            />
                                            {/* <select
                                                id="pickupCity"
                                                className="form-select text-white-dark"
                                                value={inputValues.pickupCity}
                                                //  {...register('pickupCity', { required: '  required' })}
                                                onChange={(e) => handleInputChange('pickupCity', e.target.value)}
                                                // onBlur={() => handleInputBlur('pickupCity')}
                                                // onChange={(e)=> handle}
                                            >
                                                <option value="">Select a city</option>
                                                {cities.length > 0 &&
                                                    cities.map((city) => (
                                                        <option key={city.id} value={city.id}>
                                                            {city.name}
                                                        </option>
                                                    ))}
                                            </select> */}
                                            {errors.pickupCity && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{errors.pickupCity}</div>}
                                        </div>
                                    </div>

                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Expected Hours Usage<span>*</span>
                                        </label>

                                        <div className="sm:flex-row flex-col center w-full">
                                            <input
                                                id="expectedHoursUsage"
                                                type="number"
                                                // placeholder="Pickup Location"
                                                className="form-input"
                                                value={inputValues.expectedHoursUsage}
                                                onChange={(e) => handleInputChange('expectedHoursUsage', e.target.value)}
                                                // onBlur={() => handleInputBlur('expectedHoursUsage')}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="pickupLocation" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Pickup Location<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <ReactGoogleAutocomplete
                                                apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                                language="en"
                                                className="form-input"
                                                onPlaceSelected={(place) => handleSelect('pickupLocation', place)}
                                                options={{
                                                    types: ['(cities)'],
                                                    componentRestrictions: { country: 'in' },
                                                }}
                                                isSearchable={true}
                                            />
                                            {errors.pickupLocation && <div className="error">{errors.pickupLocation}</div>}
                                        </div>
                                    </div>
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Expected kms Usage<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <input
                                                id="expectedKmsUsage"
                                                type="number"
                                                // placeholder="Pickup Location"
                                                className="form-input"
                                                value={inputValues.expectedKmsUsage}
                                                onChange={(e) => handleInputChange('expectedKmsUsage', e.target.value)}
                                                // onBlur={() => handleInputBlur('expectedKmsUsage')}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Pickup DateTime<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                        <Controller
                                name="pickupDateTime"
                                control={control}
                                defaultValue="" // Default value should be an empty string if the field is required
                                rules={{ required: 'Choose the Pickup Date' }}
                                render={({ field }) => (
                                    <Datetime
                                        {...field}
                                        value={field.value ? moment(field.value) : undefined}
                                        onChange={(newDate) => {
                                            handleDateChange(newDate);
                                            field.onChange(newDate); // Ensure react-hook-form is updated
                                        }}
                                        dateFormat="YYYY-MM-DD"
                                        timeFormat="HH:mm"
                                        timeConstraints={{ minutes: { min: 0, max: 59, step: 5 } }}
                                        inputProps={{ className: 'form-input', placeholder: 'yyyy-mm-dd HH:mm' }}
                                    />
                                )}
                            />
                                            {errors.pickupDateTime && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{errors.pickupDateTime}</div>}
                                        </div>
                                    </div>

                                    
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Suggested Package<span>*</span>
                                        </label>

                                        <div className="sm:flex-row flex-col center w-full">
                                            <input
                                                id="suggestedPackage"
                                                type="text"
                                                // placeholder="Pickup Location"
                                                className="form-input"
                                                value={packages.length > 0 ? packages[0].package_name : ''}
                                                onChange={(e) => handleInputChange('suggestedPackage', e.target.value)}
                                                // onBlur={() => handleInputBlur('suggestedPackage')}
                                            />

                                            {/* <div className="error test2 text-danger">{errors.suggestedPackage}</div> */}
                                        </div>
                                    </div>
                                </div>
                                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Taxi Type<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <select
                                                id="ctnSelect1"
                                                className="form-select text-white-dark"
                                                value={inputValues.taxiType}
                                                onChange={(e) => handleInputChange('taxiType', e.target.value)}
                                                // onBlur={() => handleInputBlur('taxiType')}
                                                onInput={(e) => handle}
                                            >
                                                <option value="">--Select--</option>
                                                {taxiType.length > 0 &&
                                                    taxiType.map((Taxi) => (
                                                        <option key={Taxi.id} value={Taxi.id}>
                                                            {Taxi.name}
                                                        </option>
                                                    ))}
                                            </select>
                                            {errors.taxiType && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{errors.taxiType}</div>}
                                        </div>
                                    </div>
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Selected Package<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <select
                                                id="ctnSelect1"
                                                className="form-select text-white-dark"
                                                onChange={(e) => handleselected(e.target.value)}
                                                // onBlur={() => handleInputBlur('selectedPackage')}
                                            >
                                                <option value="">--Select--</option>
                                                {packages.map((pkg) => (
                                                    <option key={pkg.id} value={pkg.id}>
                                                        {pkg.package_name}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.selectedPackage && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{errors.selectedPackage}</div>}
                                        </div>
                                    </div>
                                </div>
                                {has_assessment_codes && (
                                    <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                                        <div className="flex sm:flex-row flex-col center">
                                            <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                                Assessment Code<span>*</span>
                                            </label>
                                            <div className="sm:flex-row flex-col center w-full">
                                            <Controller
                                                name="assessment_code"
                                                control={control}
                                                rules={{ required: 'Enter the Assessment Code' }}
                                                render={({ field }) => (
                                            <Select
                                                id="assessment_code"
                                                className="Select input text-white-dark"
                                                // {...register('assessment_code', { required: 'Select the Assessment Code' })}
                                                value={codeoptions.find(option => option.value === inputValues.assessment_code) }
                                                onChange={(selectedOption)=>{handleCodeChange(selectedOption,'assessment_code');field.onChange(selectedOption);clearErrors('assessment_code')}}
                                                options={codeoptions}
                                                isClearable
                                                placeholder="--Select--"
                                                classNamePrefix="select"
                                               
                                                styles={selectStyles}
                                                />
                                                )}
                                                />
                                                {errors.assessment_code && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{errors.assessment_code}</div>}
                                            </div>
                                        </div>
                                        <div className="flex sm:flex-row flex-col center">
                                            <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                                Assessment City<span>*</span>
                                            </label>
                                            <div className="sm:flex-row flex-col center w-full">
                                            <Controller
                                                name="assessment_city"
                                                control={control}
                                                rules={{ required: 'Enter the Assessment code' }}
                                                render={({ field }) => (
                                                <Select
                                                id="assessment_city"
                                                className="Select input text-white-dark"
                                                {...register('assessment_city', { required: 'Select the Assessment City' })}
                                                value={options.find(option => option.value === inputValues.assessment_city) }
                                                onChange={(selectedOption)=>{handleCityChange(selectedOption,'assessment_city');clearErrors('assessment_city');field.onChange(selectedOption)}}
                                                options={options}
                                                isClearable
                                                placeholder="--Select--"
                                                classNamePrefix="select"
                                                // message={formErrors.assessment_city}
                                                styles={selectStyles}
                                                />
                                                )}
                                                />
                                                {errors.assessment_city && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{errors.assessment_city}</div>}
                                            </div>
                                        </div>
                                    </div>
                                 )}

                                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Booking Reason/ Comment<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <textarea
                                                id="bookingReason"
                                                // type="text"
                                                placeholder="Reason/Comment For Booking"
                                                className="form-textarea"
                                                value={inputValues.bookingReason}
                                                onChange={(e) => handleInputChange('bookingReason', e.target.value)}
                                                // onBlur={() => handleInputBlur('bookingReason')}
                                            />
                                            {errors.bookingReason && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{errors.bookingReason}</div>}
                                        </div>
                                    </div>

                                    {hasSingleEmployee === 0 && (
                                        <div className="flex sm:flex-row flex-col center ">
                                            <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                                Number Of Employee<span>*</span>
                                            </label>

                                            <div className="sm:flex-row flex-col center w-full">
                                                <select
                                                    id="ctnSelect1"
                                                    className="form-select text-white-dark"
                                                    // onBlur={() => handleInputBlur('suggestedPackage')}
                                                    onChange={(e) => handleNumberOfEmployeesChange(e.target.value)}
                                                >
                                                    {/* <option value="">--select--</option> */}
                                                    {employeeOptions.map((option) => (
                                                        <option key={option} value={option}>
                                                            {option}
                                                        </option>
                                                    ))}
                                                </select>
                                                {/* {errors.numberOfEmployees && (
                                                <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">
                                                    {errors.numberOfEmployees}
                                                </div>
                                            )} */}
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <hr></hr>
                                <br></br>
                                {hasSingleEmployee === 0 && (
                                    <>
                                        <div>
                                            <h5 className="text-sm font-semibold dark:text-white-light ml-2 text-center">EMPLOYEE DETAILS</h5>
                                        </div>
                                        <br />
                                        <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                                            {[...Array(numberOfEmployees)].map((_, index) => {
                                                const employeeKey = `employee${index + 1}` as keyof InputState;
                                                const contactKey = `contact_number${index + 1}` as keyof InputState;
                                                return (
                                                    <div key={index} className="flex sm:flex-row flex-col center">
                                                        <label htmlFor={`employee${index + 1}`} className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                                            Employee {index + 1}
                                                            <span>*</span>
                                                        </label>
                                                        <div className="grid lg:grid-cols-2 w-full">
                                                            <div>
                                                                <select
                                                                    id={`employee${index + 1}`}
                                                                    className="form-select text-white-dark"
                                                                    value={(employeeDetails[index] as Employee)?.people_name || ''}
                                                                    onChange={(e) => handleEvent(index, e.target.value)}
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
                                                                {errors[employeeKey] && <div className="error">{errors[employeeKey]}</div>}
                                                            </div>
                                                            <div className="sm:flex-row flex-col center w-full">
                                                                <input
                                                                    id={`contact_number${index + 1}`}
                                                                    type="text"
                                                                    placeholder="Contact Number"
                                                                    className="form-input"
                                                                    value={(employeeDetails[index] as Employee)?.people_contact || ''}
                                                                    onChange={(e) => {
                                                                        handleChange(index, 'people_contact', e.target.value);
                                                                        handleContact(e);
                                                                    }}
                                                                    onKeyPress={handleKeypress}
                                                                />
                                                                {errors[contactKey] && <div className="error">{errors[contactKey]}</div>}
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </>
                                )}

                                {has_auth_level && (
                                    <div className="flex justify-center">
                                        <div>
                                            <button type="submit" className="btn btn-primary mr-2" onClick={handleSubmit}>
                                                Apply For Approval And Book
                                            </button>
                                        </div>
                                    </div>
                                )}
                                {has_auth_level2 && (
                                    <div className="flex justify-center">
                                        <div>
                                            <button type="submit" className="btn btn-primary mr-2" onClick={handleSubmit}>
                                                Book Now
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </form>
                        </Tab.Panel>
                        <Tab.Panel>
                            <form className="space-y-0.5 p-5 " onSubmit={handleSubmit2}>
                                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Pickup City<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                        <Controller
                                            name="pickupCity2"
                                            control={control}
                                            rules={{ required: 'Enter the Assessment Code' }}
                                            render={({ field }) => (
                                        <Select
                                            id="pickupCity2"
                                            className="Select input text-white-dark"
                                            // {...register('assessment_code', { required: 'Select the Assessment Code' })}
                                            value={Pickupoptions.find(option => option.value === inputValues.pickupCity2) }
                                            onChange={(selectedOption)=>{handlePickupChange1(selectedOption,'pickupCity2');field.onChange(selectedOption);clearErrors('pickupCity2')}}
                                            options={Pickupoptions}
                                            isClearable
                                            placeholder="--Select--"
                                            classNamePrefix="select"
                                           
                                            styles={selectStyles}
                                            />
                                            )}
                                            />
                                            {errors.pickupCity2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{errors.pickupCity2}</div>}
                                        </div>
                                    </div>

                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Number Of Days<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <input
                                                id="numberOfDays"
                                                type="number"
                                                placeholder="No Of Days"
                                                className="form-input"
                                                value={inputValues.numberOfDays2}
                                                onChange={(e) => handleInputChange('numberOfDays2', e.target.value)}
                                                // onBlur={() => handleInputBlur('numberOfDays2')}
                                            />
                                            {errors.numberOfDays2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{errors.numberOfDays2}</div>}
                                            {/* <div className="error test2 text-danger">{errors.numberOfDays2}</div> */}
                                        </div>
                                    </div>
                                </div>
                                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Pickup Location<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <ReactGoogleAutocomplete
                                                apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                                language="en"
                                                className="form-input"
                                                // value={inputValues.pickupLocation2}
                                                // onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('pickupLocation2', e.target.value)}
                                                // country="country:in|country:ca"
                                                onPlaceSelected={(place) => handleSelect2('pickupLocation2', place)}
                                            />
                                            {errors.pickupLocation2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{errors.pickupLocation2}</div>}

                                            {/* <div className="error test2 text-danger">{errors.pickupLocation2}</div> */}
                                        </div>
                                    </div>
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Pickup DateTime<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                        <Controller
                                name="pickupDateTime2"
                                control={control}
                                defaultValue="" // Default value should be an empty string if the field is required
                                rules={{ required: 'Choose the Pickup Date' }}
                                render={({ field }) => (
                                    <Datetime
                                        {...field}
                                        value={field.value ? moment(field.value) : undefined}
                                        onChange={(newDate) => {
                                            handleDateChange2(newDate);
                                            field.onChange(newDate); // Ensure react-hook-form is updated
                                        }}
                                        dateFormat="YYYY-MM-DD"
                                        timeFormat="HH:mm"
                                        timeConstraints={{ minutes: { min: 0, max: 59, step: 5 } }}
                                        inputProps={{ className: 'form-input', placeholder: 'yyyy-mm-dd HH:mm' }}
                                    />
                                )}
                            />
                                            {errors.pickupDateTime2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{errors.pickupDateTime2}</div>}
                                        </div>
                                    </div>
                                </div>
                                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Drop Location<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <ReactGoogleAutocomplete
                                                apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                                language="en"
                                                className="form-input"
                                                isSearchable={true}
                                                onPlaceSelected={(place) => handleSelect3('dropLocation', place)}
                                            />
                                            {errors.dropLocation && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{errors.dropLocation}</div>}
                                        </div>
                                    </div>
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Selected Package<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <select
                                                id="ctnSelect1"
                                                className="form-select text-white-dark"
                                                // value={inputValues.selectedPackage2}
                                                onChange={(e) => handleselected2(e.target.value)}
                                                // onBlur={() => handleInputBlur('selectedPackage2')}
                                            >
                                                <option value="">--Select--</option>
                                                {packages2.map((Package2) => (
                                                    <option key={Package2.id} value={Package2.id}>
                                                        {Package2.package_name}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.selectedPackage2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{errors.selectedPackage2}</div>}
                                        </div>
                                    </div>
                                 
                                </div>
                                {has_assessment_codes && (
                                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                                <div className="flex sm:flex-row flex-col center">
                                            <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                                Assessment Code<span>*</span>
                                            </label>
                                            <div className="sm:flex-row flex-col center w-full">
                                            <Controller
                                                name="assessment_code2"
                                                control={control}
                                                rules={{ required: 'Enter the Assessment Code' }}
                                                render={({ field }) => (
                                            <Select
                                                id="assessment_code2"
                                                className="Select input text-white-dark"
                                                // {...register('assessment_code', { required: 'Select the Assessment Code' })}
                                                value={codeoptions.find(option => option.value === inputValues.assessment_code2) }
                                                onChange={(selectedOption)=>{handleCodeChange2(selectedOption,'assessment_code2');field.onChange(selectedOption);clearErrors('assessment_code2')}}
                                                options={codeoptions}
                                                isClearable
                                                placeholder="--Select--"
                                                classNamePrefix="select"
                                               
                                                styles={selectStyles}
                                                />
                                                )}
                                                />
                                                {errors.assessment_code2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{errors.assessment_code2}</div>}
                                            </div>
                                        </div>
                                 
                                        <div className="flex sm:flex-row flex-col center">
                                            <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                                Assessment City<span>*</span>
                                            </label>
                                            <div className="sm:flex-row flex-col center w-full">
                                            <Controller
                                                name="assessment_city2"
                                                control={control}
                                                rules={{ required: 'Enter the Assessment code' }}
                                                render={({ field }) => (
                                                <Select
                                                id="assessment_city2"
                                                className="Select input text-white-dark"
                                                {...register('assessment_city2', { required: 'Select the Assessment City' })}
                                                value={options.find(option => option.value === inputValues.assessment_city2) }
                                                onChange={(selectedOption)=>{handleCityChange(selectedOption,'assessment_city2');clearErrors('assessment_city2');field.onChange(selectedOption)}}
                                                options={options}
                                                isClearable
                                                placeholder="--Select--"
                                                classNamePrefix="select"
                                                // message={formErrors.assessment_city}
                                                styles={selectStyles}
                                                />
                                                )}
                                                />
                                                {errors.assessment_city2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{errors.assessment_city2}</div>}
                                            </div>
                                        </div>
                                   
                                </div>
                                 )}
                                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Taxi Type<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <select
                                                id="ctnSelect1"
                                                className="form-select text-white-dark"
                                                value={inputValues.taxiType2}
                                                onChange={(e) => handleInputChange('taxiType2', e.target.value)}
                                                // onBlur={() => handleInputBlur('taxiType2')}
                                                onInput={(e) => handle}
                                            >
                                                <option value="">--Select--</option>
                                                {taxiType.length > 0 &&
                                                    taxiType.map((Taxi) => (
                                                        <option key={Taxi.id} value={Taxi.id}>
                                                            {Taxi.name}
                                                        </option>
                                                    ))}
                                            </select>
                                            {errors.taxiType2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{errors.taxiType2}</div>}
                                        </div>
                                    </div>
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
                                                value={inputValues.bookingReason2}
                                                onChange={(e) => handleInputChange('bookingReason2', e.target.value)}
                                                // onBlur={() => handleInputBlur('bookingReason2')}
                                            />
                                            {errors.bookingReason2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{errors.bookingReason2}</div>}
                                        </div>
                                    </div>
                                </div>
                                {hasSingleEmployee === 0 && (
                                    <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                                        <div className="flex sm:flex-row flex-col center">
                                            <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                                Number Of Employee<span>*</span>
                                            </label>
                                            <div className="sm:flex-row flex-col center w-full">
                                                <select
                                                    id="ctnSelect1"
                                                    className="form-select text-white-dark"
                                                    // onBlur={() => handleInputBlur('numberOfEmployees2')}
                                                    onChange={(e) => handleNumberOfEmployeesChange2(e.target.value)}
                                                >
                                                    {/* <option value="">--select--</option> */}
                                                    {employeeOptions2.map((option) => (
                                                        <option key={option} value={option}>
                                                            {option}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <hr></hr>
                                <br></br>
                                {hasSingleEmployee === 0 && (
                                    <>
                                        <div>
                                            <h5 className="text-sm font-semibold dark:text-white-light ml-2 text-center">EMPLOYEE DETAILS</h5>
                                        </div>
                                        <br></br>
                                        <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                                            {[...Array(numberOfEmployees2)].map((_, index) => {
                                                const employeeKey2 = `employee${index + 1}` as keyof InputState;
                                                const contactKey2 = `contact_number${index + 1}` as keyof InputState;

                                                return (
                                                    <div key={index} className="flex sm:flex-row flex-col center">
                                                        <label htmlFor={`employee2${index + 1}`} className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                                            Employee {index + 1}
                                                            <span>*</span>
                                                        </label>
                                                        <div className="grid lg:grid-cols-2 w-full">
                                                            <div>
                                                                <select
                                                                    id={`employee2${index + 1}`}
                                                                    className="form-select text-white-dark"
                                                                    value={(employeeDetails2[index] as Employee)?.people_name || ''}
                                                                    onChange={(e) => handleEvent2(index, e.target.value)}
                                                                >
                                                                    <option value="">--Select--</option>
                                                                    {employee.map((emp) => (
                                                                        <option
                                                                            key={emp.people_cid}
                                                                            value={emp.people_name}
                                                                            className={
                                                                                selectedEmployees2.has(emp.people_name) && (employeeDetails2[index] as Employee)?.people_name !== emp.people_name
                                                                                    ? 'option-faded'
                                                                                    : 'option-dark'
                                                                            }
                                                                            disabled={selectedEmployees2.has(emp.people_name) && (employeeDetails2[index] as Employee)?.people_name !== emp.people_name}
                                                                        >
                                                                            {emp.people_name} | {emp.people_cid}
                                                                        </option>
                                                                    ))}
                                                                </select>
                                                                {errors[employeeKey2] && <div className="error">{errors[employeeKey2]}</div>}
                                                            </div>
                                                            <div className="sm:flex-row flex-col center w-full">
                                                                <input
                                                                    id={`contact_number${index + 1}`}
                                                                    type="text"
                                                                    placeholder="Contact Number"
                                                                    className="form-input"
                                                                    value={(employeeDetails2[index] as Employee)?.people_contact || ''}
                                                                    onChange={(e) => {
                                                                        handleChange2(index, 'people_contact', e.target.value);
                                                                        handleContact(e);
                                                                    }}
                                                                    onKeyPress={handleKeypress}
                                                                />
                                                                {errors[contactKey2] && <div className="error">{errors[contactKey2]}</div>}
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </>
                                )}

                                {has_auth_level && (
                                    <div className="flex justify-center">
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
                        </Tab.Panel>
                    </Tab.Panels>
                </Tab.Group>
            </div>
        </div>
    );
};

export default AddTaxiBookings