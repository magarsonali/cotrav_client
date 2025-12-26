import React, { ChangeEvent, Fragment, useEffect, useRef, useState } from 'react';
import IconCode from '../../../components/Icon/IconCode';
import { Dialog, Tab, Transition } from '@headlessui/react';
import ReactGoogleAutocomplete from 'react-google-autocomplete';
import { API_BASE_URL } from '../../API';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import { useForm, SubmitHandler, Controller, FieldErrors } from 'react-hook-form';
import Select, { ActionMeta, SingleValue } from 'react-select';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import moment from 'moment';
import { useSelector } from 'react-redux';
import { IRootState } from '../../../store';
import useAuth from '../../UseAuth';
import IconLoader from '../../../components/Icon/IconLoader';
import IconMinus from '../../../components/Icon/IconMinus';
import IconPlus from '../../../components/Icon/IconPlus';
import IconX from '../../../components/Icon/IconX';

// import { Form, Input, useFormState } from 'informed';

interface InputState {
    [key: string]: string | undefined;
    // spoc_comment: string;
    bookingReason: string;
    from_city: string;
    to_city: string;
    employee: string;
    numberOfDays: string;
    departure_date: string;
    Preferred: string;
    class: string;
        po_number_id: string;
    assessment_city: string;
    assessment_code: string;
    Trip_Type: string;
    Return_DateTime: string;
    people_name: string;
    people_contact: string;
    age: string;
    gender: string;
    id_proof_type: string;
    id_proof_no: string;
    Flight_Type: string;
    // employeeDetails: Employee[];
}
interface PONumber {
    id?: number;
    po_number_id: string;
    po_number?: string;
}
interface Airport {
    airport_municipality: string;
    airport_name: string;
    airport_iata_code: string;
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
interface StationOption {
    value: string;
    label: string;
}
interface Employee {
    id: string;
    people_name: string;
    people_cid: string;
    people_contact: string;
    age: string;
    gender: string;
    department: string;
    id_proof_type: string;
    id_proof_no: string;
    people_email: string;
    designation_name: string;
}
interface AssessmentOption {
    value: string;
    label: string;
}
interface codeOption {
    value: string;
    label: string;
}

const AddTaxiBookings: React.FC = () => {
    useAuth();
    const [numberOfEmployees, setNumberOfEmployees] = useState(1);
    const navigate = useNavigate();
    // const formState = useFormState();
    const access_token = localStorage.getItem('spoc_access_token');
    const admin_id = localStorage.getItem('spoc_admin_id');
    const subgroup_id = localStorage.getItem('spoc_subgroup_id');
    const group_id = localStorage.getItem('spoc_group_id');
    const user_type = localStorage.getItem('userRole');
    const [code, setCode] = useState<Assessment[]>([]);
    const [asseCity, setAsseCity] = useState<Assessment_city[]>([]);
    const [employee, setEmployee] = useState<Employee[]>([]);
    // console.log(group_id);
    type EmployeeDetailsField = `employeeDetails.${number}.${keyof Employee}`;
    const [FromCity, setFromCity] = useState<string>('');
    const [ToCity, setToCity] = useState<string>('');
    const [value2, setValue2] = useState<any>(0);
    const [Modal1, setModal1] = useState(false);
    const currentRole = localStorage.getItem('currentRole');
    const [is_flight, setIsFlight] = useState<boolean | null>(null);
    const [is_flight_0, setIsFlight_0] = useState<boolean | null>(null);
    const [has_assessment_codes, setHasAsessementCodes] = useState<boolean | null>(null);
    const has_project_code = localStorage.getItem(`${currentRole}_has_project_code`) || '';
    const [has_auth_level, setHasAuthLevel] = useState<boolean | null>(null);
    const [has_auth_level2, setHasAuthLevel_2] = useState<boolean | null>(null);
    const [loading, setLoading] = useState(true);
    const [loading2, setLoading2] = useState(false);
    const [loading3, setLoading3] = useState(false);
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
            const is_flight_0 = localStorage.getItem(`${currentRole}_is_flight`) == '0';
            const is_flight = localStorage.getItem(`${currentRole}_is_flight`) == '1';
            const has_auth_level = localStorage.getItem(`${currentRole}_has_auth_level`) === '1';
            const has_auth_level_2 = localStorage.getItem(`${currentRole}_has_auth_level`) === '0';
            const has_assessment_codes = localStorage.getItem(`${currentRole}_has_assessment_codes`) === '1';

            setHasAuthLevel(has_auth_level);
            setHasAuthLevel_2(has_auth_level_2);
            setIsFlight(is_flight);
            setIsFlight_0(is_flight_0);
            setHasAsessementCodes(has_assessment_codes);
        }
    }, [currentRole]);
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;
    const [reqerrors, setReqErrors] = useState<Partial<InputState>>({});
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
        control,
        clearErrors,
    } = useForm<InputState>();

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

        setFromCity(place.formatted_address || '');
    };
    const handleSelect2 = (field: string, place: google.maps.places.PlaceResult) => {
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

        setToCity(place.formatted_address || '');
    };
    const [hasSingleEmployee, setHasSingleEmployee] = useState<number | null>(null);

    useEffect(() => {
        const value = localStorage.getItem('has_single_employee') == '0';
        setHasSingleEmployee(value !== null ? Number(value) : null);
    }, []);

    const [inputValues, setInputValues] = useState({
        // spoc_comment: '',
        Return_DateTime: '',
        bookingReason: '',
        numberOfEmployees: '',
        employee: '',
        from_city: '',
        to_city: '',
        numberOfDays: '',
        departure_date: '',
        po_number_id: '',
        Preferred: '',
        class: '',
        boarding: '',
        assessment_city: '',
        assessment_code: '',
        card: '',
        Trip_Type: '',
        Flight_Type: '',
    });

    const [Return, setReturn] = useState(false);
    const [selectClass, setSelectClass] = useState('');
    // Function to handle input field change
    const handleSelectClass = (e: any) => {
        setSelectClass(e);
    };
    const handleInputChange = (fieldName: string, value: string) => {
        setInputValues((prevValues) => ({ ...prevValues, [fieldName]: value }));
        if (fieldName === 'Trip_Type') {
            if (value === 'Round Trip') {
                setReturn(true);
            } else {
                setReturn(false);
            }
        }
    };

    useEffect(() => {
        fetchCode();
    }, []);

    // Function to fetch codes
    const [codeoptions, setcodeOptions] = useState<codeOption[]>([]);
    const fetchCode = async () => {
        try {
            if (access_token && admin_id && user_type) {
                // const user_type = 'Spoc (online)';
                // const admin_id='admin_id';
                // const show_all_assessment_codes='1';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('user_type', user_type);
                formData.append('admin_id', admin_id);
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
    const handleCityChange = (selectedOption: SingleValue<AssessmentOption>, fieldName: string) => {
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
    //Contact Validation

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
        if (FromCity === ToCity) {
            Swal.fire({
                // icon: 'warning',
                title: 'Invalid Selection',
                text: 'From and To Airport cannot be the same. Please select different Airport.',
                confirmButtonText: 'OK',
                customClass: 'sweet-alerts',
            });
            return; // Stop execution if the locations are the same
        }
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
                // if (employee && (!employee.people_contact || employee.people_contact.trim() === '')) {
                //     newErrors[contactKey] = `Enter Contact Number `;
                //     valid = false;
                // }else if (employee && employee.people_contact && !/^\d{10}$/.test(employee.people_contact.trim())) {
                //     newErrors[contactKey] = `Contact Number must be exactly 10 digits`;
                //     valid = false;
                // }
                // if (employee && (!employee.age || employee.age.trim() === '')) {
                //     newErrors[ageKey] = `Enter Age for Employee`;
                //     valid = false;

                // } else if (employee && employee.age && (!/^\d+$/.test(employee.age.trim()) || parseInt(employee.age.trim()) < 1 || parseInt(employee.age.trim()) > 99)) {
                //     newErrors[ageKey] = `Age  must be a number between 1 and 99`;
                //     valid = false;
                // }
                // if (employee && (!employee.gender || employee.gender.trim() === '')) {
                //     newErrors[genderKey] = `Select Gender for Employee `;
                //     valid = false;
                // }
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

    const [buttonDisabled, setButtonDisabled] = useState(false); // State to manage button disabled state

    // Function to check booking availability
    async function checkBookingAvailability(departureDate: string, employeeIds: string[]): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/flights/isBookingAvailableCotrav`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: JSON.stringify({}),
            });

            const data = await response.json();

            if (data.success === 0) {
                // Show error message in a popup
                const confirmation = await Swal.fire({
                    title: 'Booking Error',
                    text: data.error || 'An error occurred during booking.',
                    icon: 'error',
                    showCancelButton: true,
                    confirmButtonColor: '#3085d6',
                    cancelButtonColor: '#d33',
                    confirmButtonText: 'Proceed Anyway',
                    cancelButtonText: 'Cancel Booking',
                });

                if (confirmation.isConfirmed) {
                    return true; // Proceed despite the error
                } else {
                    return false; // Cancel the booking
                }
            } else if (data.success === 1) {
                return true; // Booking is available
            } else {
                throw new Error('Unexpected response from the server.');
            }
        } catch (error) {
            console.error('Error checking booking availability:', error);
            Swal.fire({
                title: 'Error',
                text: 'Unable to check booking availability. Please try again later.',
                icon: 'error',
            });
            return false;
        }
    }

    const OnSubmit = async () => {
        // if (!validateForm(employeeDetails)) return false;
        try {
            setButtonDisabled(true); // Disable the button

            if (hasSingleEmployee === 0) {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    const send_sms = '1';
                    const send_email = '1';
                    const is_cotrav_taxivaxi = '1';
                    const user_type = 'Spoc (online)';
                    const formData = new URLSearchParams();
                    // if (FromCity === ToCity) {
                    //     Swal.fire({
                    //         // icon: 'warning',
                    //         title: 'Invalid Selection',
                    //         text: 'From and To Airport cannot be the same. Please select different Airport.',
                    //         confirmButtonText: 'OK',
                    //         customClass: 'sweet-alerts',
                    //     });
                    //     return; // Stop execution if the locations are the same
                    // }
                    const departureDate = inputValues.departure_date.split(' ')[0];
                    formData.append('access_token', access_token);
                    formData.append('has_single_employee', hasSingleEmployee.toString());
                    formData.append('admin_id', admin_id);
                    formData.append('user', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('from_city', FromCity);
                    formData.append('to_city', ToCity);
                    formData.append('departure_date', departureDate);
                    // formData.append('spoc_comment', inputValues.spoc_comment);
                    formData.append('preferred_flight', inputValues.Preferred);
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('trip_type', inputValues.Trip_Type);
                    formData.append('flight_type', inputValues.Flight_Type);
                    formData.append('seat_type', selectClass);
                    formData.append('return_date', inputValues.Return_DateTime);
                    formData.append('send_sms', send_sms);
                    formData.append('send_email', send_email);
                    formData.append('no_of_seats', numberOfEmployees.toString());
                    formData.append('is_cotrav_taxivaxi', is_cotrav_taxivaxi);
                                        formData.append('po_number_id', inputValues.po_number_id);

                    employeeDetails.forEach((emp, index) => {
                        if (emp) {
                            formData.append(`employee_id_${index + 1}`, (emp as Employee).id); // Assuming people_cid is the id
                            formData.append(`employee_name_${index + 1}`, (emp as Employee).people_name);
                            formData.append(`employee_contact_${index + 1}`, (emp as Employee).people_contact);
                            formData.append(`people_email_${index + 1}`, (emp as Employee).people_email);
                            formData.append(`gender_${index + 1}`, (emp as Employee).gender);
                            formData.append(`id_proof_type_${index + 1}`, (emp as Employee).id_proof_type);
                            formData.append(`id_proof_no_${index + 1}`, (emp as Employee).id_proof_no);
                        }
                    });
                    // console.log('Form Data:', formData.toString());
                    // console.log(inputValues.pickupDateTime);

                    const selectedEmployeeIds = employeeDetails
                        .filter((emp) => emp) // Filter out null/undefined employee objects
                        .map((emp) => (emp as Employee).id); // Extract employee IDs as array
                    const formDataForCheck = new URLSearchParams();
                    formDataForCheck.append('departure_date', departureDate);
                    formDataForCheck.append('employees', JSON.stringify(selectedEmployeeIds)); // Convert array to JSON format
                    // console.log(departureDate)
                    // Call the /flights/isBookingAvailableCotrav API
                    const responseCheck = await fetch(`${API_BASE_URL}/flights/isBookingAvailableCotrav`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formDataForCheck.toString(),
                    });

                    const checkData = await responseCheck.json();
                    // console.log(checkData.response)
                    if (checkData.success === '0') {
                        Swal.fire({
                            title: 'Booking Already Exists',
                            text: checkData.error,
                            icon: 'warning',
                            showCancelButton: true,
                            confirmButtonColor: '#008000',
                            cancelButtonColor: '#d33',
                            confirmButtonText: 'Yes, proceed',
                            cancelButtonText: 'No, cancel',
                            customClass: 'sweet-alerts',
                        }).then(async (confirmation) => {
                            if (confirmation.isConfirmed) {
                                // Proceed with booking
                                const confirmationBooking = await Swal.fire({
                                    title: 'Confirm Booking',
                                    html: '<span style="color: green;">Are you sure you want to add the flight booking?</span>',
                                    showCancelButton: true,
                                    confirmButtonColor: '#008000',
                                    cancelButtonColor: '#d33',
                                    cancelButtonText: 'No, cancel!',
                                    confirmButtonText: 'Yes, confirm!',
                                    customClass: 'sweet-alerts',
                                });

                                if (confirmationBooking.isConfirmed) {
                                    setLoading3(true);
                                    const response = await fetch(`${API_BASE_URL}/flights/addFlightBooking`, {
                                        method: 'POST',
                                        headers: {
                                            'Content-Type': 'application/x-www-form-urlencoded',
                                        },
                                        body: formData.toString(),
                                    });

                                    const data = await response.json();

                                    if (response.ok && data.success === '0') {
                                        setLoading3(false);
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
                                            navigate('/Spoc/Flight');
                                        }
                                    } else if (response.ok && data.success === '1') {
                                        setLoading3(false);
                                        const message = data.response.Message;
                                        navigate('/Spoc/Flight', { state: { message } });
                                    } else {
                                        setLoading3(false);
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
                                            navigate('/Spoc/Flight');
                                        }
                                    }
                                }
                            }
                        });
                    } else {
                        // If no existing booking, proceed with the regular booking flow
                        const confirmation = await Swal.fire({
                            title: 'Confirm Booking',
                            html: '<span style="color: green;">Are you sure you want to add the flight booking?</span>',
                            showCancelButton: true,
                            confirmButtonColor: '#008000',
                            cancelButtonColor: '#d33',
                            cancelButtonText: 'No, cancel!',
                            confirmButtonText: 'Yes, confirm!',
                            customClass: 'sweet-alerts',
                        });

                        if (confirmation.isConfirmed) {
                            setLoading3(true);
                            const response = await fetch(`${API_BASE_URL}/flights/addFlightBooking`, {
                                method: 'POST',
                                headers: {
                                    'Content-Type': 'application/x-www-form-urlencoded',
                                },
                                body: formData.toString(),
                            });

                            const data = await response.json();

                            if (response.ok && data.success === '0') {
                                setLoading3(false);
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
                                    navigate('/Spoc/Flight');
                                }
                            } else if (response.ok && data.success === '1') {
                                setLoading3(false);
                                const message = data.response.Message;
                                navigate('/Spoc/Flight', { state: { message } });
                            } else {
                                setLoading3(false);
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
                                    navigate('/Spoc/Flight');
                                }
                            }
                        }
                    }
                }
            }
            if (hasSingleEmployee === 1) {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    // console.log(access_token);
                    // const token ='f1f3402b6adbcf051f458ade9733abbd';

                    // const user_type  ='userRole';
                    const send_sms = '1';
                    const send_email = '1';
                    const is_cotrav_taxivaxi = '1';
                    const user_type = 'Spoc (online)';
                    const formData = new URLSearchParams();

                    const departureDate = inputValues.departure_date.split(' ')[0];
                    formData.append('access_token', access_token);
                    formData.append('has_single_employee', hasSingleEmployee.toString());
                    formData.append('admin_id', admin_id);
                    formData.append('user', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('from_city', FromCity);
                    formData.append('to_city', ToCity);
                    formData.append('departure_date', departureDate);
                    // formData.append('spoc_comment', inputValues.spoc_comment);
                    formData.append('preferred_flight', inputValues.Preferred);
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('trip_type', inputValues.Trip_Type);
                    formData.append('flight_type', inputValues.Flight_Type);
                    formData.append('seat_type', selectClass);
                    formData.append('return_date', inputValues.Return_DateTime);
                    formData.append('send_sms', send_sms);
                    formData.append('send_email', send_email);
                    formData.append('no_of_seats', numberOfEmployees.toString());
                    formData.append('is_cotrav_taxivaxi', is_cotrav_taxivaxi);
                                        formData.append('po_number_id', inputValues.po_number_id);

                    // console.log(formData.toString());
                    const selectedEmployeeIds = employeeDetails
                        .filter((emp) => emp) // Filter out null/undefined employee objects
                        .map((emp) => (emp as Employee).id); // Extract employee IDs as array

                    const formDataForCheck = new URLSearchParams();
                    formDataForCheck.append('departure_date', departureDate);
                    formDataForCheck.append('employees', JSON.stringify(selectedEmployeeIds)); // Convert array to JSON format

                    // Call the /flights/isBookingAvailableCotrav API
                    const responseCheck = await fetch(`${API_BASE_URL}/flights/isBookingAvailableCotrav`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formDataForCheck.toString(),
                    });

                    const checkData = await responseCheck.json();
                    // console.log(checkData)
                    if (checkData.success === '0') {
                        Swal.fire({
                            title: 'Booking Already Exists',
                            text: checkData.error,
                            icon: 'warning',
                            showCancelButton: true,
                            confirmButtonColor: '#008000',
                            cancelButtonColor: '#d33',
                            confirmButtonText: 'Yes, proceed',
                            cancelButtonText: 'No, cancel',
                            customClass: 'sweet-alerts',
                        }).then(async (confirmation) => {
                            if (confirmation.isConfirmed) {
                                // Proceed with booking
                                const confirmationBooking = await Swal.fire({
                                    title: 'Confirm Booking',
                                    html: '<span style="color: green;">Are you sure you want to add the flight booking?</span>',
                                    showCancelButton: true,
                                    confirmButtonColor: '#008000',
                                    cancelButtonColor: '#d33',
                                    cancelButtonText: 'No, cancel!',
                                    confirmButtonText: 'Yes, confirm!',
                                    customClass: 'sweet-alerts',
                                });

                                if (confirmationBooking.isConfirmed) {
                                    setLoading3(true);
                                    const response = await fetch(`${API_BASE_URL}/flights/addFlightBooking`, {
                                        method: 'POST',
                                        headers: {
                                            'Content-Type': 'application/x-www-form-urlencoded',
                                        },
                                        body: formData.toString(),
                                    });

                                    const data = await response.json();

                                    if (response.ok && data.success === '0') {
                                        setLoading3(false);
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
                                            navigate('/Spoc/Flight');
                                        }
                                    } else if (response.ok && data.success === '1') {
                                        setLoading3(false);
                                        const message = data.response.Message;
                                        navigate('/Spoc/Flight', { state: { message } });
                                    } else {
                                        setLoading3(false);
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
                                            navigate('/Spoc/Flight');
                                        }
                                    }
                                }
                            }
                        });
                    } else {
                        // If no existing booking, proceed with the regular booking flow
                        const confirmation = await Swal.fire({
                            title: 'Confirm Booking',
                            html: '<span style="color: green;">Are you sure you want to add the flight booking?</span>',
                            showCancelButton: true,
                            confirmButtonColor: '#008000',
                            cancelButtonColor: '#d33',
                            cancelButtonText: 'No, cancel!',
                            confirmButtonText: 'Yes, confirm!',
                            customClass: 'sweet-alerts',
                        });

                        if (confirmation.isConfirmed) {
                            setLoading3(true);
                            const response = await fetch(`${API_BASE_URL}/flights/addFlightBooking`, {
                                method: 'POST',
                                headers: {
                                    'Content-Type': 'application/x-www-form-urlencoded',
                                },
                                body: formData.toString(),
                            });

                            const data = await response.json();

                            if (response.ok && data.success === '0') {
                                setLoading3(false);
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
                                    navigate('/Spoc/Flight');
                                }
                            } else if (response.ok && data.success === '1') {
                                setLoading3(false);
                                const message = data.response.Message;
                                navigate('/Spoc/Flight', { state: { message } });
                            } else {
                                setLoading3(false);
                                // const message2 = data.error;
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
                                    navigate('/Spoc/Flight');
                                }
                            }
                        }
                    } //   console.log(data);
                }
            }
        } catch (error) {
            // console.error('Error adding booking:', error);
        } finally {
            setButtonDisabled(false); // Re-enable the button once the action is complete
        }
    };

    useEffect(() => {
        fetchStation();
    }, []);
    const [rowAirport, setRowAirport] = useState<Airport[]>([]);
    const [allAirports, setAllAirports] = useState<any[]>([]); // Store all the fetched airport data
    const [Stationoption, setStationOptions] = useState<StationOption[]>([]);
    const fetchStation = async () => {
        try {
            if (allAirports.length === 0 && access_token) {
                setLoading(true); // Set loading state to true while fetching data
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/flights/getAllAirports`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const data = await response.json();

                // Check for expected data structure
                const airportData = data.response || []; // Assuming response contains airport data
                const formattedOptions: StationOption[] = airportData.map((station: any) => ({
                    key: station.id,
                    value: `${station.airport_municipality} - ${station.airport_name} (${station.airport_iata_code})`,
                    label: `${station.airport_municipality} - ${station.airport_name} (${station.airport_iata_code})`,
                    isoCountry: station.airport_iso_country, // Include ISO country
                }));

                setRowAirport(airportData); // Set the array of airport data
                setStationOptions(formattedOptions); // Set formatted options
                setAllAirports(airportData); // Store all airport data
                setLoading(false);
            }
        } catch (error) {
            console.error('Error fetching airports:', error);
            setLoading(false);
        }
    };

    // console.log(rowAirport);

    const handleFromStationChange = (selectedOption: SingleValue<StationOption>, fieldName: string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, from_city: selectedOption.value });
        } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, from_city: '' });
        }
    };
    const handleToStationChange = (selectedOption: SingleValue<codeOption>, fieldName: string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, to_city: selectedOption.value });
        } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, to_city: '' });
        }
    };
    const [fromCityIsoCountry, setFromCityIsoCountry] = useState(''); // Add this state for ISO country
    const [ToCityIsoCountry, setToCityIsoCountry] = useState(''); // Add this state for ISO country

    const SortAirport = (searchQuery: string, setFromCity: (value: string) => void) => {
        const autocompleteList = document.getElementById('autocomplete-list');
        const searchInput = document.getElementById('searchInput');

        if (!autocompleteList || !searchInput) {
            console.error('Autocomplete list or search input element not found');
            return;
        }

        // Clear previous autocomplete results
        autocompleteList.innerHTML = '';
        const query = String(searchQuery).trim();

        // Hide the autocomplete list if the query is empty
        if (!query) {
            autocompleteList.style.display = 'none'; // Hide the dropdown
            return;
        }

        // Ensure rowAirport is defined and is an array
        if (!Array.isArray(rowAirport) || rowAirport.length === 0) {
            console.error('rowAirport is not an array or is undefined:', rowAirport);
            return;
        }

        // Filter the airport data based on the search query
        const filteredData = rowAirport.filter(
            (airport: Airport) => airport.airport_municipality?.toLowerCase().includes(query.toLowerCase()) || airport.airport_iata_code?.toLowerCase().includes(query.toLowerCase())
        );

        // Handle no matching results
        if (filteredData.length === 0) {
            const noResultDiv = document.createElement('div');
            noResultDiv.textContent = 'No results found';
            autocompleteList.appendChild(noResultDiv);
            autocompleteList.style.display = 'block'; // Show the list for "no results"
            return;
        }

        // Populate the dropdown with filtered data
        filteredData.forEach((airport: any) => {
            const optionDiv = document.createElement('div');
            optionDiv.textContent = `${airport.airport_municipality} - ${airport.airport_name} (${airport.airport_iata_code})`;

            // Add click event to select the option
            optionDiv.addEventListener('click', () => {
                const selectedText = optionDiv.textContent || '';
                const selectedIsoCountry = airport.airport_iso_country; // Capture the airport_iso_country

                (searchInput as HTMLInputElement).value = selectedText; // Set input value
                setFromCity(selectedText); // Update state with the selected airport
                setFromCityIsoCountry(selectedIsoCountry); // Update state with the selected airport's ISO country

                autocompleteList.innerHTML = ''; // Clear the list after selection
                autocompleteList.style.display = 'none'; // Hide the dropdown
            });

            autocompleteList.appendChild(optionDiv); // Add the option to the list
        });

        autocompleteList.style.display = 'block'; // Show the list if there are results
    };

    const SortAirport2 = (searchQuery: string, setToCity: (value: string) => void) => {
        const autocompleteList = document.getElementById('autocomplete-list2');
        const searchInput = document.getElementById('searchInput2');

        if (!autocompleteList || !searchInput) {
            console.error('Autocomplete list or search input element not found');
            return;
        }

        // Clear previous autocomplete results
        autocompleteList.innerHTML = '';
        const query = String(searchQuery).trim();

        // Hide the autocomplete list if the query is empty
        if (!query) {
            autocompleteList.style.display = 'none'; // Hide the dropdown
            return;
        }

        // Ensure rowAirport is defined and is an array
        if (!Array.isArray(rowAirport) || rowAirport.length === 0) {
            console.error('rowAirport is not an array or is undefined:', rowAirport);
            return;
        }

        // Filter the airport data based on the search query
        const filteredData = rowAirport.filter(
            (airport: Airport) => airport.airport_municipality?.toLowerCase().includes(query.toLowerCase()) || airport.airport_iata_code?.toLowerCase().includes(query.toLowerCase())
        );

        // Handle no matching results
        if (filteredData.length === 0) {
            const noResultDiv = document.createElement('div');
            noResultDiv.textContent = 'No results found';
            autocompleteList.appendChild(noResultDiv);
            autocompleteList.style.display = 'block'; // Show the list for "no results"
            return;
        }

        // Populate the dropdown with filtered data
        filteredData.forEach((airport: any) => {
            const optionDiv = document.createElement('div');
            optionDiv.textContent = `${airport.airport_municipality} - ${airport.airport_name} (${airport.airport_iata_code})`;

            // Add click event to select the option
            optionDiv.addEventListener('click', () => {
                const selectedText = optionDiv.textContent || '';
                const selectedIsoCountry = airport.airport_iso_country; // Capture the airport_iso_country

                (searchInput as HTMLInputElement).value = selectedText; // Set input value
                setToCity(selectedText); // Update state with the selected airport
                setToCityIsoCountry(selectedIsoCountry); // Update state with the selected airport's ISO country

                autocompleteList.innerHTML = ''; // Clear the list after selection
                autocompleteList.style.display = 'none'; // Hide the dropdown
            });

            autocompleteList.appendChild(optionDiv); // Add the option to the list
        });

        autocompleteList.style.display = 'block'; // Show the list if there are results
    };
    useEffect(() => {
        if (fromCityIsoCountry && ToCityIsoCountry) {
            const flightType = fromCityIsoCountry === 'IN' && ToCityIsoCountry === 'IN' ? 'Domestic' : 'International';
            setInputValues((prevValues) => ({
                ...prevValues,
                Flight_Type: flightType,
            }));
        } else {
            setInputValues((prevValues) => ({
                ...prevValues,
                Flight_Type: 'Select Flight Type', // Show placeholder when no city is selected
            }));
        }
    }, [fromCityIsoCountry, ToCityIsoCountry]);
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

    const getCurrentDateTime = () => {
        return new Date().toISOString(); // Assuming you want the current date and time in ISO format
    };

    const onDateChange = (dates: any, dateStr: any, instance: any, field: any) => {
        if (dates.length) {
            const date = dates[0];
            const now = new Date();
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
            handleInputChange('departure_date', formattedDate);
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
    // const onDateChange = (dates: any, dateStr: any, instance: any, field: any) => {
    //     if (dates.length) {
    //         const date = dates[0];
    //         const now = new Date();

    //         // Calculate the time 6 hours from now
    //         const sixHoursLater = new Date(now.getTime() + 6 * 60 * 60 * 1000);

    //         // Check if 6 hours from now crosses midnight
    //         const crossesMidnight = sixHoursLater.getDate() !== now.getDate();

    //         // If it crosses midnight, disable the current date
    //         if (crossesMidnight) {
    //             const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    //             if (date.getTime() === today.getTime()) {
    //                 // If the selected date is today, prevent it
    //                 instance.clear(); // Clear the date selection
    //                 alert("You cannot select today's date as the time exceeds midnight.");
    //                 return;
    //             }
    //         }

    //         const isToday =
    //             date.getDate() === now.getDate() &&
    //             date.getMonth() === now.getMonth() &&
    //             date.getFullYear() === now.getFullYear();

    //         // Round minutes to the nearest 5
    //         const roundMinutes = (minutes: number) => {
    //             return Math.ceil(minutes / 5) * 5;
    //         };

    //         if (isToday) {
    //             const minTime = new Date(now.getTime() + 6 * 60 * 60 * 1000); // 6 hours from now
    //             let roundedMinutes = roundMinutes(minTime.getMinutes());

    //             // If rounded minutes are 60, increment the hour
    //             if (roundedMinutes === 60) {
    //                 minTime.setHours(minTime.getHours() + 1);
    //                 roundedMinutes = 0;
    //             }

    //             minTime.setMinutes(roundedMinutes);
    //             const minTimeString = `${minTime.getHours()}:${minTime
    //                 .getMinutes()
    //                 .toString()
    //                 .padStart(2, '0')}`;

    //             if (date.getTime() < minTime.getTime()) {
    //                 date.setHours(minTime.getHours());
    //                 date.setMinutes(minTime.getMinutes());
    //                 instance.setDate(date, false); // Update date without triggering onChange
    //             }
    //             instance.set('minTime', minTimeString);
    //         } else {
    //             instance.set('minTime', '00:00');
    //         }

    //         // Round the selected date's minutes to the nearest 5
    //         let selectedMinutes = roundMinutes(date.getMinutes());

    //         // If selected minutes are 60, increment the hour
    //         if (selectedMinutes === 60) {
    //             date.setHours(date.getHours() + 1);
    //             selectedMinutes = 0;
    //         }

    //         date.setMinutes(selectedMinutes);

    //         const formattedDate = formatDate(date);
    //         handleInputChange('departure_date', formattedDate);
    //         field.onChange(formattedDate); // Call field.onChange with the formatted date
    //     }
    // };
    const [minDateTo, setMinDateTo] = useState<any | null>(null);

    useEffect(() => {
        if (inputValues.departure_date) {
            const minDate = formatDateTime(inputValues.departure_date);
            // Set the minDate to the same day as pickup_time_from
            // minDate.setHours(0, 0, 0, 0);
            setMinDateTo(minDate);
            // console.log(minDate)
        } else {
            setMinDateTo(null); // No min date if pickup_time_from is not set
        }
    }, [inputValues.departure_date]);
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
    function formatDate2(date: string | Date): string {
        const options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short', year: 'numeric' };
        return new Date(date).toLocaleDateString('en-GB', options);
    }

    const [Departuredate, setdeparturedate] = useState('');

    const handleClear = () => {
        setModal1(false);
    };
    const preview = () => {
        if (!validateForm(employeeDetails)) {
            return false;
        } else {
            const departureDate = inputValues.departure_date.split(' ')[0];
            setdeparturedate(departureDate);
            setModal1(true);
        }
    };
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
    
            setReqErrors((prev) => ({
                ...prev,
                [name]: '',
            }));
        };
    
    return (
        <div>
            {loading3 && (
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
                                                            <td className="mb-2 mr-2 preview text-xs title">Trip Type</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{inputValues.Trip_Type}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Selected Class</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{selectClass}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">From City</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{FromCity}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">To City</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{ToCity}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Flight Type</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{inputValues.Flight_Type}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Departure Date</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{formatDate2(Departuredate)}</td>
                                                        </tr>
                                                        {Return && (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title">Return Date</td>
                                                                <td className="mb-2 mr-2 preview text-xs">{formatDate2(inputValues.Return_DateTime)}</td>
                                                            </tr>
                                                        )}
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
                                                         {admin_id === '89' && inputValues.po_number_id && (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title">PO Number</td>
                                                                <td className="mb-2 mr-2 preview text-xs">
                                                                    {inputValues.po_number_id}
                                                                </td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Preferred Flight / Time</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{inputValues.Preferred}</td>
                                                        </tr>
                                                        {/* <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Comment</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{inputValues.spoc_comment}</td>
                                                        </tr> */}
                                                        {admin_id == '13' ? (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title">Remark</td>
                                                                <td className="mb-2 mr-2 preview text-xs">{inputValues.bookingReason}</td>
                                                            </tr>
                                                        ) : (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title">Booking Reason</td>
                                                                <td className="mb-2 mr-2 preview text-xs">{inputValues.bookingReason}</td>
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
                {loading ? ( // Display loader if loading state is true
                    <div className="loader custom-loader item-center justify-center">
                        <IconLoader className="w-full h-12 animate-[spin_2s_linear_infinite] inline-block align-middle ltr:ml-2 rtl:mr-2 shrink-0" />
                    </div>
                ) : (
                    <>
                        <h5 className="heading_text font-bold dark:text-white-light ml-2 text-center">Add Flight Booking</h5>

                        <form className="md:space-y-2 md:p-5 center " onSubmit={handleSubmit(preview)}>
                            <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                                <div className="lg:grid-rows-6">
                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Trip Type<span className="text-red-500">*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <select
                                                id="Trip_Type"
                                                className="form-select text-white-dark"
                                                {...register('Trip_Type', { required: 'Select the Trip type' })}
                                                onChange={(e) => {
                                                    handleInputChange('Trip_Type', e.target.value);
                                                    clearErrors('Trip_Type');
                                                }}
                                            // onBlur={() => handleInputBlur('Trip_Type')}
                                            // required
                                            >
                                                <option value="">--Select--</option>
                                                <option value="One Way">One Way</option>
                                                <option value="Round Trip">Round Trip</option>
                                            </select>
                                            {errors.Trip_Type && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.Trip_Type.message)}</p>}
                                        </div>
                                    </div>
                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Select Class<span className="text-red-500">*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <select
                                                id="class"
                                                className="form-select text-white-dark"
                                                {...register('class', { required: 'Select the Class' })}
                                                onChange={(e) => {
                                                    handleSelectClass(e.target.value);
                                                    clearErrors('class');
                                                }}
                                            >
                                                <option value="">--Select--</option>
                                                <option value="Economy">Economy</option>
                                                <option value="Premium Economy">Premium Economy</option>
                                                <option value="Business">Business</option>
                                            </select>
                                            {errors.class && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.class.message)}</p>}
                                        </div>
                                    </div>
                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            From City<span className="text-red-500">*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <div className="autocomplete-container" style={{ position: 'relative' }}>
                                                <input
                                                    type="text"
                                                    id="searchInput"
                                                    // value={FromCity} // Set the input's value to the state
                                                    placeholder="Enter City"
                                                    className="form-input "
                                                    // onKeyUp={SortAirport}
                                                    onKeyUp={(e) => SortAirport((e.target as HTMLInputElement).value, setFromCity)}
                                                    {...register('from_city', { required: 'Enter From City' })}
                                                    onChange={(e) => {
                                                        handleInputChange('from_city', e.target.value);
                                                        clearErrors('from_city');
                                                    }}
                                                    autoComplete="off"
                                                />

                                                <div id="autocomplete-list" className="autocomplete-items"></div>
                                            </div>

                                            {/* <Controller
                                            name="from_city"
                                            control={control}
                                            rules={{ required: 'Select the Station' }}
                                            render={({ field }) => (
                                                <Select
                                                    id="from_city"
                                                    className="Select text-white-dark"
                                                    value={Stationoption.find(option => option.value === inputValues.from_city)}
                                                    onChange={(selectedOption) => {
                                                        handleFromStationChange(selectedOption, 'from_city');
                                                        field.onChange(selectedOption);
                                                        clearErrors('from_city');
                                                    } }
                                                    onFocus={fetchStation} // Fetch station options when the field is focused
                                                    options={Stationoption} // Use the fetched and formatted station options
                                                    isClearable
                                                    placeholder="--Select--"
                                                    classNamePrefix="select"
                                                    styles={selectStyles} />
                                            )} /> */}

                                            {errors.from_city && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.from_city.message)}</p>}
                                        </div>
                                    </div>

                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            To City<span className="text-red-500">*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <div className="autocomplete-container" style={{ position: 'relative' }}>
                                                <input
                                                    type="text"
                                                    id="searchInput2"
                                                    // value={FromCity} // Set the input's value to the state
                                                    placeholder="Enter City"
                                                    className="form-input "
                                                    {...register('to_city', { required: 'Enter To City' })}
                                                    onChange={(e) => {
                                                        handleInputChange('to_city', e.target.value);
                                                        clearErrors('to_city');
                                                    }}
                                                    autoComplete="off"
                                                    onKeyUp={(e) => SortAirport2((e.target as HTMLInputElement).value, setToCity)}
                                                // onBlur={handleCity()}
                                                />

                                                <div id="autocomplete-list2" className="autocomplete-items"></div>
                                            </div>
                                            {/* <Controller
                                            name="to_city"
                                            control={control}
                                            rules={{ required: 'Select the Station' }}
                                            render={({ field }) => (
                                                <Select
                                                    id="to_city"
                                                    className="Select text-white-dark"
                                                    value={Stationoption.find((option) => option.value === inputValues.to_city)}
                                                    onChange={(selectedOption) => {
                                                        handleToStationChange(selectedOption, 'to_city'), field.onChange(selectedOption);
                                                        clearErrors('to_city');
                                                    }}
                                                    options={Stationoption}
                                                    isClearable
                                                    placeholder="--Select--"
                                                    classNamePrefix="select"
                                                    styles={selectStyles}
                                                />
                                            )}
                                        /> */}
                                            {errors.to_city && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.to_city.message)}</p>}
                                            {/* <div className="error test2 text-danger">{errors.to_city}</div> */}
                                        </div>
                                    </div>
                                    {has_assessment_codes && (
                                        <div className="flex flex-row items-center w-full gap-4 mt-5">
                                            <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                Assessment City<span className="text-red-500">*</span>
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
                                                            onChange={(selectedOption: any) => {
                                                                handleCityChange(selectedOption, 'assessment_city');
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
                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Flight Type
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <input type="text" id="Flight_Type" className="form-input text-white-dark" value={inputValues.Flight_Type} readOnly />
                                            {/* <option value="">--Select--</option>
                                            {fromCityIsoCountry === 'IN' && ToCityIsoCountry === 'IN' ? (
                                                <option value="Domestic">Domestic</option>
                                            ) : (
                                                <option value="International">International</option>
                                            )}
                                        </select>
                                        {errors.Flight_Type && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.Flight_Type.message)}</p>} */}
                                        </div>
                                    </div>

                                    {hasSingleEmployee === 0 && (
                                        <div className="flex flex-row items-center w-full gap-4 mt-5">
                                            <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                Number Of Employee<span className="text-red-500">*</span>
                                            </label>
                                            <div className="sm:flex-row flex-col center w-full">
                                                <select id="ctnSelect1" className="form-select text-white-dark" onChange={(e) => handleNumberOfEmployeesChange(e.target.value)}>
                                                    {Array.from({ length: Math.min(employee.length, 9) }, (_, index) => (
                                                        <option key={index + 1} value={index + 1}>
                                                            {index + 1}
                                                        </option>
                                                    ))}
                                                </select>
                                                {/* <input type="number" placeholder="1" step="1" min="1"  className="form-input" max={Math.min(employee.length, 9)}   
                                            value={numberOfEmployees}
                                            onChange={(e) => {
                                              const value = Math.max(1, Math.min(Math.min(employee.length, 9), Number(e.target.value)));
                                              handleNumberOfEmployeesChange(value);
                                            }}/> */}

                                                {/* <div className="flex">
                                                <button
                                                    type="button"
                                                    className=" button_color text-white flex justify-center items-center px-9 font-semibold border border-r-0 "
                                                    onClick={() => {
                                                        const newValue = value2 > 1 ? value2 - 1 : 1;
                                                        setValue2(newValue);
                                                        handleNumberOfEmployeesChange(newValue); // Trigger the handler
                                                    }}
                                                >
                                                    <IconMinus className="w-5 h-5" />
                                                </button>
                                                <input type="number" placeholder="5" step="5" min="0" max={Math.min(employee.length, 9)} readOnly className="form-selection rounded-none text-center" value={value2} />
                                                <button
                                                    type="button"
                                                    className="button_color text-white flex justify-center items-center  px-9 font-semibold border border-l-0 "
                                                    onClick={() => {
                                                        const maxEmployees = Math.min(employee.length, 9);
                                                        const newValue = value2 < maxEmployees ? value2 + 1 : maxEmployees;
                                                        setValue2(newValue);
                                                        handleNumberOfEmployeesChange(newValue); // Trigger the handler
                                                    }}
                                                >
                                                    <IconPlus />
                                                </button>
                                            </div> */}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="lg:grid-rows-6">
                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Departure Date<span className="text-red-500">*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <Controller
                                                name="departure_date"
                                                control={control}
                                                defaultValue="" // Default value
                                                rules={{ required: 'Choose the Pickup Date' }}
                                                render={({ field }) => {
                                                    const { onChange, onBlur, name, ref, value } = field;

                                                    return (
                                                        <Flatpickr
                                                            options={{
                                                                // enableTime: true,
                                                                dateFormat: 'd-m-Y', // Use DD-MM-YYYY format
                                                                // time_24hr: true, // Use 24-hour format
                                                                position: isRtl ? 'auto right' : 'auto left',
                                                                minDate: getCurrentDateTime(),
                                                                onReady: (selectedDates, dateStr, instance) => setupDatePicker(instance),
                                                                onChange: (dates, dateStr, instance) => onDateChange(dates, dateStr, instance, field),
                                                            }}
                                                            value={value || inputValues.departure_date} // Set value once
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
                                            {errors.departure_date && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.departure_date.message)}</p>}
                                        </div>
                                    </div>
                                    {Return && (
                                        <div className="flex flex-row items-center w-full gap-4 mt-5">
                                            <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                Return Date<span className="text-red-500">*</span>
                                            </label>
                                            <div className="sm:flex-row flex-col center w-full">
                                                <Controller
                                                    name="Return_DateTime"
                                                    control={control}
                                                    defaultValue=""
                                                    rules={{ required: 'Choose the Pickup Date' }}
                                                    render={({ field }) => (
                                                        <Flatpickr
                                                            // data-enable-time
                                                            options={{
                                                                // enableTime: true,
                                                                dateFormat: 'd-m-Y', // Update date format to DD-MM-YYYY
                                                                // time_24hr: true, // Use 24-hour format
                                                                position: isRtl ? 'auto right' : 'auto left',
                                                                minDate: minDateTo,
                                                            }}
                                                            value={inputValues.Return_DateTime ? new Date(inputValues.Return_DateTime) : undefined}
                                                            placeholder="DD-MM-YYYY"
                                                            className="form-input"
                                                            onChange={(dates2) => {
                                                                if (dates2.length) {
                                                                    const selectedDate2 = formatDate(dates2[0]);
                                                                    handleInputChange('Return_DateTime', selectedDate2);
                                                                    field.onChange(selectedDate2);
                                                                }
                                                            }}
                                                        />
                                                    )}
                                                />
                                                {errors.Return_DateTime && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.Return_DateTime.message)}</p>}
                                            </div>
                                        </div>
                                    )}
                                    {/* <div className="flex flex-row items-center w-full gap-4 mt-5">
                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                        Comment<span className='text-red-500'>*</span>
                                    </label>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <textarea
                                            id="spoc_comment"
                                            placeholder="Enter Preferred Flight Time"
                                            className="textarea"
                                            value={inputValues.spoc_comment}
                                            {...register('spoc_comment', { required: 'Enter your Opinion' })}
                                            onChange={(e) => {
                                                // const value = e.target.value;
                                                // Only allow alphabets and numbers (alphanumeric characters)
                                                // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                handleInputChange('spoc_comment', e.target.value);
                                                clearErrors('spoc_comment');
                                            }}
                                        // onBlur={() => handleInputBlur('spoc_comment')}
                                        />
                                        {errors.spoc_comment && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.spoc_comment.message)}</p>}
                                    </div>
                                </div> */}
                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Preferred Flight / Time<span className="text-red-500">*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <input
                                                id="Preferred"
                                                type="text"
                                                placeholder="Preferred Flight"
                                                className="textarea"
                                                value={inputValues.Preferred}
                                                {...register('Preferred', { required: 'Enter the Preferred Flight' })}
                                                onChange={(e) => {
                                                    // const value = e.target.value;
                                                    // Only allow alphabets and numbers (alphanumeric characters)
                                                    // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                    handleInputChange('Preferred', e.target.value);
                                                    clearErrors('Preferred');
                                                }}
                                                autoComplete="off"
                                            // onBlur={() => handleInputBlur('Preferred')}
                                            />
                                            {errors.Preferred && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.Preferred.message)}</p>}
                                            {/* <div className="error test2 text-danger">{errors.Preferred}</div> */}
                                        </div>
                                    </div>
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
                                                        // Only allow alphabets and numbers (alphanumeric characters)
                                                        // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                        handleInputChange('bookingReason', e.target.value);
                                                        clearErrors('bookingReason');
                                                    }}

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
                                                        // Only allow alphabets and numbers (alphanumeric characters)
                                                        // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                        handleInputChange('bookingReason', e.target.value);
                                                        clearErrors('bookingReason');
                                                    }}

                                                // onBlur={() => handleInputBlur('bookingReason')}
                                                />

                                                {errors.bookingReason && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.bookingReason.message)}</p>}
                                            </div>
                                        </div>
                                    )}
                                    {has_assessment_codes ? (
                                        <div className="flex flex-row items-center w-full gap-4 mt-5">
                                            <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                Assessment Code <span className="text-red-500">*</span>
                                            </label>
                                            <div className="sm:flex-row flex-col center w-full">
                                                <Controller
                                                    name="assessment_code"
                                                    control={control}
                                                    rules={{ required: 'Select the Assessment Code' }}
                                                    render={({ field }) => (
                                                        <Select
                                                            id="assessment_code"
                                                            className="Select input text-white-dark"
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
                                    ) : has_project_code == '1' ? (
                                        <div className="flex flex-row items-center w-full gap-4 mt-5">
                                            <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                Project Code <span className="text-red-500">*</span>
                                            </label>
                                            <div className="sm:flex-row flex-col center w-full">
                                                <Controller
                                                    name="assessment_code"
                                                    control={control}
                                                    rules={{ required: 'Select the Project Code' }}
                                                    render={({ field }) => (
                                                        <Select
                                                            id="assessment_code"
                                                            className="Select input text-white-dark"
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

                            <hr />
                            <br />
                            {hasSingleEmployee === 0 && numberOfEmployees > 0 && (
                                <>
                                    <div>
                                        <h5 className="heading_text font-bold dark:text-white-light ml-2 text-center">Employee Details</h5>
                                    </div>
                                    <br />
                                    <div className="grid lg:grid-cols-1 p-2 Add_form space-y-2 ">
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
                                                                        : null
                                                                }
                                                                onChange={(selectedOption: any) => {
                                                                    handleEvent(index, selectedOption?.value || null);
                                                                    clearAllErrors(index);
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
                                                            <label>Contact No</label>
                                                            <input
                                                                id={`contact_number${index + 1}`}
                                                                type="text"
                                                                placeholder="Contact Number"
                                                                className="form-input text-white-dark"
                                                                style={{ color: 'grey' }}
                                                                value={(employeeDetails[index] as Employee)?.people_contact || 'NA'}
                                                                // {...register(`employeeDetails[${index}].people_contact`, { required: 'Enter the Contact No.', })}
                                                                onChange={(e) => {
                                                                    handleChange(index, 'people_contact', e.target.value);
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
                                                                placeholder="Age Of Passenger"
                                                                className="form-input text-white-dark"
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
                            {is_flight_0 && <h6 className="red-text text-center">You do not have access to request Flight Booking.</h6>}

                            {has_auth_level && is_flight && (
                                <div className="flex justify-center">
                                    <div>
                                        <button type="submit" className="btn btn-primary mr-2 button_color" disabled={buttonDisabled}>
                                            Send For Approval And Book
                                        </button>
                                    </div>
                                </div>
                            )}
                            {has_auth_level2 && is_flight && (
                                <div className="flex justify-center">
                                    <div>
                                        <button type="submit" className="btn btn-primary mr-2 button_color" disabled={buttonDisabled}>
                                            Book Now
                                        </button>
                                    </div>
                                </div>
                            )}
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default AddTaxiBookings;
