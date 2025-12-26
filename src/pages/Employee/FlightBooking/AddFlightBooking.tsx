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
import IconX from '../../../components/Icon/IconX';

// import { Form, Input, useFormState } from 'informed';
interface FlyerDetail {
    airline_name: string;
    loyalty_number: string;
    frequent_flyer_no: string;
    people_name: string;
}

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
interface StationOption {
    value: string;
    label: string;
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
interface Airport {
    airport_municipality: string;
    airport_name: string;
    airport_iata_code: string;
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
interface AssessmentOption {
    value: string;
    label: string;
}
interface codeOption {
    value: string;
    label: string;
}
interface budget {
    hotel_eligibility_meal: string;
    hotel_eligibility_tier: string;
    flight_eligibility: string;
    taxi_eligibility: string;
    train_eligibility: string;
    bus_eligibilty: string;
    taxi_budget: string;
    bus_budget: string;
    flight_budget: string;
    hotel_budget: string;
    train_budget: string;
    taxi_city_names: string;
    hotel_categories: string;
    hotel_city_names: string;
    train_support_email: string;
    bus_support_email: string;
    cab_support_email: string;
    flight_support_email: string;
    hotel_support_email: string;
    band_remark: string;
}

const AddTaxiBookings: React.FC = () => {
    useAuth();
    const [numberOfEmployees, setNumberOfEmployees] = useState(1);
    const navigate = useNavigate();
    // const formState = useFormState();
    const access_token = localStorage.getItem('employee_access_token');
    const admin_id = localStorage.getItem('employee_admin_id') || '';
    const Employee_admin_id = localStorage.getItem('employee_admin_id') == '1';
    const subgroup_id = localStorage.getItem('employee_subgroup_id');
    const group_id = localStorage.getItem('employee_group_id');
    const has_assessment_codes = localStorage.getItem('employee_has_assessment_codes') == '1';
    const has_project_code = localStorage.getItem('employee_has_project_code') || '';
    const user_type = localStorage.getItem('userRole');
    const [code, setCode] = useState<Assessment[]>([]);
    const [asseCity, setAsseCity] = useState<Assessment_city[]>([]);
    const [employee, setEmployee] = useState<Employee[]>([]);
    // console.log(group_id);
    type EmployeeDetailsField = `employeeDetails.${number}.${keyof Employee}`;
    const [FromCity, setFromCity] = useState<string>('');
    const [ToCity, setToCity] = useState<string>('');
    const currentRole = localStorage.getItem('currentRole');
    const [is_flight, setIsFlight] = useState<boolean | null>(null);
    const [is_flight_0, setIsFlight_0] = useState<boolean | null>(null);
    const has_auth_level = localStorage.getItem('employee_has_auth_level');

    const [loading, setLoading] = useState(true);
    const employee_mail = localStorage.getItem('userEmail') || '';
    const employee_id = localStorage.getItem(`${currentRole}_userID`) || '';
    const userName = localStorage.getItem(`${currentRole}_userName`) || '';
    const employee_contact = localStorage.getItem(`contact`) || '';
    const Gender = localStorage.getItem(`${currentRole}_gender`) || '';
    const Employee_Band = localStorage.getItem('band') || '';
    const Employee_designation = localStorage.getItem(`${currentRole}_designation`) || '';
    const employee_department = localStorage.getItem(`${currentRole}_department`) || '';
    // const [city, setCity] = useState<string>('');
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;
    const [reqerrors, setReqErrors] = useState<Partial<InputState>>({});
    const [modal1, setModal1] = useState(false);
    const [budget, setbudget] = useState<budget>();
    const employee_is_bus = localStorage.getItem('employee_is_bus') == '1';
    const employee_is_flight = localStorage.getItem('employee_is_flight') == '1';
    const employee_is_hotel = localStorage.getItem('employee_is_hotel') == '1';
    const employee_is_local = localStorage.getItem('employee_is_local') == '1';
    const employee_is_outstation = localStorage.getItem('employee_is_outstation') == '1';
    const employee_is_radio = localStorage.getItem('employee_is_radio') == '1';
    const employee_is_train = localStorage.getItem('employee_is_train') == '1';
    const company_name = localStorage.getItem(`${currentRole}_company_name`) || '';
    const [loading3, setLoading3] = useState(false);
    const [loading2, setLoading2] = useState(false);
    const [modal2, setModal2] = useState(false);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    const [poNumbers, setPoNumbers] = useState<PONumber[]>([]);
    const [loadingPoNumbers, setLoadingPoNumbers] = useState<boolean>(false);
    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body['main color']);
        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body['Hover-color']);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);

        document.documentElement.style.setProperty('--variable--body--title--text', themeColor.Body['textColor']);
        document.documentElement.style.setProperty('--variable--body--hover--text', themeColor.Body['textColor2']);
    }
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
        control,
        watch,
        clearErrors,
    } = useForm<InputState>();

    const [hasSingleEmployee, setHasSingleEmployee] = useState<number | null>(null);

    useEffect(() => {
        const value = localStorage.getItem('has_single_employee');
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
        po_number_id: '',
        departure_date: '',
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
        // Fetch data from API
        fetchData3();
    }, []);
    const fetchData3 = async () => {
        try {
            // setloading(true);
            if (access_token) {
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('admin_id', admin_id);

                //console.log(JSON.stringify({ access_token, status }));
                const response = await fetch(`${API_BASE_URL}/policies/allTravelPolicy`, {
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
                const data = responseData.result;
                //  console.log(data)
                setbudget(data);
                // console.log(responseData);
            }
        } catch (error) {
            // console.error('Error fetching data');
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
                // const user_type = 'spoc';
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

    const [previousSelections, setPreviousSelections] = useState<Array<string | null>>([]);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    //validationfor employee details
    const validateForm = (Details: any) => {
        let valid = true;
        const newErrors: Partial<InputState> = {};

        // Dynamic employee validation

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
    const [flyerDetails, setFlyerDetails] = useState<FlyerDetail[]>([]);
    const [modal6, setModal6] = useState(false);
    useEffect(() => {
        FetchFlightFrequency();
    }, []);
    const FetchFlightFrequency = async () => {
        try {
            if (employee_id) {
                // const people_ids = [employee_id];

                const formData = new URLSearchParams();
                formData.append('people_ids[]', employee_id.toString());

                const response = await fetch(`${API_BASE_URL}/flights/isFrequentFlyerAvailable`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
                console.log('Flight frequency settings:', data);
                if (data.success === '1') {
                    setFlyerDetails(data.response.frequent_flyer_details);
                }
            }
        } catch (error) {
            console.error('Error fetching flight frequency:', error);
        }
    };
    const handleConfirm = async () => {
        setModal1(false);
        if (flyerDetails.length > 0) {
            console.log('hello');

            setModal6(true);
        }
        else {
            OnSubmit();
        }

    };
    const OnSubmit = async () => {
        // if(!validateForm(employeeDetails)) return false;
        try {
            // setModal6(false);
            setButtonDisabled(true); // Disable the button
            // console.log(admin_id);

            if (access_token && admin_id && subgroup_id && group_id && user_type) {
                // const token ='f1f3402b6adbcf051f458ade9733abbd';

                const user_type = 'Employee (online)';
                const send_sms = '1';
                const send_email = '1';
                const is_cotrav_taxivaxi = '1';
                const formData = new URLSearchParams();
                const departureDate = inputValues.departure_date.split(' ')[0];
                formData.append('access_token', access_token);
                formData.append('has_single_employee', '1');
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
                // formData.forEach((key,val)=>{
                //     console.log(key+''+val)
                // })

                const confirmation = await Swal.fire({
                    title: 'Confirm Booking',
                    html: '<span style="color: green;">Are you sure you want to add the flight booking?</span>',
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
                    setLoading3(true);
                    // console.log(inputValues.pickupDateTime);
                    const response = await fetch(`${API_BASE_URL}/employee/addFlightBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });

                    const data = await response.json();
                    // console.log(data);
                    if (response.ok && data.success === '1') {
                        setLoading3(false);
                        const message = data.response.Message;

                        navigate('/Employee/Flight', { state: { message, selectedIndex: 1 } });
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
                            navigate('/Employee/Flight');
                        }
                    }
                } //   console.log(data);
            }
        } catch (error) {
            // console.error('Error adding booking:', error);
        } finally {
            setButtonDisabled(false); // Re-enable the button once the action is complete
        }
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

    const getCurrentDateTime = () => {
        return new Date().toISOString(); // Assuming you want the current date and time in ISO format
    };

    // const onDateChange = (dates: any, dateStr: any, instance: any, field: any) => {
    //     if (dates.length) {
    //         const date = dates[0];
    //         const now = new Date();
    //         const isToday = date.getDate() === now.getDate() && date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();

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
    //             const minTimeString = `${minTime.getHours()}:${minTime.getMinutes().toString().padStart(2, '0')}`;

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
    const onDateChange = (dates: any, dateStr: any, instance: any, field: any) => {
        if (dates.length) {
            const date = dates[0];

            // Round minutes to the nearest 5
            const roundMinutes = (minutes: number) => {
                return Math.ceil(minutes / 5) * 5;
            };

            let selectedMinutes = roundMinutes(date.getMinutes());

            // If rounded minutes are 60, increment the hour
            if (selectedMinutes === 60) {
                date.setHours(date.getHours() + 1);
                selectedMinutes = 0;
            }

            date.setMinutes(selectedMinutes);

            // Format and update the field value
            const formattedDate = formatDate(date);
            handleInputChange('departure_date', formattedDate);
            field.onChange(formattedDate);
        }
    };
    const [minDateTo, setMinDateTo] = useState<any | null>(null);

    useEffect(() => {
        if (inputValues.departure_date) {
            const minDate = formatDateTime(inputValues.departure_date);
            // Set the minDate to the same day as pickup_time_from
            // minDate.setHours(0, 0, 0, 0);
            setMinDateTo(minDate);
            // console.log(minDate);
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

        // Return if the search query is empty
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
        const autocompleteList2 = document.getElementById('autocomplete-list2');
        const searchInput2 = document.getElementById('searchInput2');

        if (!autocompleteList2 || !searchInput2) {
            console.error('Autocomplete list or search input element not found');
            return;
        }

        // Clear previous autocomplete results
        autocompleteList2.innerHTML = '';
        const query = String(searchQuery).trim();

        // Return if the search query is empty
        if (!query) {
            autocompleteList2.style.display = 'none'; // Hide the dropdown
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
            autocompleteList2.appendChild(noResultDiv);
            autocompleteList2.style.display = 'block'; // Show the list for "no results"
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

                (searchInput2 as HTMLInputElement).value = selectedText; // Set input value
                setToCity(selectedText); // Update state with the selected airport
                setToCityIsoCountry(selectedIsoCountry); // Update state with the selected airport's ISO country

                autocompleteList2.innerHTML = ''; // Clear the list after selection
                autocompleteList2.style.display = 'none'; // Hide the dropdown
            });

            autocompleteList2.appendChild(optionDiv); // Add the option to the list
        });

        autocompleteList2.style.display = 'block'; // Show the list if there are results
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
                Flight_Type: 'Select a Flight Type', // Show placeholder when no city is selected
            }));
        }
    }, [fromCityIsoCountry, ToCityIsoCountry]);
    const handleClear = () => {
        setModal1(false);
        setModal2(false);
        // setModal6(false);
    };
    const requiredFields = ['Trip_Type', 'class', 'from_city', 'to_city', 'departure_date', 'Preferred', 'bookingReason'];

    // Check if all required fields are filled
    const checkAllFieldsFilled = () => {
        const values = watch();

        if (has_assessment_codes && !values.assessment_code && !values.assessment_city) return false;
        if (!has_assessment_codes && !values.assessment_code) return false;
        if (Return && !values.Return_DateTime) return false;

        return requiredFields.every((field) => values[field]);
    };

    // Watch changes to field values and update modal1 state

    const preview = () => {
        if (checkAllFieldsFilled()) {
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

            setModal1(true);
        } else {
            setModal1(false);
        }
    };

    function formatDate2(date: string | Date): string {
        const options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short', year: 'numeric' };
        return new Date(date).toLocaleDateString('en-GB', options);
    }
    const handleTrvaelPolicy = () => {
        setModal2(true);
    };
    const Apierrorpage = () => {
        navigate('/Employee/Flight');
    };
    const fetchPoNumbers = async () => {
        try {
            setLoadingPoNumbers(true);

            if (access_token && admin_id && user_type) {
                const user_type = 'employee';

                const formData = new URLSearchParams();

                formData.append('access_token', access_token);
                formData.append('admin_id', admin_id);
                formData.append('user_type', user_type);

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
        <>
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
                <Transition appear show={modal2} as={Fragment}>
                    <Dialog as="div" open={modal2} onClose={() => { }}>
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
                            <div className="testste flex min-h-screen items-start justify-center px-4">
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
                                            <div className="text-sm font-bold">Travel Policy Overview</div>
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
                                            <p className="text-sm font-semibold">Welcome, {userName}!</p>
                                            <p className="text-xs font-medium">
                                                Band: <span className="font-bold">{Employee_Band}</span> | Designation: <span className="font-bold">{Employee_designation}</span>
                                            </p>
                                            {budget && (
                                                <p className="text-xs">
                                                    Remark : <span className="text-xs">{budget.band_remark}</span>
                                                </p>
                                            )}
                                            <p className="text-xs">
                                                Here’s a snapshot of your travel policy as defined by <span className="font-bold">{company_name} </span>. These guidelines ensure your travel bookings
                                                comply with your organization’s policies while leveraging the seamless booking experience powered by <span className="font-bold">CoTrav</span>
                                            </p>

                                            <h6 className="font-semibold text-sm mt-2">Your Travel Policy Details</h6>
                                            {/* <br></br> */}
                                            <table className="table-auto w-full">
                                                {budget && (
                                                    <tbody className="">
                                                        <tr className="">
                                                            <th className="border border-gray-300 text-xs text-white theme_color px-4 py-2 align-left">Booking Type</th>
                                                            <th className="border border-gray-300 text-xs text-white theme_color px-4 py-2 align-right">Maximum Budget Allowed</th>
                                                            <th className="border border-gray-300 text-xs text-white theme_color px-2 py-2 align-left">Eligibility/Details</th>
                                                        </tr>
                                                        {employee_is_hotel && (
                                                            <tr>
                                                                <td className="border border-gray-300 text-xs px-4 py-2">Accommodation</td>
                                                                <td className="border border-gray-300 text-xs px-4 py-2 align-right">{budget.hotel_budget || 'NA'}</td>
                                                                <td className="border border-gray-300 text-xs px-2 py-2">
                                                                    {budget.hotel_eligibility_tier || 'NA'} : {budget.hotel_city_names || 'NA'} <br /> {budget.hotel_categories || 'NA'} <br /> Meal :{' '}
                                                                    {budget.hotel_eligibility_meal || 'NA'}
                                                                </td>
                                                            </tr>
                                                        )}
                                                        {employee_is_flight && (
                                                            <tr>
                                                                <td className="border border-gray-300 text-xs px-4 py-2">Flights</td>
                                                                <td className="border border-gray-300 text-xs px-4 py-2 align-right">{budget.flight_budget || 'NA'}</td>
                                                                <td className="border border-gray-300 text-xs px-2 py-2">{budget.flight_eligibility || 'NA'}</td>
                                                            </tr>
                                                        )}
                                                        {(employee_is_local || employee_is_outstation || employee_is_radio) && (
                                                            <tr>
                                                                <td className="border border-gray-300 text-xs px-4 py-2">Cab/Car Rentals</td>
                                                                <td className="border border-gray-300 text-xs px-4 py-2 align-right">{budget.taxi_budget || 'NA'}</td>
                                                                <td className="border border-gray-300 text-xs px-2 py-2">
                                                                    {budget.taxi_eligibility || 'NA'} ({budget.taxi_city_names || 'NA'})
                                                                </td>
                                                            </tr>
                                                        )}
                                                        {employee_is_train && (
                                                            <tr>
                                                                <td className="border border-gray-300 text-xs px-4 py-2">Train Travel</td>
                                                                <td className="border border-gray-300 text-xs px-4 py-2 align-right">{budget.train_budget || 'NA'}</td>
                                                                <td className="border border-gray-300 text-xs px-2 py-2">{budget.train_eligibility || 'NA'}</td>
                                                            </tr>
                                                        )}
                                                        {employee_is_bus && (
                                                            <tr>
                                                                <td className="border border-gray-300 text-xs px-4 py-2">Bus Travel</td>
                                                                <td className="border border-gray-300 text-xs px-4 py-2 align-right">{budget.bus_budget || 'NA'}</td>
                                                                <td className="border border-gray-300 text-xs px-2 py-2">{budget.bus_eligibilty || 'NA'}</td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                )}
                                            </table>

                                            <h6 className="font-semibold mt-2">Important Notes</h6>
                                            <ul className="text-xs list-disc pl-5">
                                                <li>
                                                    These policies are set by <span className="font-bold">{company_name}</span> and enforced through <span className="font-bold">CoTrav</span> to ensure
                                                    compliance and convenience.
                                                </li>
                                                <li>
                                                    For exceptions or special approvals, kindly contact your Travel Manager or the Approvals Team at <span className="font-bold">{company_name}</span>.
                                                </li>
                                                <li>
                                                    All bookings made through the <span className="font-bold">CoTrav</span> portal are monitored for alignment with your company policy to enable smooth
                                                    approvals and reimbursements.
                                                </li>
                                            </ul>
                                            <h6 className="font-semibold mt-2">Need Help?</h6>
                                            <p className="text-xs">
                                                For support with booking or understanding your travel policy, feel free to reach out to your{' '}
                                                <span className="font-bold"> {company_name} Relationship Manage</span> or <span className="font-bold">Support Team at </span>:
                                            </p>
                                            <table className="table-auto w-full mt-2">
                                                {budget && (
                                                    <>
                                                        {employee_is_flight && (
                                                            <tr className="">
                                                                <th className="border border-gray-300 text-xs px-4 py-2">Flight</th>
                                                                <td className="border border-gray-300 text-xs px-4 py-2">{budget.flight_support_email}</td>
                                                            </tr>
                                                        )}
                                                        {employee_is_hotel && (
                                                            <tr className="">
                                                                <th className="border border-gray-300 text-xs px-4 py-2">Hotel</th>
                                                                <td className="border border-gray-300 text-xs px-4 py-2">{budget.hotel_support_email}</td>
                                                            </tr>
                                                        )}
                                                        {(employee_is_local || employee_is_outstation || employee_is_radio) && (
                                                            <tr className="">
                                                                <th className="border border-gray-300 text-xs px-4 py-2">Cab</th>
                                                                <td className="border border-gray-300 text-xs px-4 py-2">{budget.cab_support_email}</td>
                                                            </tr>
                                                        )}
                                                        {(employee_is_bus || employee_is_train) && (
                                                            <tr className="">
                                                                <th className="border border-gray-300 text-xs px-4 py-2">Bus/Train</th>
                                                                {budget.bus_support_email === budget.train_support_email ? (
                                                                    <td className="border border-gray-300 text-xs px-4 py-2">{budget.bus_support_email}</td>
                                                                ) : (
                                                                    <td className="border border-gray-300 text-xs px-4 py-2">
                                                                        {budget.bus_support_email}
                                                                        <br />
                                                                        {budget.train_support_email}
                                                                    </td>
                                                                )}
                                                            </tr>
                                                        )}
                                                    </>
                                                )}
                                            </table>

                                            <p className="text-xs text-center mt-2">Travel responsibly and enjoy your journey!</p>

                                            <div className="mt-4 flex items-center justify-end">
                                                <button
                                                    type="button"
                                                    className="btn btn-danger danger test2 mr-2"
                                                    onClick={() => {
                                                        handleClear();
                                                    }}
                                                >
                                                    Close
                                                </button>
                                                {/* <button type="button" className="btn btn-success success test2" onClick={OnSubmit} disabled={buttonDisabled}>
                                                    Confirm
                                                </button> */}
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
                <Transition appear show={modal6} as={Fragment}>
                    <Dialog as="div" open={modal6} onClose={() => {}}>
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
                            <div className="testste flex min-h-screen items-start justify-center px-4">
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
                                            <div className="text-sm font-bold">Flight Frequency</div>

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
                                        <div className="p-2">
                                            <table>
                                                <thead>
                                                    <tr>
                                                        <th className="mb-5 mr-5 text-xs">Airline Name</th>
                                                        <th className="mb-5 mr-5 text-xs">Loyalty Number</th>
                                                        <th className="mb-5 mr-5 text-xs">Frequent Flyer No</th>
                                                        <th className="mb-5 mr-5 text-xs">People Name</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="table_border">
                                                    {flyerDetails && flyerDetails.length > 0 ? (
                                                        flyerDetails.map((item, index) => (
                                                            <tr key={index}>
                                                                <td className="text-xs">{item.airline_name}</td>
                                                                <td className="text-xs">{item.loyalty_number}</td>
                                                                <td className="text-xs">{item.frequent_flyer_no}</td>
                                                                <td className="text-xs">{item.people_name}</td>
                                                            </tr>
                                                        ))
                                                    ) : (
                                                        <tr>
                                                            <td colSpan={4} className="text-center text-xs text-gray-400">
                                                                No frequent flyer details found
                                                            </td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                            <div className="mt-8 flex items-center justify-end gap-2">
                                                <button type="button" className="btn btn-success" onClick={OnSubmit}>
                                                    Proceed
                                                </button>
                                                <button type="button" className="btn btn-danger" onClick={() => setModal6(false)}>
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
            </div> */}
            <div>
                <div className="mb-5">
                    <Transition appear show={modal1} as={Fragment}>
                        <Dialog as="div" open={modal1} onClose={() => { }}>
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
                                                                <td className="mb-2 mr-2 preview text-xs">{formatDate2(inputValues.departure_date)}</td>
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
                                                                        <td className="mb-2 mr-2 preview text-xs title">Assessment Code </td>
                                                                        <td className="mb-2 mr-2 preview text-xs">{inputValues.assessment_code}</td>
                                                                    </tr>
                                                                </>
                                                            ) : (
                                                                <tr>
                                                                    <td className="mb-2 mr-2 preview text-xs title"> Project Code</td>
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
                                                                    {userName}({employee_contact})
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
                                                    {/* <button type="button" className="btn btn-success success test2" onClick={handleConfirm} disabled={buttonDisabled}> */}
                                                    <button type="button" className="btn btn-success success test2" onClick={OnSubmit} disabled={buttonDisabled}>

                                                        Confirm
                                                    </button>
                                                    {/* <button type="button" className="btn btn-success success test2" onClick={OnSubmit} disabled={buttonDisabled}>
                                                        Confirm
                                                    </button> */}
                                                </div>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                </div>
                {employee_is_flight ? (
                    <div className="panel" id="justify_pills">
                        {loading ? ( // Display loader if loading state is true
                            <div className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-white bg-opacity-70">
                                <div className="theme loader mb-4">
                                    <IconLoader className="w-12 h-12 animate-[spin_2s_linear_infinite]" />
                                </div>
                            </div>
                        ) : (
                            <>
                                <h5 className="heading_text font-bold dark:text-white-light ml-2 text-center">Add Flight Booking</h5>
                                <form className="md:space-y-2 ml-4" onSubmit={handleSubmit(preview)}>
                                    <div className="grid lg:grid-cols-2  p-2 gap-5 Add_form">
                                        <div className="lg:grid-rows-6">
                                            <div className="flex flex-row items-center w-full gap-4 mt-5 ">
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
                                                <div className="sm:flex-row flex-col  w-full">
                                                    <div className="autocomplete-container" style={{ position: 'relative' }}>
                                                        <input
                                                            type="text"
                                                            id="searchInput"
                                                            // value={FromCity} // Set the input's value to the state
                                                            placeholder="Enter City"
                                                            className="form-input "
                                                            {...register('from_city', { required: 'Enter From City' })}
                                                            onChange={(e) => {
                                                                handleInputChange('from_city', e.target.value);
                                                                clearErrors('from_city');
                                                            }}
                                                            autoComplete="off"
                                                            // onKeyUp={SortAirport}
                                                            onKeyUp={(e) => SortAirport((e.target as HTMLInputElement).value, setFromCity)}
                                                        />

                                                        <div id="autocomplete-list" className="autocomplete-items text-xs"></div>
                                                    </div>

                                                    {errors.from_city && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.from_city.message)}</p>}
                                                </div>
                                            </div>

                                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    To City<span className="text-red-500">*</span>
                                                </label>
                                                <div className="sm:flex-row flex-col  w-full">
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
                                                        />

                                                        <div id="autocomplete-list2" className="autocomplete-items text-xs"></div>
                                                    </div>

                                                    {errors.to_city && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.to_city.message)}</p>}
                                                    {/* <div className="error test2 text-danger">{errors.to_city}</div> */}
                                                </div>
                                            </div>
                                            <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    Flight Type
                                                </label>
                                                <div className="sm:flex-row flex-col center w-full">
                                                    <input type="text" id="Flight_Type" className="form-input text-white-dark" value={inputValues.Flight_Type} readOnly />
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
                                                                        // minDate: getCurrentDateTime(),
                                                                        minDate: 'today',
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
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-22">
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
                                                            // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                            handleInputChange('Preferred', e.target.value);
                                                            // handleInputChange('Preferred', e.target.value);
                                                            clearErrors('Preferred');
                                                        }}
                                                        autoComplete="off"
                                                    />
                                                    {errors.Preferred && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.Preferred.message)}</p>}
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
                                                                // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                                handleInputChange('bookingReason', e.target.value);
                                                                // handleInputChange('bookingReason', e.target.value);
                                                                clearErrors('bookingReason');
                                                            }}
                                                        />

                                                        {errors.bookingReason && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.bookingReason.message)}</p>}
                                                        {/* <div className="error test2 text-danger">{errors.bookingReason}</div> */}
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
                                                        />

                                                        {errors.bookingReason && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.bookingReason.message)}</p>}
                                                        {/* <div className="error test2 text-danger">{errors.bookingReason}</div> */}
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
                                                            rules={{ required: 'Select the Assessment Code ' }}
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

                                    <div>
                                        <h5 className="heading_text font-bold dark:text-white-light ml-2 text-center">Employee Details</h5>
                                    </div>

                                    <div className="grid lg:grid-cols-1 px-6 py-2 mr-6  space-y-2 ">
                                        <div className="flex flex-row w-full gap-4">
                                            <div className="grid lg:grid-cols-6 mt-3 w-full">
                                                <div className=" mb-3 center w-full">
                                                    <label>Name</label>
                                                    <input type="text" placeholder="Name" className="form-input text-white-dark" value={userName || 'NA'} style={{ color: 'grey' }} readOnly />
                                                </div>
                                                <div className="mb-3">
                                                    <div className=" mb-3 center w-full">
                                                        <label>Employee ID</label>
                                                        <input
                                                            type="text"
                                                            placeholder="Employee ID"
                                                            className="form-input text-white-dark "
                                                            value={employee_id || 'NA'}
                                                            style={{ color: 'grey' }}
                                                            readOnly
                                                        />
                                                    </div>
                                                </div>
                                                <div className=" mb-3 center w-full">
                                                    <label>Contact No</label>
                                                    <input
                                                        type="text"
                                                        placeholder="Contact Number"
                                                        className="form-input text-white-dark "
                                                        value={employee_contact || 'NA'}
                                                        style={{ color: 'grey' }}
                                                        readOnly
                                                    />
                                                </div>
                                                <div className=" mb-3 center w-full">
                                                    <label>Email</label>
                                                    <input type="text" placeholder="Email" className="form-input text-white-dark " value={employee_mail || 'NA'} style={{ color: 'grey' }} readOnly />
                                                </div>
                                                <div className=" mb-3 center w-full">
                                                    <label>Gender</label>
                                                    <input type="text" placeholder="Email" className="form-input text-white-dark " value={Gender || 'NA'} style={{ color: 'grey' }} readOnly />
                                                </div>
                                                <div className=" mb-3 center w-full">
                                                    <label>Department</label>
                                                    <input
                                                        type="text"
                                                        placeholder="Email"
                                                        className="form-input text-white-dark "
                                                        value={employee_department || 'NA'}
                                                        style={{ color: 'grey' }}
                                                        readOnly
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {is_flight_0 && <h6 className="red-text text-center">You do not have access to request Flight Booking.</h6>}
                                    <div className="text-center">
                                        <a className="blue-text underline hover:text-sm cursor-pointer" onClick={handleTrvaelPolicy}>
                                            Travel Policy
                                        </a>
                                    </div>
                                    {has_auth_level == '1' ? (
                                        <div className="flex justify-center">
                                            <div>
                                                <button type="submit" className="btn btn-primary mr-2 button_color" disabled={buttonDisabled}>
                                                    Send For Approval And Book
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex  justify-center">
                                            <div className="flex-col">
                                                <div>
                                                    <button type="submit" className="btn btn-primary mr-2 button_color" disabled={buttonDisabled}>
                                                        Book Now
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    {/* {has_auth_level2 && is_flight && (
<div className="flex justify-center">
<div>
    <button type="submit" className="btn btn-primary mr-2" onClick={validateForm} disabled={buttonDisabled}>
        Book Now
    </button>
</div>
</div>
)} */}
                                </form>
                            </>
                        )}
                    </div>
                ) : (
                    <div className="p-2">
                        <div>
                            <img src="/assets/images/bookingaccesspage.png" alt="File not available" className="w-full h-full" />
                        </div>

                        <div className="flex justify-center">
                            <button className="btn btn-success button_color justify-center" onClick={() => Apierrorpage()}>
                                {' '}
                                GO BACK
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default AddTaxiBookings;
