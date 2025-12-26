import React, { ChangeEvent, Fragment, useEffect, useState } from 'react';
import IconCode from '../../../components/Icon/IconCode';
import { Dialog, Tab, Transition } from '@headlessui/react';
import ReactGoogleAutocomplete from 'react-google-autocomplete';
import { API_BASE_URL } from '../../API';
import Swal from 'sweetalert2';
import { RefObject } from '@fullcalendar/core/preact';
import { useForm, SubmitHandler, Controller, FieldErrors } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import Select, { ActionMeta, SingleValue } from 'react-select';
import * as yup from 'yup';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import moment from 'moment';
import { an } from '@fullcalendar/core/internal-common';
import { Value } from 'react-quill';
import IconCalendar from '../../../components/Icon/IconCalendar';
import { useSelector } from 'react-redux';
import { IRootState } from '../../../store';
import useAuth from '../../UseAuth';
import IconX from '../../../components/Icon/IconX';
import IconLoader from '../../../components/Icon/IconLoader';
// import 'flatpickr/dist/themes/material_.css'; // Import Flatpickr theme

interface InputState {
    pickupLocation: string;
    people_contact: string;
    pickupDateTime: string;
    taxiType: string;
    bookingReason: string;
    numberOfEmployees: string;
    pickupCity: string;
    dropLocation: string;
    po_number_id: string;
    employee: string;
    numberOfDays: string;
    pickup_time_from: string;
    pickup_time_to: string;
    Preferred: string;
    busPriority_1: string;
    busPriority_2: string;
    busPriority_3: string;
    boarding: string;
    assessment_city: string;
    assessment_code: string;
}
interface PONumber {
    id?: number;
    po_number_id: string;
    po_number?: string;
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
    department: string;
    age: string;
    gender: string;
    id_proof_type: string;
    id_proof_no: string;
    designation_name: string;
}
interface PlaceResult {
    formatted_address?: string;
}
interface AssessmentOption {
    value: string;
    label: string;
}
interface codeOption {
    value: string;
    label: string;
}
interface EmployeeOption {
    value: string;
    label: string;
}
interface Employee {
    id_proof_type: string;
    id_proof_no: string;
    people_name: string;
    people_email: string;
}
const AddBusBookings: React.FC = () => {
    useAuth();
    const navigate = useNavigate();
    const [numberOfEmployees, setNumberOfEmployees] = useState(1);
    const access_token = localStorage.getItem('spoc_access_token');
    const admin_id = localStorage.getItem('spoc_admin_id');
    const subgroup_id = localStorage.getItem('spoc_subgroup_id');
    const group_id = localStorage.getItem('spoc_group_id');
    const user_type = localStorage.getItem('userRole');
    const [code, setCode] = useState<Assessment[]>([]);
    const [asseCity, setAsseCity] = useState<Assessment_city[]>([]);
    const [employee, setEmployee] = useState<Employee[]>([]);
    const [loading, setLoading] = useState(false);
    const [loading2, setLoading2] = useState(false);
    // const has_auth_level = localStorage.getItem('has_auth_level') == '1';
    // const has_auth_level2 = localStorage.getItem('has_auth_level') == '0';
    // const has_assessment_codes = localStorage.getItem('has_assessment_codes') == '1';
    // const[has_auth_level, setHasAuthLevel]=useState<boolean | null >(null);
    // const is_bus_0 = localStorage.getItem('spoc_is_bus') == '0';
    const [reqerrors, setReqErrors] = useState<Partial<InputState>>({});
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;
    const currentRole = localStorage.getItem('currentRole');
    const [is_bus, setIsBus] = useState<boolean | null>(null);
    const [is_bus_0, setIsBus_0] = useState<boolean | null>(null);
    const [has_assessment_codes, setHasAsessementCodes] = useState<boolean | null>(null);
    const has_project_code = localStorage.getItem(`${currentRole}_has_project_code`) || '';
    const [has_auth_level, setHasAuthLevel] = useState<boolean | null>(null);
    const [has_auth_level2, setHasAuthLevel_2] = useState<boolean | null>(null);
    const [Modal1, setModal1] = useState(false);
    const [pickupcity, setpickup] = useState('');
    const [dropcity, setdrop] = useState('');
    const [boardingcity, setboarding] = useState('');
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    const [poNumbers, setPoNumbers] = useState<PONumber[]>([]);
    const [loadingPoNumbers, setLoadingPoNumbers] = useState<boolean>(false);

    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body['main color']);
        // document.documentElement.style.setProperty('--variable--body--text2', themeColor.Body['textColor2']);
        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body['Hover-color']);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);

        document.documentElement.style.setProperty('--variable--body--title--text', themeColor.Body['textColor']);
        document.documentElement.style.setProperty('--variable--body--hover--text', themeColor.Body['textColor2']);
    }
    useEffect(() => {
        if (currentRole) {
            const is_bus_0 = localStorage.getItem(`${currentRole}_is_bus`) == '0';
            const is_bus = localStorage.getItem(`${currentRole}_is_bus`) == '1';
            const has_auth_level = localStorage.getItem(`${currentRole}_has_auth_level`) === '1';
            const has_auth_level_2 = localStorage.getItem(`${currentRole}_has_auth_level`) === '0';
            const has_assessment_codes = localStorage.getItem(`${currentRole}_has_assessment_codes`) === '1';

            setHasAuthLevel(has_auth_level);
            setHasAuthLevel_2(has_auth_level_2);
            setIsBus(is_bus);
            setIsBus_0(is_bus_0);
            setHasAsessementCodes(has_assessment_codes);
        }
    }, [currentRole]);
    // console.log(group_id);
    useEffect(() => {
        const value = localStorage.getItem('has_single_employee') == '0';
        setHasSingleEmployee(value !== null ? Number(value) : null);
    }, []);
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
        control,
        watch,
        clearErrors,
    } = useForm();
    // const createHandleSelect = (field: 'pickupLocation' | 'dropLocation' | 'boarding', place: google.maps.places.PlaceResult) => {
    //     setInputValues((prevValues) => ({
    //         ...prevValues,
    //         [field]: place.formatted_address || '',
    //     }));
    // };
    const createHandleSelect = (field: 'pickupLocation' | 'dropLocation' | 'boarding', place: google.maps.places.PlaceResult) => {
        // Find the components that likely represent the city
        const cityComponent = place.address_components?.find(
            (component) => component.types.includes('administrative_area_level_2') || component.types.includes('administrative_area_level_1') // State level as fallback
        );

        // Use the city name from the relevant component
        const city = cityComponent ? cityComponent.long_name : '';

        // Set only the city name in the state
        setInputValues((prevValues) => ({
            ...prevValues,
            [field]: city,
        }));
    };

    const [hasSingleEmployee, setHasSingleEmployee] = useState<number | null>(null);

    const [inputValues, setInputValues] = useState({
        pickupCity: '',
        pickupLocation: '',
        pickupDateTime: '',
        taxiType: '',
        bookingReason: '',
        numberOfEmployees: '',
        employee: '',
        dropLocation: '',
        numberOfDays: '',
        pickup_time_from: '',
        po_number_id: '',
        pickup_time_to: '',
        Preferred: '',
        busPriority_1: '',
        busPriority_2: '',
        busPriority_3: '',
        boarding: '',
        assessment_city: '',
        assessment_code: '',
        people_contact: '',
    });

    const handleInputChange = (name: string, value: string) => {
        setInputValues({
            ...inputValues,
            [name]: value,
        });

        // Additional validation or logic here if needed
        if (name === 'pickup_time_from') {
            clearErrors('pickup_time_from');
        } else if (name === 'pickup_time_to') {
            clearErrors('pickup_time_to');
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
            }
        }
        const pickupLocationElement = document.getElementById('pickupLocation') as HTMLInputElement;
        const pickup = pickupLocationElement.value;
        setpickup(pickup);
        const DropLocationElement = document.getElementById('dropLocation') as HTMLInputElement;
        const drop = DropLocationElement.value;
        setdrop(drop);
        if (pickup === drop) {
            Swal.fire({
                // icon: 'warning',
                title: 'Invalid Selection',
                text: 'Pickup and Drop City cannot be the same. Please select different locations.',
                confirmButtonText: 'OK',
                customClass: 'sweet-alerts',
            });
            return; // Stop execution if the locations are the same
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
                // console.log(formData.toString());
                // formData.append('show_all_assessment_codes',show_all_assessment_codes);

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
                    value: `${Assessment.assessment_code}`,
                    label: `${Assessment.assessment_code}`,
                }));
                setcodeOptions(formatted); // Set the fetched cities to state
            }
        } catch (error) {
            // console.error('Error fetching :', error);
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
        fetchAssCities();
    }, []);

    // Function to fetch cities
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
                // console.log(data2);
                const formatted: AssessmentOption[] = data.response.Cities.map((Assessment_city: any) => ({
                    key: Assessment_city.id,
                    value: Assessment_city.name,
                    label: Assessment_city.name,
                }));
                setOptions(formatted);
            }
        } catch (error) {
            // console.error('Error fetching :', error);
        }
    };
    const handleCityChange = (selectedOption: SingleValue<AssessmentOption>, fieldName: string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, assessment_city: selectedOption.value });
        } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, assessment_city: '' });
        }
    };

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

    // VALIDATION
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

    const removeNonAsciiCharacters = (text: any) => {
        // Use a regular expression to match and remove non-ASCII characters
        return text.replace(/[^\x00-\x7F]/g, '');
    };
    const [buttonDisabled, setButtonDisabled] = useState(false); // State to manage button disabled state

    const OnSubmit = async () => {
        // if (!validateForm(employeeDetails)) return false;
        // console.log('hi');

        try {
            setButtonDisabled(true); // Disable the button
            if (hasSingleEmployee === 0) {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    const pickupLocationElement = document.getElementById('pickupLocation') as HTMLInputElement;
                    const pickup = pickupLocationElement.value;
                    setpickup(pickup);
                    const DropLocationElement = document.getElementById('dropLocation') as HTMLInputElement;
                    const drop = DropLocationElement.value;
                    setdrop(drop);
                    // console.log(drop);
                    const BoardingLocationElement = document.getElementById('boarding') as HTMLInputElement;
                    const Boarding = BoardingLocationElement.value;
                    setboarding(Boarding);
                    // if (pickup === drop) {
                    //     Swal.fire({
                    //         // icon: 'warning',
                    //         title: 'Invalid Selection',
                    //         text: 'Pickup and Drop locations cannot be the same. Please select different locations.',
                    //         confirmButtonText: 'OK',
                    //         customClass: 'sweet-alerts',
                    //     });
                    //     return; // Stop execution if the locations are the same
                    // }
                    // console.log(drop);
                    const send_sms = '1';
                    const send_email = '1';
                    const is_cotrav_taxivaxi = '1';
                    const user_type = 'Spoc (online)';
                    const formData = new URLSearchParams();
                    formData.append('has_single_employee', hasSingleEmployee.toString());
                    formData.append('access_token', access_token);
                    formData.append('admin_id', admin_id);
                    formData.append('user', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('pickup_city', pickup);
                    formData.append('drop_city', drop);
                    formData.append('boarding_point', Boarding);
                    formData.append('bus_type_priority_1', inputValues.busPriority_1);
                    formData.append('bus_type_priority_2', inputValues.busPriority_2);
                    formData.append('bus_type_priority_3', inputValues.busPriority_3);
                    formData.append('preferred_bus', inputValues.Preferred);
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('no_of_seats', numberOfEmployees.toString());
                    formData.append('send_sms', send_sms);
                    formData.append('send_email', send_email);
                    formData.append('is_cotrav_taxivaxi', is_cotrav_taxivaxi);
                    const pickupTimeFrom = new Date(inputValues.pickup_time_from);
                    const pickupTimeTo = new Date(inputValues.pickup_time_to);
                    formData.append('po_number_id', inputValues.po_number_id);

                    // console.log("pickupTimeFrom",pickupTimeFrom);
                    // console.log("pickupTimeTo",pickupTimeTo);

                    const formattedPickupTimeFrom = moment(pickupTimeFrom).format('YYYY-MM-DD HH:mm');
                    const formattedPickupTimeTo = moment(pickupTimeTo).format('YYYY-MM-DD HH:mm');
                    // const time_range = `${formattedPickupTimeTo}::${formattedPickupTimeFrom}`;
                    const time_range = `${formattedPickupTimeTo}::${formattedPickupTimeFrom}`;
                    formData.append('time_range', time_range);
                    // console.log('Form Data:', formData.toString());
                    employeeDetails.forEach((emp, index) => {
                        if (emp) {
                            formData.append(`employee_id_${index + 1}`, (emp as Employee).id); // Assuming people_cid is the id
                            formData.append(`employee_name_${index + 1}`, (emp as Employee).people_name);
                            formData.append(`employee_contact_${index + 1}`, (emp as Employee).people_contact);
                            formData.append(`people_email${index + 1}`, (emp as Employee).people_email);
                            formData.append(`gender_${index + 1}`, (emp as Employee).gender);
                            formData.append(`id_proof_type_${index + 1}`, (emp as Employee).id_proof_type);
                            formData.append(`id_proof_no_${index + 1}`, (emp as Employee).id_proof_no);
                        }
                    });

                    // console.log('hello');
                    // formData.forEach( (val, key) =>{
                    //     console.log(key + " : " + val);
                    // })
                    // console.log(formData.toString());
                    const confirmation = await Swal.fire({
                        title: 'Confirm Booking',
                        html: '<span style="color: green;">Are you sure you want to add the bus booking?</span>',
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
                        setLoading(true);
                        const response = await fetch(`${API_BASE_URL}/bus/addBusBooking`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: formData.toString(),
                        });

                        const data = await response.json();
                        // console.log(data)
                        // const message = data.response.Message;
                        if (response.ok && data.success === '1') {
                            setLoading(false);
                            const message = data.response.Message;
                            // console.log(message);

                            navigate('/Spoc/Bus', { state: { message } });
                        } else {
                            setLoading(false);
                            const message2 = data.error;
                            const confirmation = await Swal.fire({
                                title: 'Something Went Wrong',
                                // html: '<span style="color: green;">Are you sure you want to add the taxi booking?</span>',
                                text: message2,
                                icon: 'error',

                                confirmButtonText: 'OK',
                                customClass: 'sweet-alerts',
                            });

                            if (confirmation.isConfirmed) {
                                navigate('/Spoc/Bus');
                            }
                        }
                    }
                    //   console.log(data);
                }
            }
            if (hasSingleEmployee === 1) {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    const pickupLocationElement = document.getElementById('pickupLocation') as HTMLInputElement;
                    const pickup = pickupLocationElement.value;
                    setpickup(pickup);
                    const DropLocationElement = document.getElementById('dropLocation') as HTMLInputElement;
                    const drop = DropLocationElement.value;
                    setdrop(drop);
                    // console.log(drop);
                    const BoardingLocationElement = document.getElementById('boarding') as HTMLInputElement;
                    const Boarding = BoardingLocationElement.value;
                    setboarding(Boarding);

                    const send_sms = '1';
                    const send_email = '1';
                    const is_cotrav_taxivaxi = '1';
                    const user_type = 'Spoc (online)';
                    const formData = new URLSearchParams();
                    formData.append('has_single_employee', hasSingleEmployee.toString());
                    formData.append('access_token', access_token);
                    formData.append('admin_id', admin_id);
                    formData.append('user', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('pickup_city', pickup);
                    formData.append('drop_city', drop);
                    formData.append('boarding_point', Boarding);
                    formData.append('bus_type_priority_1', inputValues.busPriority_1);
                    formData.append('bus_type_priority_2', inputValues.busPriority_2);
                    formData.append('bus_type_priority_3', inputValues.busPriority_3);
                    formData.append('preferred_bus', inputValues.Preferred);
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('no_of_seats', numberOfEmployees.toString());
                    const pickupTimeFrom = new Date(inputValues.pickup_time_from);
                    const pickupTimeTo = new Date(inputValues.pickup_time_to);
                    formData.append('po_number_id', inputValues.po_number_id);

                    // console.log("pickupTimeFrom",pickupTimeFrom);
                    // console.log("pickupTimeTo",pickupTimeTo);

                    const formattedPickupTimeFrom = moment(pickupTimeFrom).format('YYYY-MM-DD HH:mm');
                    const formattedPickupTimeTo = moment(pickupTimeTo).format('YYYY-MM-DD HH:mm');
                    // const time_range = `${formattedPickupTimeTo}::${formattedPickupTimeFrom}`;
                    formData.append('send_sms', send_sms);
                    formData.append('send_email', send_email);
                    const time_range = `${formattedPickupTimeTo}::${formattedPickupTimeFrom}`;
                    formData.append('time_range', time_range);
                    formData.append('is_cotrav_taxivaxi', is_cotrav_taxivaxi);
                    formData.append('employee_id_1', '');
                    formData.append('employee_name_1', '');
                    formData.append('contact_1"', '');
                    formData.append('people_email_1', '');
                    formData.append('gender_1', '');
                    formData.append('id_proof_type_1', '');
                    formData.append('id_proof_no_1', '');
                    const confirmation = await Swal.fire({
                        title: 'Confirm Booking',
                        html: '<span style="color: green;">Are you sure you want to add the bus booking?</span>',
                        // text: 'Are you sure you want to add the flight booking?',
                        // icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#008000',
                        cancelButtonColor: '#d33',
                        cancelButtonText: 'No, cancel!',
                        confirmButtonText: 'Yes, confirm!',
                        customClass: 'sweet-alerts',
                    });

                    // console.log('Form Data:', formData.toString());
                    if (confirmation.isConfirmed) {
                        setLoading(true);
                        const response = await fetch(`${API_BASE_URL}/bus/addBusBooking`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: formData.toString(),
                        });

                        const data = await response.json();
                        if (response.ok && data.success === '1') {
                            setLoading(false);
                            const message = data.response.Message;

                            navigate('/Spoc/Bus', { state: { message } });
                        } else {
                            setLoading(false);
                            const message2 = data.error;
                            const confirmation = await Swal.fire({
                                title: 'Something Went Wrong',
                                // html: '<span style="color: green;">Are you sure you want to add the taxi booking?</span>',
                                text: message2,
                                icon: 'error',

                                confirmButtonText: 'OK',
                                customClass: 'sweet-alerts',
                            });

                            if (confirmation.isConfirmed) {
                                navigate('/Spoc/Bus');
                            }
                        }
                    }
                    //   console.log(data);
                }
            }
        } catch (error) {
            console.error('Error adding booking:', error);
        } finally {
            setButtonDisabled(false); // Re-enable the button once the action is complete
        }
    };

    const [employeeDetails, setEmployeeDetails] = useState<Array<Employee | {} | null>>([]);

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

    const handleEvent = (employeeIndex: number, people_name: string | null) => {
        const selectedEmployee = employee.find((emp) => emp.people_name === people_name) || null;

        setEmployeeDetails((prevDetails) => {
            const updatedDetails = [...prevDetails];
            if (selectedEmployee) {
                // Merge selected employee details
                updatedDetails[employeeIndex] = {
                    ...updatedDetails[employeeIndex],
                    ...selectedEmployee,
                };
            } else {
                // Clear the entry when the value is null
                updatedDetails[employeeIndex] = null;
            }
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

            return updatedSelected;
        });

        setPreviousSelections((prevSelections) => {
            const updatedSelections = [...prevSelections];
            updatedSelections[employeeIndex] = people_name; // Allow `null` to clear the selection
            return updatedSelections;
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

    // const handleEvent = (employeeIndex: number, people_name: string) => {
    //     if (selectedEmployees.has(people_name) && previousSelections[employeeIndex] !== people_name) {
    //         setErrorMessage('Select another employee');
    //         return;
    //     } else {
    //         setErrorMessage(null);
    //     }

    //     const selectedEmployee = employee.find((emp) => emp.people_name === people_name) || {};

    //     setEmployeeDetails((prevDetails) => {
    //         const updatedDetails = [...prevDetails];
    //         updatedDetails[employeeIndex] = { ...updatedDetails[employeeIndex], ...selectedEmployee };
    //         return updatedDetails;
    //     });

    //     setSelectedEmployees((prevSelected) => {
    //         const updatedSelected = new Set(prevSelected);
    //         const previousSelection = previousSelections[employeeIndex];

    //         if (previousSelection) {
    //             updatedSelected.delete(previousSelection);
    //         }

    //         if (people_name) {
    //             updatedSelected.add(people_name);
    //         }

    //         const updatedSelections = [...previousSelections];
    //         updatedSelections[employeeIndex] = people_name;
    //         setPreviousSelections(updatedSelections);

    //         return updatedSelected;
    //     });
    // };

    // const handleChange = (index: number, field: string, value: string) => {
    //     setEmployeeDetails((prevDetails) => {
    //         const updatedDetails = [...prevDetails];
    //         updatedDetails[index] = {
    //             ...updatedDetails[index],
    //             [field]: value,
    //         };
    //         return updatedDetails;
    //     });
    // };

    const [selectedDate, setSelectedDate] = useState(inputValues.pickup_time_from ? new Date(inputValues.pickup_time_from) : null);

    const getCurrentDateTime = () => {
        return new Date().toISOString(); // Assuming you want the current date and time in ISO format
    };

    const onDateChange = (dates: any, dateStr: any, instance: any, field: any) => {
        if (dates.length) {
            const date = dates[0];
            const now = new Date();
            const currentHour = now.getHours();
            // Calculate the time 6 hours from now
            const sixHoursLater = new Date(now.getTime() + 6 * 60 * 60 * 1000);

            // Check if 6 hours from now crosses midnight
            const crossesMidnight = sixHoursLater.getDate() !== now.getDate();

            const isToday = date.getDate() === now.getDate() && date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();

            // Round minutes to the nearest 5
            const roundMinutes = (minutes: number) => {
                return Math.ceil(minutes / 5) * 5;
            };

            if (isToday) {
                const minTime = new Date(now.getTime() + 6 * 60 * 60 * 1000); // 6 hours from now
                let roundedMinutes = roundMinutes(minTime.getMinutes());

                // If rounded minutes are 60, increment the hour
                if (roundedMinutes === 60) {
                    minTime.setHours(minTime.getHours() + 1);
                    roundedMinutes = 0;
                }

                minTime.setMinutes(roundedMinutes);
                const minTimeString = `${minTime.getHours()}:${minTime.getMinutes().toString().padStart(2, '0')}`;

                if (date.getTime() < minTime.getTime()) {
                    date.setHours(minTime.getHours());
                    date.setMinutes(minTime.getMinutes());
                    instance.setDate(date, false); // Update date without triggering onChange
                }
                instance.set('minTime', minTimeString);
            } else {
                instance.set('minTime', '00:00');
            }

            // Round the selected date's minutes to the nearest 5
            let selectedMinutes = roundMinutes(date.getMinutes());

            // If selected minutes are 60, increment the hour
            if (selectedMinutes === 60) {
                date.setHours(date.getHours() + 1);
                selectedMinutes = 0;
            }

            date.setMinutes(selectedMinutes);

            const formattedDate = formatDate(date);
            handleInputChange('pickup_time_from', formattedDate);
            field.onChange(formattedDate); // Call field.onChange with the formatted date
        }
    };
    const setupDatePicker = (instance: any) => {
        const now = new Date();
        const currentHour = now.getHours();

        // Function to disable today's date after 6 PM
        const disableTodayAfterSix = (date: Date) => {
            const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            if (currentHour >= 18) {
                return date.getTime() === today.getTime();
            }
            return false;
        };

        // Apply the disable function
        instance.set('disable', [disableTodayAfterSix]);
    };

    const [minDateTo, setMinDateTo] = useState<any | null>(null);

    useEffect(() => {
        if (inputValues.pickup_time_from) {
            const minDate = formatDateTime(inputValues.pickup_time_from);

            setMinDateTo(minDate);
            // console.log(minDate)
        } else {
            setMinDateTo(null); // No min date if pickup_time_from is not set
        }
    }, [inputValues.pickup_time_from]);
    const formatDateTime = (dateTime: any) => {
        const [date, time] = dateTime.split(' ');
        const [year, month, day] = date.split('-');
        return `${day}-${month}-${year} ${time}`;
    };

    const formatDate = (date: any) => {
        // Function to format date as 'Y-m-d H:i'
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${year}-${month}-${day} ${hours}:${minutes}`;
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
            fontSize: 10,
            color: 'black', // Change text color of selected option in input box
        }),
    };

    const customStyles = {
        option: (provided: any, state: any) => ({
            ...provided,
            fontSize: '10px', // Adjust font size
            padding: '10px', // Optional: Adjust padding
            backgroundColor: state.isFocused ? '#f0f0f0' : 'white', // Highlight on hover
            color: state.isFocused ? '#333' : '#000', // Change text color
            cursor: 'pointer',
        }),
    };
    const handleClear = () => {
        setModal1(false);
    };
    const preview = () => {
        if (!validateForm(employeeDetails)) {
            return false;
        } else {
            const pickupLocationElement = document.getElementById('pickupLocation') as HTMLInputElement;
            const pickup = pickupLocationElement.value;
            setpickup(pickup);
            const DropLocationElement = document.getElementById('dropLocation') as HTMLInputElement;
            const drop = DropLocationElement.value;
            setdrop(drop);
            // console.log(drop);
            const BoardingLocationElement = document.getElementById('boarding') as HTMLInputElement;
            const Boarding = BoardingLocationElement.value;
            setboarding(Boarding);
            setModal1(true);
        }
    };
    function formatDatePreivew(input: any) {
        const date = new Date(input);

        // Format day, month, year
        const day = date.getDate();
        const month = date.toLocaleString('en-US', { month: 'short' });
        const year = date.getFullYear();

        // Format time
        const hours = date.getHours();
        const minutes = date.getMinutes().toString().padStart(2, '0');
        const period = hours >= 12 ? 'PM' : 'AM';
        const formattedHours = hours % 12 || 12; // Convert 24-hour to 12-hour format

        return `${day} ${month} ${year} | ${formattedHours}:${minutes} ${period}`;
    }

    const fetchPoNumbers = async () => {
        try {
            setLoadingPoNumbers(true);

            if (access_token && admin_id) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('admin_id', admin_id);

                const response = await fetch(`${API_BASE_URL}/getPoNumbers`, {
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
                const data = responseData?.response?.po_details || [];
                setPoNumbers(data);

                // Transform data with proper typing
                const transformedData: PONumber[] = (data as any[]).map((item: any) => ({
                    ...item,
                    po_number_id: item.po_number_id || item.po_number || item.id?.toString() || ''
                }));

                setPoNumbers(transformedData);
            }
        } catch (error) {
            console.error('Error fetching PO numbers:', error);
        } finally {
            setLoadingPoNumbers(false);
        }
    };

    useEffect(() => {
        fetchPoNumbers();
    }, [access_token, admin_id]);

    const handlePoChange = (name: string, value: string) => {
        setInputValues((prev) => ({
            ...prev,
            [name]: value,
        }));

        // Clear error once selected
        setReqErrors((prev) => ({
            ...prev,
            [name]: '',
        }));
    };

    return (
        <div>
            {loading && (
                <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white bg-opacity-70">
                    <div className=" theme loader mb-4">
                        <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                    </div>
                    <p className="text-md theme-text font-semibold">Submitting your booking, please wait...</p>
                </div>
            )}
            {loading2 && (
                <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white bg-opacity-70">
                    <div className=" theme loader mb-4">
                        <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                    </div>
                </div>
            )}
            <div className="mb-5">
                <Transition appear show={Modal1} as={Fragment}>
                    <Dialog as="div" open={Modal1} onClose={() => { }}>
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
                            <div className="testste flex min-h-screen items-start justify-center px-4" style={{ width: '50%', margin: 'auto' }}>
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
                                            <div className="text-sm font-bold">Preview Booking Details</div>
                                            <button
                                                type="button"
                                                className="text-white-dark hover:text-dark"
                                                style={{ color: 'red' }}
                                                onClick={() => {
                                                    handleClear();
                                                }}
                                            >
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-4">
                                            <>
                                                <div className="mb-2 flex justify-center">
                                                    <span style={{ fontSize: '12px', color: 'green' }}>Please review the booking details before proceeding</span>
                                                </div>
                                                <table>
                                                    <tbody>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Pickup city</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{pickupcity}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Drop city</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{dropcity}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Pickup Time Range</td>
                                                            <td className="mb-2 mr-2 preview text-xs">
                                                                {formatDatePreivew(inputValues.pickup_time_from)}
                                                                <br /> to
                                                                <br /> {formatDatePreivew(inputValues.pickup_time_to)}
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Boarding City</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{boardingcity}</td>
                                                        </tr>

                                                        {has_assessment_codes ? (
                                                            <>
                                                                <tr>
                                                                    <td className="mb-2 mr-2 preview text-xs title">Assessment City</td>
                                                                    <td className="mb-2 mr-2 preview text-xs">{inputValues.assessment_city}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-2 mr-2 preview text-xs title">Assessment Code</td>
                                                                    <td className="mb-2 mr-2 preview text-xs">{inputValues.assessment_code}</td>
                                                                </tr>
                                                            </>
                                                        ) : (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title">Project Code</td>
                                                                <td className="mb-2 mr-2 preview text-xs">{inputValues.assessment_code}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Bus Priority 1</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{inputValues.busPriority_1}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Bus Priority 2</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{inputValues.busPriority_2}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Bus Priority 3</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{inputValues.busPriority_3}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Preferred Bus</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{inputValues.Preferred}</td>
                                                        </tr>
                                                        {admin_id === '89' && inputValues.po_number_id && (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title">PO Number</td>
                                                                <td className="mb-2 mr-2 preview text-xs">
                                                                    {inputValues.po_number_id}
                                                                </td>
                                                            </tr>
                                                        )}
                                                        {admin_id == '13' ? (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title">Remark</td>
                                                                <td className="mb-2 mr-2 preview text-xs ">{inputValues.bookingReason}</td>
                                                            </tr>
                                                        ) : (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title">Booking Reason</td>
                                                                <td className="mb-2 mr-2 preview text-xs ">{inputValues.bookingReason}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Employee Details</td>
                                                            <td className="mb-2 mr-2 preview text-xs">
                                                                {employeeDetails
                                                                    .filter((emp): emp is Employee => emp !== null && typeof emp === 'object')
                                                                    .map((emp, index) => (
                                                                        <div key={index}>
                                                                            {emp.people_name} ({emp.people_contact || 'NA'})
                                                                        </div>
                                                                    ))}
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </>

                                            <div className="mt-4 flex items-center justify-end">
                                                <button
                                                    type="button"
                                                    className="btn btn-danger danger test2 mr-2"
                                                    onClick={() => {
                                                        handleClear();
                                                    }}
                                                >
                                                    Back
                                                </button>
                                                <button type="button" className="btn btn-success success test2" onClick={handleSubmit(OnSubmit)} disabled={buttonDisabled}>
                                                    Confirm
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
            <div className="panel" id="justify_pills">
                <div className="text-center">
                    <h5 className="heading_text font-bold dark:text-white-light ml-2 text-center">Add Bus Booking</h5>
                </div>
                <form className="md:space-y-0.5 md:p-5 center " onSubmit={handleSubmit(preview)}>
                    <div className="grid lg:grid-cols-2  p-2 gap-5 Add_form">
                        <div className="lg:grid-rows-6  ">
                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    Pickup City<span className="text-red-500">*</span>
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <Controller
                                        name="pickupLocation"
                                        control={control}
                                        rules={{ required: 'Enter the Pickup Location' }}
                                        render={({ field }) => (
                                            <ReactGoogleAutocomplete
                                                apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                                language="en"
                                                className="form-input"
                                                id="pickupLocation"
                                                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                                    handleInputChange('pickupLocation', e.target.value);
                                                    clearErrors('pickupLocation');
                                                }}
                                                onPlaceSelected={(place) => {
                                                    field.onChange(place);
                                                    createHandleSelect('pickupLocation', place);
                                                }}
                                                options={{
                                                    types: ['(cities)'], // Restrict to city names only
                                                    componentRestrictions: { country: 'in' },
                                                }}
                                            />
                                        )}
                                    />
                                    {errors.pickupLocation && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.pickupLocation.message)}</p>}
                                </div>
                            </div>

                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    Drop City/Location<span className="text-red-500">*</span>
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <Controller
                                        name="dropLocation"
                                        control={control}
                                        rules={{ required: 'Enter the Drop Location' }}
                                        render={({ field }) => (
                                            <ReactGoogleAutocomplete
                                                apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                                language="en"
                                                className="form-input"
                                                id="dropLocation"
                                                // value={inputValues.dropLocation}
                                                // {...register('dropLocation', { required: 'Enter the Drop Location' })}
                                                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                                    handleInputChange('dropLocation', e.target.value);
                                                    clearErrors('dropLocation');
                                                }}
                                                // country="country:in|country:ca" // Limit to India and Canada (optional)
                                                onPlaceSelected={(place) => {
                                                    field.onChange(place);
                                                    createHandleSelect('dropLocation', place);
                                                }}
                                                options={{
                                                    types: ['geocode'],
                                                    componentRestrictions: { country: 'in' },
                                                }}
                                            />
                                        )}
                                    />

                                    {errors.dropLocation && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.dropLocation.message)}</p>}
                                </div>
                            </div>
                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                <label htmlFor="pickup_time_from" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    Pickup Time From<span className="text-red-500">*</span>
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <Controller
                                        name="pickup_time_from"
                                        control={control}
                                        defaultValue="" // Default value
                                        rules={{ required: 'Choose the Pickup Date' }}
                                        render={({ field }) => {
                                            const { onChange, onBlur, name, ref, value } = field;

                                            return (
                                                <Flatpickr
                                                    data-enable-time
                                                    options={{
                                                        enableTime: true,
                                                        dateFormat: 'd-m-Y h:i K', // Update to 12-hour AM/PM format
                                                        time_24hr: false, // Use 12-hour format with AM/PM
                                                        position: isRtl ? 'auto right' : 'auto left',
                                                        minDate: getCurrentDateTime(),
                                                        onReady: (selectedDates, dateStr, instance) => setupDatePicker(instance),
                                                        onChange: (dates, dateStr, instance) => {
                                                            onDateChange(dates, dateStr, instance, field);
                                                        },
                                                    }}
                                                    value={value || inputValues.pickup_time_from} // Set value once
                                                    placeholder="DD-MM-YYYY"
                                                    className="form-input"
                                                    onChange={onChange} // Set onChange
                                                    onBlur={onBlur} // Set onBlur
                                                    name={name} // Set name
                                                    ref={ref} // Set ref
                                                />
                                            );
                                        }}
                                    />
                                    {errors.pickup_time_from && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.pickup_time_from.message)}</p>}
                                </div>
                            </div>
                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                <label htmlFor="pickup_time_to" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    Pickup Time To<span className="text-red-500">*</span>
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <Controller
                                        name="pickup_time_to"
                                        control={control}
                                        defaultValue={minDateTo}
                                        rules={{ required: 'Choose the Pickup Date' }}
                                        render={({ field }) => (
                                            <Flatpickr
                                                data-enable-time
                                                options={{
                                                    enableTime: true,
                                                    dateFormat: 'd-m-Y h:i K', // Update to 12-hour AM/PM format
                                                    time_24hr: false, // Use 12-hour format with AM/PM
                                                    position: isRtl ? 'auto right' : 'auto left',
                                                    minDate: minDateTo,
                                                }}
                                                value={inputValues.pickup_time_to ? new Date(inputValues.pickup_time_to) : undefined}
                                                placeholder="DD-MM-YYYY"
                                                className="form-input"
                                                onChange={(dates2) => {
                                                    if (dates2.length) {
                                                        const selectedDate2 = formatDate(dates2[0]);
                                                        handleInputChange('pickup_time_to', selectedDate2);
                                                        field.onChange(selectedDate2);
                                                    }
                                                }}
                                            />
                                        )}
                                    />
                                    {errors.pickup_time_to && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.pickup_time_to.message)}</p>}
                                </div>
                            </div>
                            {has_assessment_codes ? (
                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                        Assessment Code <span className="text-red-500">*</span>
                                    </label>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <Controller
                                            name="assessment_code"
                                            control={control}
                                            // rules={{ required: 'Select the Assessment Code' }}
                                            render={({ field }) => (
                                                <Select
                                                    id="assessment_code"
                                                    className="Select input text-white-dark"
                                                    {...register('assessment_code', { required: 'Select the Assessment Code' })}
                                                    value={codeoptions.find((option) => option.value === inputValues.assessment_code)}
                                                    onChange={(selectedOption: any) => {
                                                        handleCodeChange(selectedOption, 'assessment_code');
                                                        field.onChange(selectedOption);
                                                        clearErrors('assessment_code');
                                                    }}
                                                    options={codeoptions}
                                                    isClearable
                                                    isSearchable
                                                    placeholder="--Select--"
                                                    classNamePrefix="select"
                                                    styles={selectStyles}
                                                />
                                            )}
                                        />
                                        {errors.assessment_code && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.assessment_code.message)}</p>}
                                    </div>
                                </div>
                            ) : has_project_code == '1' ? (
                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                        Project Code <span className="text-red-500">*</span>
                                    </label>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <Controller
                                            name="assessment_code"
                                            control={control}
                                            // rules={{ required: 'Select the Project Code' }}
                                            render={({ field }) => (
                                                <Select
                                                    id="assessment_code"
                                                    className="Select input text-white-dark"
                                                    {...register('assessment_code', { required: 'Select the Project Code' })}
                                                    value={codeoptions.find((option) => option.value === inputValues.assessment_code)}
                                                    onChange={(selectedOption: any) => {
                                                        handleCodeChange(selectedOption, 'assessment_code');
                                                        clearErrors('assessment_code');
                                                        field.onChange(selectedOption);
                                                    }}
                                                    options={codeoptions}
                                                    isClearable
                                                    isSearchable
                                                    placeholder="--Select--"
                                                    classNamePrefix="select"
                                                    styles={selectStyles}
                                                />
                                            )}
                                        />
                                        {errors.assessment_code && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.assessment_code.message)}</p>}
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                        Project Code<span className="text-red-500">*</span>
                                    </label>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <input
                                            id="assessment_code"
                                            type="text"
                                            placeholder="Enter the project code"
                                            className=" form-input text-white-dark"
                                            value={inputValues.assessment_code}
                                            {...register('assessment_code', { required: 'Enter the Project Code' })}
                                            onChange={(e) => {
                                                // const value = e.target.value;
                                                // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                handleInputChange('assessment_code', e.target.value);
                                                // handleInputChange('bookingReason', e.target.value);
                                                clearErrors('assessment_code');
                                            }}
                                            autoComplete="off"
                                        />

                                        {errors.assessment_code && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.assessment_code.message)}</p>}
                                    </div>
                                </div>
                            )}
                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    Preferred Boarding Point<span className="text-red-500">*</span>
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <Controller
                                        name="boarding"
                                        control={control}
                                        rules={{ required: 'Enter the Boarding Location' }}
                                        render={({ field }) => (
                                            <ReactGoogleAutocomplete
                                                apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                                // language="en"
                                                className="form-input"
                                                id="boarding"
                                                // value={inputValues.boarding}
                                                // {...register('pickupLocation', { required: 'Enter the Pickup Location' })}
                                                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                                    handleInputChange('boarding', e.target.value);
                                                    clearErrors('boarding');
                                                    clearErrors('boarding');
                                                }}
                                                // country="country:in|country:ca" // Limit to India and Canada (optional)
                                                onPlaceSelected={(place) => {
                                                    field.onChange(place);
                                                    createHandleSelect('boarding', place);
                                                }}
                                                options={{
                                                    types: ['geocode'],
                                                    componentRestrictions: { country: 'in' },
                                                }}
                                            // onChange={(e: ChangeEvent<HTMLInputElement>) => {handleInputChange('pickupLocation', e.target.value);clearErrors('pickupLocation')}}
                                            // isSearchable={true}
                                            // onChange={()=>{ clearErrors('pickupLocation');}}
                                            />
                                        )}
                                    />
                                    {errors.boarding && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.boarding.message)}</p>}
                                </div>
                            </div>
                            {hasSingleEmployee === 0 && (
                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                        Number Of Employee<span className="text-red-500">*</span>
                                    </label>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <select id="ctnSelect1" className="form-select text-white-dark" onChange={(e) => handleNumberOfEmployeesChange(e.target.value)}>
                                            {Array.from({ length: Math.min(employee.length, 6) }, (_, index) => (
                                                <option key={index + 1} value={index + 1}>
                                                    {index + 1}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="lg:grid-rows-6 ">
                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    Bus Type Priority 1<span className="text-red-500">*</span>
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <select
                                        id="busPriority_1"
                                        className="form-select text-white-dark"
                                        value={inputValues.busPriority_1}
                                        {...register('busPriority_1', { required: ' Select Bus Priority' })}
                                        onChange={(e) => {
                                            handleInputChange('busPriority_1', e.target.value);
                                            clearErrors('busPriority_1');
                                        }}
                                    // onBlur={() => handleInputBlur('busPriority_1')}
                                    >
                                        <option value="">--Select--</option>
                                        <option value="AC Seater">AC Seater</option>
                                        <option value="AC Sleeper">AC Sleeper</option>
                                        <option value="NON AC Seater">NON AC Seater</option>
                                        <option value="NON AC Sleeper">NON AC Sleeper</option>
                                    </select>
                                    {errors.busPriority_1 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.busPriority_1.message)}</p>}
                                </div>
                            </div>
                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    Bus Type Priority 2<span className="text-red-500">*</span>
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <select
                                        id="busPriority_2"
                                        className="form-select text-white-dark"
                                        value={inputValues.busPriority_2}
                                        {...register('busPriority_2', { required: 'Select Bus Priority' })}
                                        onChange={(e) => {
                                            handleInputChange('busPriority_2', e.target.value);
                                            clearErrors('busPriority_2');
                                        }}
                                    // onBlur={() => handleInputBlur('busPriority_2')}
                                    >
                                        <option value="">--Select--</option>
                                        <option value="AC Seater">AC Seater</option>
                                        <option value="AC Sleeper">AC Sleeper</option>
                                        <option value="NON AC Seater">NON AC Seater</option>
                                        <option value="NON AC Sleeper">NON AC Sleeper</option>
                                    </select>
                                    {errors.busPriority_2 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.busPriority_2.message)}</p>}
                                </div>
                            </div>
                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    Bus Type Priority 3<span className="text-red-500">*</span>
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <select
                                        id="busPriority_3"
                                        className="form-select text-white-dark"
                                        value={inputValues.busPriority_3}
                                        {...register('busPriority_3', { required: ' Select Bus Priority' })}
                                        onChange={(e) => {
                                            handleInputChange('busPriority_3', e.target.value);
                                            clearErrors('busPriority_3');
                                        }}
                                    // onBlur={() => handleInputBlur('busPriority_3')}
                                    >
                                        <option value="">--Select--</option>
                                        <option value="AC Seater">AC Seater</option>
                                        <option value="AC Sleeper">AC Sleeper</option>
                                        <option value="NON AC Seater">NON AC Seater</option>
                                        <option value="NON AC Sleeper">NON AC Sleeper</option>
                                    </select>
                                    {errors.busPriority_3 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.busPriority_3.message)}</p>}
                                </div>
                            </div>
                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                    Preferred Bus (If Any)<span className="text-red-500">*</span>
                                </label>
                                <div className="sm:flex-row flex-col center w-full">
                                    <input
                                        id="Preferred"
                                        type="text"
                                        placeholder="Preferred Bus"
                                        className="form-input"
                                        value={inputValues.Preferred}
                                        {...register('Preferred', { required: 'Enter the preferred Bus' })}
                                        onChange={(e) => {
                                            // const value = e.target.value;
                                            // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                            handleInputChange('Preferred', e.target.value);
                                            // handleInputChange('Preferred', e.target.value);
                                            clearErrors('Preferred');
                                        }}
                                        autoComplete="off"
                                    // onBlur={() => handleInputBlur('Preferred')}
                                    />
                                    {errors.Preferred && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.Preferred.message)}</p>}
                                </div>
                            </div>
                            {has_assessment_codes && (
                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                    <label htmlFor="Assessment1" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                        Assessment City<span className="text-red-500">*</span>
                                    </label>
                                    <div className="sm:flex-row flex-col center w-full ">
                                        <Controller
                                            name="assessment_city"
                                            control={control}
                                            rules={{ required: 'Enter the Assessment city' }}
                                            render={({ field }) => (
                                                <Select
                                                    id="assessment_city"
                                                    className="Select input text-white-dark"
                                                    {...register('assessment_city', { required: 'Select the Assessment City' })}
                                                    value={options.find((option) => option.value === inputValues.assessment_city)}
                                                    onChange={(selectedOption: any) => {
                                                        handleCityChange(selectedOption, 'assessment_city');
                                                        field.onChange(selectedOption);
                                                        clearErrors('assessment_city');
                                                    }}
                                                    options={options}
                                                    isClearable
                                                    placeholder="--Select--"
                                                    classNamePrefix="select"
                                                    // message={formErrors.assessment_city}
                                                    styles={selectStyles}
                                                />
                                            )}
                                        />
                                        {errors.assessment_city && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.assessment_city.message)}</p>}
                                    </div>
                                </div>
                            )}
                            {admin_id == '13' ? (
                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                        Remark<span className="text-red-500">*</span>
                                    </label>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <textarea
                                            id="bookingReason"
                                            // type="text"
                                            placeholder="Remark"
                                            className="textarea"
                                            value={inputValues.bookingReason}
                                            {...register('bookingReason', { required: 'Enter the Remark' })}
                                            onChange={(e) => {
                                                // const value = e.target.value;
                                                // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                handleInputChange('bookingReason', e.target.value);
                                                // handleInputChange('bookingReason', e.target.value);
                                                clearErrors('bookingReason');
                                            }}
                                            autoComplete="off"
                                        // onBlur={() => handleInputBlur('bookingReason')}
                                        />
                                        {errors.bookingReason && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.bookingReason.message)}</p>}
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                        Booking Reason/ Comment<span className="text-red-500">*</span>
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
                                                // const value = e.target.value;
                                                // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                handleInputChange('bookingReason', e.target.value);
                                                // handleInputChange('bookingReason', e.target.value);
                                                clearErrors('bookingReason');
                                            }}
                                            autoComplete="off"
                                        // onBlur={() => handleInputBlur('bookingReason')}
                                        />
                                        {errors.bookingReason && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.bookingReason.message)}</p>}
                                    </div>
                                </div>
                            )}

                            {admin_id === '89' && (
                                <div className="flex flex-row w-full gap-4 mt-5 items-start">
                                    <label htmlFor="po_number_id" className="w-1/4 pt-2 sm:ltr:mr-2 rtl:ml-2">
                                        PO Number <span className="text-red-500">*</span>
                                    </label>

                                    <div className="w-full">
                                        <Controller
                                            name="po_number_id"
                                            control={control}
                                            rules={{ required: 'Select the PO Number' }}
                                            render={({ field }) => (
                                                <Select
                                                    {...field}
                                                    id="po_number_id"
                                                    className="Select input text-white-dark"
                                                    classNamePrefix="select"
                                                    placeholder="--Select PO Number--"
                                                    isClearable
                                                    isSearchable
                                                    options={poNumbers.map((po: any) => ({
                                                        label: po.po_numbers,
                                                        value: po.po_numbers,
                                                    }))}
                                                    value={
                                                        poNumbers
                                                            .map((po: any) => ({
                                                                label: po.po_numbers,
                                                                value: po.po_numbers,
                                                            }))
                                                            .find((option) => option.value === field.value) || null
                                                    }
                                                    onChange={(selectedOption: any) => {
                                                        field.onChange(selectedOption?.value || '');
                                                        setInputValues((prev) => ({
                                                            ...prev,
                                                            po_number_id: selectedOption?.value || '',
                                                        }));
                                                        clearErrors('po_number_id');
                                                    }}
                                                    styles={selectStyles}
                                                />
                                            )}
                                        />

                                        {errors.po_number_id && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.po_number_id.message)}</p>}

                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <hr></hr>
                    <br></br>

                    <div>
                        {hasSingleEmployee === 0 && numberOfEmployees > 0 && (
                            <>
                                <div>
                                    <h5 className="heading_text font-bold dark:text-white-light ml-2 text-center">Employee Details</h5>
                                </div>
                                <br />
                                <div className="grid lg:grid-cols-1 p-2 ">
                                    {[...Array(numberOfEmployees)].map((_, index) => {
                                        const employeeKey = `employee${index + 1}` as keyof InputState;
                                        // Filter options to exclude already selected employees
                                        const availableOptions = employee
                                            .filter((emp) => !selectedEmployees.has(emp.people_name) || emp.people_name === previousSelections[index])
                                            .map((emp) => ({
                                                value: emp.people_name,
                                                label: `${emp.people_name} | ${emp.people_cid}`,
                                            }));

                                        return (
                                            <div key={index} className="flex flex-row w-full gap-4">
                                                <label htmlFor={`employee${index + 1}`} className="mb-0 mt-6 pt-4 label_width_employee sm:ltr:mr-2 rtl:ml-2">
                                                    Employee {index + 1} <span className="text-red-500">*</span>
                                                </label>
                                                <div className="grid lg:grid-cols-5 mt-3 w-full">
                                                    <div className="mb-3">
                                                        <label>Employee Name | ID</label>
                                                        <Select
                                                            id={`employee${index + 1}`}
                                                            className="Select2"
                                                            options={availableOptions}
                                                            value={
                                                                employeeDetails[index] && (employeeDetails[index] as Employee).people_name
                                                                    ? {
                                                                        value: (employeeDetails[index] as Employee).people_name,
                                                                        label: `${(employeeDetails[index] as Employee).people_name} | ${(employeeDetails[index] as Employee).people_cid}`,
                                                                    }
                                                                    : null // Ensure `null` is used to clear the value
                                                            }
                                                            onChange={(selectedOption: any) => {
                                                                const value = selectedOption?.value || null; // Get the selected value or null when cleared
                                                                handleEvent(index, value); // Pass `null` to the handler when cleared
                                                                clearAllErrors(index); // Clear any errors
                                                            }}
                                                            isSearchable
                                                            isClearable
                                                            menuPortalTarget={document.body}
                                                            menuPlacement="auto"
                                                            styles={customStyles}
                                                        />

                                                        {reqerrors[employeeKey] && <div className="error">{reqerrors[employeeKey]}</div>}
                                                    </div>

                                                    <div className="sm:flex-row flex-col mb-3 center w-full">
                                                        <label>Contact No.</label>
                                                        <input
                                                            id={`contact_number${index + 1}`}
                                                            type="text"
                                                            placeholder="Contact Number"
                                                            className="form-input"
                                                            style={{ color: 'grey' }}
                                                            value={(employeeDetails[index] as Employee)?.people_contact || 'NA'}
                                                            // {...register(`employeeDetails[${index}].people_contact`, { required: 'Enter the Contact No.', })}
                                                            onChange={(e) => {
                                                                handleChange(index, 'people_contact', e.target.value);
                                                                // clearempErrors(contactKey);
                                                            }}
                                                            onKeyPress={handleKeypress}
                                                            readOnly
                                                        />

                                                        {/* {reqerrors[contactKey] && <div className="error">{reqerrors[contactKey]}</div>} */}
                                                    </div>
                                                    <div className="sm:flex-row flex-col mb-3 center w-full">
                                                        <label>Email</label>
                                                        <input
                                                            id={`people_email${index + 1}`}
                                                            type="text"
                                                            placeholder="Email Of Passenger"
                                                            className="form-input"
                                                            value={(employeeDetails[index] as Employee)?.people_email || 'NA'}
                                                            // {...register(`employeeDetails[${index}].age`, { required: 'Enter the Age' })}
                                                            onChange={(e) => {
                                                                handleChange(index, 'people_email', e.target.value);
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
                                                        <label>Gender</label>
                                                        <input
                                                            id={`gender${index + 1}`}
                                                            className="form-input text-white-dark"
                                                            placeholder="Gender"
                                                            value={(employeeDetails[index] as Employee)?.gender || 'NA'}
                                                            // {...register(`employeeDetails[${index}].gender`, { required: 'Select the Gender' })}
                                                            onChange={(e) => {
                                                                handleChange(index, 'gender', e.target.value);
                                                            }}
                                                            style={{ color: 'grey' }}
                                                            readOnly
                                                        />

                                                        {/* {reqerrors[genderKey] && <div className="error">{reqerrors[genderKey]}</div>} */}
                                                    </div>
                                                    <div className="sm:flex-row flex-col mb-3 center w-full">
                                                        <label>Department</label>
                                                        <input
                                                            id={`department${index + 1}`}
                                                            className="form-input text-white-dark"
                                                            placeholder="designation"
                                                            value={(employeeDetails[index] as Employee)?.department || 'NA'}
                                                            style={{ color: 'grey' }}
                                                            readOnly
                                                        />

                                                        {/* {reqerrors[genderKey] && <div className="error">{reqerrors[genderKey]}</div>} */}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className="grid lg:grid-cols-3 p-2 gap-5"></div>
                            </>
                        )}
                    </div>
                    {is_bus_0 && <h6 className="red-text text-center">You do not have access to request Bus Booking.</h6>}

                    {has_auth_level && is_bus && (
                        <div className="flex justify-center">
                            <div>
                                <button type="submit" className="btn btn-primary mr-2 button_color" disabled={buttonDisabled}>
                                    Send For Approval And Book
                                </button>
                            </div>
                        </div>
                    )}
                    {has_auth_level2 && is_bus && (
                        <div className="flex justify-center">
                            <div>
                                <button type="submit" className="btn btn-primary mr-2 button_color" disabled={buttonDisabled}>
                                    Book Now
                                </button>
                            </div>
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
};

export default AddBusBookings;
