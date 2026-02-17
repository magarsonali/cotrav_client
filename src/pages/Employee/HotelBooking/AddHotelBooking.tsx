import React, { ChangeEvent, Fragment, useEffect, useState } from 'react';
import IconCode from '../../../components/Icon/IconCode';
import { useRef } from 'react';
import { Dialog, Tab, Transition } from '@headlessui/react';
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
import IconX from '../../../components/Icon/IconX';
import IconLoader from '../../../components/Icon/IconLoader';

interface InputState {
    From_city: string;
    Room_type1: string;
    Room_type2: string;
    pickupLocation: string;
    pickupDateTime: string;
    taxiType: string;
    bookingReason: string;
    is_self_parking: number;
    is_extra_bed: number;
    // country_id: any;
    numberOfEmployees: string;
    Location: string;
    Country: string;
    nearby_location: string;
    employee: string;
    po_number_id: string;
    numberOfDays: string;
    check_in: string;
    check_out: string;
    pickupTo: string;
    meal_plan: string[];
    Preferred: string;
    room_occupancy: string;
    boarding: string;
    assessment_code: string;
    assessment_city: string;
    card: string;
    number_of_days: string | number;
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
    key: string;
    label: string;
}
interface budget {
    taxi_budget: string;
    bus_budget: string;
    flight_budget: string;
    hotel_budget: string;
    train_budget: string;
    hotel_eligibility_meal: string;
    hotel_eligibility_tier: string;
    flight_eligibility: string;
    taxi_eligibility: string;
    train_eligibility: string;
    bus_eligibilty: string;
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
// interface CountryItem {
//     id: string;
//     country_name: string;
//     isd_code: string;
//     country_code: string;
// }

// interface Props {
//     Countries: CountryItem[];
// }

const AddHotelBookings: React.FC = () => {
    useAuth();
    const navigate = useNavigate();
    const dropdownRef = useRef<HTMLDivElement | null>(null);
    const [numberOfEmployees, setNumberOfEmployees] = useState(1);
    const [openDropdown, setOpenDropdown] = useState(false);
    const access_token = localStorage.getItem('employee_access_token');
    const admin_id = localStorage.getItem('employee_admin_id') || '';
    const Employee_admin_id = localStorage.getItem('employee_admin_id') == '1';
    const subgroup_id = localStorage.getItem('employee_subgroup_id');
    const group_id = localStorage.getItem('employee_group_id');
    const user_type = localStorage.getItem('userRole');
    const [code, setCode] = useState<Assessment[]>([]);
    const [asseCity, setAsseCity] = useState<Assessment_city[]>([]);
    const [employee, setEmployee] = useState<Employee[]>([]);
    const [cities, setCities] = useState<City[]>([]);
    const [modal1, setModal1] = useState(false);
    const hasSbtAccess = localStorage.getItem("has_sbt_access") == '1';
    const has_assessment_codes = localStorage.getItem('employee_has_assessment_codes') == '1';
    const has_project_code = localStorage.getItem('employee_has_project_code') || '';
    const [budget, setbudget] = useState<budget>();
    const [reqerrors, setReqErrors] = useState<Partial<InputState>>({});
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;
    const has_auth_level = localStorage.getItem('employee_has_auth_level');
    const currentRole = localStorage.getItem('currentRole');
    const [hasSingleEmployee, setHasSingleEmployee] = useState<number | null>(null);
    const Employee_Band = localStorage.getItem('band') || '';
    const Employee_designation = localStorage.getItem(`${currentRole}_designation`) || '';
    const employee_department = localStorage.getItem(`${currentRole}_department`) || '';
    const [is_hotel_0, setIsHotel_0] = useState<boolean | null>(null);
    const employee_mail = localStorage.getItem('userEmail') || '';
    const employee_id = localStorage.getItem(`${currentRole}_userID`) || '';
    const userName = localStorage.getItem(`${currentRole}_userName`) || '';
    const Gender = localStorage.getItem(`${currentRole}_gender`) || '';
    const employee_contact = localStorage.getItem('contact') || '';
    const employee_is_bus = localStorage.getItem('employee_is_bus') == '1';
    const employee_is_flight = localStorage.getItem('employee_is_flight') == '1';
    const employee_is_hotel = localStorage.getItem('employee_is_hotel') == '1';
    const employee_is_local = localStorage.getItem('employee_is_local') == '1';
    const employee_is_outstation = localStorage.getItem('employee_is_outstation') == '1';
    const employee_is_radio = localStorage.getItem('employee_is_radio') == '1';
    const employee_is_train = localStorage.getItem('employee_is_train') == '1';
    const [loading, setLoading] = useState(false);
    const [loading2, setLoading2] = useState(false);
    const company_name = localStorage.getItem(`${currentRole}_company_name`) || '';
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    const [modal2, setModal2] = useState(false);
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

    const [countryOptions, setCountryOptions] = useState<any[]>([]);
    const [selectedCountryId, setSelectedCountryId] = useState<number | null>(null);

    const mealOptionsStatic: string[] = [
        "Room Only",
        "CP (Breakfast)",
        "MAP (Breakfast & Lunch or Dinner)",
        "AP (Breakfast, Lunch & Dinner)",

    ];

    const [mealOptions, setMealOptions] = useState<string[]>(mealOptionsStatic);
    const [selectedMeals, setSelectedMeals] = useState<string[]>([]);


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
        is_self_parking: 0,
        is_extra_bed: 0,
        pickupDateTime: '',
        // country_id: '',
        taxiType: '',
        po_number_id: '',
        bookingReason: '',
        numberOfEmployees: '1',
        employee: '',
        Country: '',
        nearby_location: '',
        numberOfDays: '',
        check_in: '',
        check_out: '',
        pickupTo: '',
        meal_plan: [],
        Preferred: '',
        room_occupancy: 'single',
        boarding: '',
        assessment_code: '',
        assessment_city: '',
        card: '',
        number_of_days: '',
    });

    const handle = (fieldName: keyof InputState, value: string) => {
        setInputValues((prevValues) => ({
            ...prevValues,
            [fieldName]: value,
        }));
    };
    const [employeeOptions, setEmployeeOptions] = useState<number[]>([1]);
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
        is_extra_bed: 0,
        employee: '',
        is_self_parking: 0,
        Country: '',
        // country_id: '',
        nearby_location: '',
        numberOfDays: '',
        check_in: '',
        check_out: '',
        po_number_id: '',
        meal_plan: [],
        pickupTo: '',
        Preferred: '',
        room_occupancy: 'single',
        boarding: '',
        assessment_code: '',
        assessment_city: '',
        card: '',
        number_of_days: '',
        // Initialize other properties here...
    });
    const [computedDefaultCheckOut, setComputedDefaultCheckOut] = useState('');
    const roundToNearest15Minutes = (date: Date) => {
        const minutes = date.getMinutes();
        const roundedMinutes = Math.ceil(minutes / 15) * 15;
        date.setMinutes(roundedMinutes);
        date.setSeconds(0);
        date.setMilliseconds(0);
        return date;
    };

    // Format date as 'DD-MM-YYYY hh:mm A'
    const formatDate = (date: Date) => {
        return moment(date).format('DD-MM-YYYY hh:mm A'); // 12-hour format with AM/PM
    };

    // Get the default check-in date (6 hours from now)

    const getDefaultCheckIn = () => {
        if (admin_id == '13') {
            const now = new Date();
            const sixHoursLater = new Date(now.setHours(now.getHours() + 2));
            return roundToNearest15Minutes(sixHoursLater);
        } else {
            const now = new Date();
            const sixHoursLater = new Date(now.setHours(now.getHours() + 2));
            return roundToNearest15Minutes(sixHoursLater);
        }
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setOpenDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Pre-fill check-in and check-out when the component mounts
    useEffect(() => {
        const defaultCheckIn = getDefaultCheckIn();
        const formattedCheckIn = formatDate(defaultCheckIn);

        // Set default check-in time
        setInputValues((prevValues) => ({
            ...prevValues,
            check_in: formattedCheckIn,
        }));

        // Set default check-out time (1 hour after check-in)
        const checkOut = moment(formattedCheckIn, 'DD-MM-YYYY hh:mm A').add(1, 'hour').format('DD-MM-YYYY hh:mm A');
        setComputedDefaultCheckOut(checkOut);

        // Set values for the form fields
        setInputValues((prevValues) => ({
            ...prevValues,
            check_out: checkOut,
        }));
    }, []);

    // Update minDateForCheckOut whenever check_in changes
    const minDateForCheckOut = inputValues.check_in ? new Date(moment(inputValues.check_in, 'DD-MM-YYYY hh:mm A').add(1, 'hour').toDate()) : undefined;


    // useEffect(() => {
    //     const fetchCountries = async () => {
    //         try {
    //             const response = await fetch("https://demo.taxivaxi.com/api/getAllCountries", {
    //                 method: "POST",
    //                 headers: {
    //                     "Content-Type": "application/x-www-form-urlencoded",
    //                 },
    //             });

    //             const data = await response.json();

    //             if (data?.response?.Countries) {
    //                 const formatted = data.response.Countries.map((item: any) => ({
    //                     id: item.id,
    //                     value: item.id,
    //                     label: item.country_name,
    //                 }));

    //                 setCountryOptions(formatted);
    //             }
    //         } catch (err) {
    //             console.log("Country Error:", err);
    //         }
    //     };

    //     fetchCountries();
    // }, []);



    // Handle check-in and check-out changes
    const handleInputChange = (fieldName: string, value: string | Date) => {
        let newInputValues = { ...inputValues, [fieldName]: value };

        if (fieldName === 'check_in') {
            const newCheckInDate = moment(value, 'DD-MM-YYYY hh:mm A').toDate();
            const newCheckOutDate = new Date(newCheckInDate);
            newCheckOutDate.setHours(newCheckOutDate.getHours() + 1); // Add 1 hour for check-out
            newInputValues.check_out = formatDate(newCheckOutDate); // Update check-out
        }

        setInputValues(newInputValues);
    };
    function calculateHotelDays(checkIn: any, checkOut: any, checkoutHour: any) {
        const CHECKOUT_HOUR = checkoutHour; // Dynamic Checkout Time

        // Convert input format "DD-MM-YYYY HH:MM AM/PM" to Date object
        function parseDate(dateStr: any) {
            let [datePart, timePart, period] = dateStr.split(' ');
            let [day, month, year] = datePart.split('-').map(Number);
            let [hours, minutes] = timePart.split(':').map(Number);

            if (period.toUpperCase() === 'PM' && hours !== 12) hours += 12;
            if (period.toUpperCase() === 'AM' && hours === 12) hours = 0;

            return new Date(year, month - 1, day, hours, minutes);
        }

        let checkInDate = parseDate(checkIn);
        let checkOutDate = parseDate(checkOut);

        // Always count the first day
        let daysCount = 1;

        // Move check-in date to next day's checkout time
        let nextCheckout = new Date(checkInDate);
        nextCheckout.setHours(CHECKOUT_HOUR, 0, 0, 0);
        if (checkInDate >= nextCheckout) {
            nextCheckout.setDate(nextCheckout.getDate() + 1);
        }

        // Count days while check-out is after the next checkout time
        while (nextCheckout < checkOutDate) {
            daysCount++;
            nextCheckout.setDate(nextCheckout.getDate() + 1);
        }

        return daysCount;
    }

    useEffect(() => {
        if (inputValues.check_in && inputValues.check_out) {
            // const checkIn = moment(inputValues.check_in, 'DD-MM-YYYY hh:mm A').toISOString();
            // const checkOut = moment(inputValues.check_out, 'DD-MM-YYYY hh:mm A').toISOString();
            const checkIn = inputValues.check_in;
            const checkOut = inputValues.check_out;
            const checkoutHour = 12;

            const numberOfDays = calculateHotelDays(checkIn, checkOut, checkoutHour);

            setInputValues((prevValues) => ({
                ...prevValues,
                number_of_days: numberOfDays.toString(),
            }));
        }
    }, [inputValues.check_in, inputValues.check_out, setInputValues]);

    // useEffect(() => {
    //     // Only proceed if both check-in and check-out are set
    //     if (inputValues.check_in && inputValues.check_out) {
    //         const checkIn = moment(inputValues.check_in, 'DD-MM-YYYY hh:mm A');
    //         const checkOut = moment(inputValues.check_out, 'DD-MM-YYYY hh:mm A');

    //         // Calculate the difference in days initially
    //         let numberOfDays = checkOut.diff(checkIn, 'days');

    //         // If the check-out time is after 12 PM, add 1 day
    //         if (checkOut.hour() >= 12) {
    //             numberOfDays += 1;
    //         }

    //         // If the check-out time is on the same day but after 12:00 PM, it should count as 1 day
    //         if (numberOfDays === 0 && checkOut.isAfter(checkIn)) {
    //             numberOfDays = 1;
    //         }

    //         // If check-out time is before noon, check if it's the next day and add 1 to the days if necessary
    //         if (checkOut.hour() < 12 && checkOut.isAfter(checkIn, 'day')) {
    //             numberOfDays += 1;
    //         }

    //         // Update the number_of_days in the input state
    //         setInputValues((prevValues) => ({
    //             ...prevValues,
    //             number_of_days: numberOfDays.toString(),
    //         }));
    //     }
    // }, [inputValues.check_in, inputValues.check_out]);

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
                    value: `${Assessment.assessment_code}`,
                    label: `${Assessment.assessment_code}`,
                }));
                setcodeOptions(formatted);
                // console.log(data2);
                // setCode(data2); // Set the fetched cities to state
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
        fetchCities();
    }, []);

    // Function to fetch cities
    const [cityoptions, setcityOptions] = useState<CityOption[]>([]);

    const [selectedCityId, setSelectedCityId] = useState<string | null>(null); // State to store selected city ID

    useEffect(() => {
        fetchCities();
    }, []);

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
                // const formatted: CityOption[] = data.response.Cities.map((city: any) => ({
                //     key: city.id,
                //     value: city.name,
                //     label: city.name,
                // }));
                const formatted: CityOption[] = data.response.Cities.map((city: any) => ({
                    key: city.id,
                    value: city.name,
                    label: `${city.name},  ${city.state_name},  ${city.country_name}`,
                }));
                setcityOptions(formatted);

            }
        } catch (error) {
            console.error('Error fetching cities:', error);
        }
    };

    const handleCityChange = (selectedOption: SingleValue<CityOption>, fieldName: string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, Location: selectedOption.value });
            setSelectedCityId(selectedOption.key); // Store selected city ID
        } else {
            setInputValues({ ...inputValues, Location: '' });
            setSelectedCityId(null); // Clear selected city ID when option is cleared
        }
    };
    const handleCityChange2 = (selectedOption: SingleValue<CityOption>, fieldName: string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, From_city: selectedOption.value });
            setSelectedCityId(selectedOption.key); // Store selected city ID
        } else {
            setInputValues({ ...inputValues, From_city: '' });
            setSelectedCityId(null); // Clear selected city ID when option is cleared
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
            // console.error('Error fetching :', error);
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
    const formatForApi = (dateString: string) => {
        // Moment parsing and formatting to match the API's required format
        return moment(dateString, 'DD-MM-YYYY hh:mm A').format('YYYY-MM-DD HH:mm');
    };

    const [buttonDisabled, setButtonDisabled] = useState(false); // State to manage button disabled state
    //SubmitForm
    const OnSubmit = async (e: any) => {
        //  event.preventDefault();

        // if(!validateForm(employeeDetails)) return false;
        try {
            setButtonDisabled(true); // Disable the button

            //    console.log(Employee_admin_id);
            if (access_token && Employee_admin_id && subgroup_id && group_id) {
                // console.log('hello');
                const NearbyLocationElement = document.getElementById('nearby_location') as HTMLInputElement;
                const Nearby = NearbyLocationElement.value;
                const Employee_admin_id = '1';
                const send_sms = '1';
                const send_email = '1';
                // const token ='f1f3402b6adbcf051f458ade9733abbd';
                const user_type = 'Employee (online)';
                const is_cotrav_taxivaxi = '1';

                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('has_single_employee', '1');
                formData.append('admin_id', Employee_admin_id);
                formData.append('user', user_type);
                formData.append('group_id', group_id);
                formData.append('subgroup_id', subgroup_id);
                formData.append('reason_booking', inputValues.bookingReason);
                formData.append('room_occupancy', inputValues.room_occupancy);
                formData.append('arrival_datetime', formatForApi(inputValues.check_in));
                formData.append('dep_datetime', formatForApi(inputValues.check_out));
                formData.append('ass_code', inputValues.assessment_code);
                formData.append('assessment_city', inputValues.assessment_city);
                formData.append('nearby_location', Nearby);
                // formData.append('to_city', inputValues.Location);
                const cityName = inputValues.Location
                    ? inputValues.Location.split(",")[0].trim()
                    : "";

                formData.append("to_city", cityName);

                formData.append('from_city', inputValues.From_city);
                formData.append('room_type', inputValues.Room_type1);
                formData.append('room_type_2', inputValues.Room_type2);
                formData.append('send_sms', send_sms);
                formData.append('send_email', send_email);
                formData.append('preferred_hotel', inputValues.Preferred);
                formData.append('no_of_seats', numberOfEmployees.toString());
                formData.append('city_id', selectedCityId || '');
                formData.append('is_cotrav_taxivaxi', is_cotrav_taxivaxi);
                formData.append('meal_plan', selectedMeals.join(', '));
                formData.append("is_self_parking", inputValues.is_self_parking.toString());
                formData.append("is_extra_bed", inputValues.is_extra_bed.toString());
                formData.append('po_number_id', inputValues.po_number_id);

                // formData.append("country_id", inputValues.country_id);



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
                    setLoading(true);
                    const response = await fetch(`${API_BASE_URL}/employee/addHotelBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });
                    const data = await response.json();
                    // console.log(data);

                    if (response.ok && data.success === '1') {
                        setLoading(false);
                        const message = data.response.Message;

                        navigate('/Employee/Hotel', { state: { message, selectedIndex: 1 } });
                    } else {
                        setLoading(false);
                        const message2 = data.error;
                        const confirmation = await Swal.fire({
                            title: 'Something Went Wrong',
                            text: message2,
                            icon: 'error',

                            confirmButtonText: 'OK',
                            customClass: 'sweet-alerts',
                        });

                        if (confirmation.isConfirmed) {
                            navigate('/Employee/Hotel');
                        }
                        // alert(message2);
                        //  navigate('/Spoc/Hotel', { state: { message2 } });
                    }
                    //   console.log(data);
                } //   console.log(data);
            } else if (access_token && admin_id && subgroup_id && group_id && user_type) {
                const NearbyLocationElement = document.getElementById('nearby_location') as HTMLInputElement;
                const Nearby = NearbyLocationElement.value;
                const send_sms = '1';
                const send_email = '1';
                const is_cotrav_taxivaxi = '1';
                const user_type = 'Employee (online)';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('has_single_employee', '1');
                formData.append('admin_id', admin_id);
                formData.append('user', user_type);
                formData.append('group_id', group_id);
                formData.append('subgroup_id', subgroup_id);
                formData.append('reason_booking', inputValues.bookingReason);
                formData.append('room_occupancy', inputValues.room_occupancy);
                formData.append('arrival_datetime', formatForApi(inputValues.check_in));
                formData.append('dep_datetime', formatForApi(inputValues.check_out));
                formData.append('ass_code', inputValues.assessment_code);
                formData.append('assessment_city', inputValues.assessment_city);
                formData.append('nearby_location', Nearby);
                // formData.append('to_city', inputValues.Location);
                const cityName = inputValues.Location
                    ? inputValues.Location.split(",")[0].trim()
                    : "";

                formData.append("to_city", cityName);
                formData.append('from_city', inputValues.From_city);
                formData.append('room_type', inputValues.Room_type1);
                formData.append('room_type_2', inputValues.Room_type2);
                formData.append('preferred_hotel', inputValues.Preferred);
                formData.append('send_sms', send_sms);
                formData.append('send_email', send_email);
                formData.append('no_of_seats', numberOfEmployees.toString());
                formData.append('is_cotrav_taxivaxi', is_cotrav_taxivaxi);
                formData.append('city_id', selectedCityId || '');
                formData.append('meal_plan', selectedMeals.join(', '));
                formData.append("is_self_parking", inputValues.is_self_parking.toString());
                formData.append("is_extra_bed", inputValues.is_extra_bed.toString());
                formData.append('po_number_id', inputValues.po_number_id);

                // formData.append("country_id", inputValues.country_id);


                // console.log('Form Data:', formData.toString());
                // console.log('Form Data:', formData.toString());
                // console.log(inputValues.pickupDateTime);
                const confirmation = await Swal.fire({
                    title: 'Confirm Booking',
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
                    setLoading(true);
                    const response = await fetch(`${API_BASE_URL}/employee/addHotelBooking`, {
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

                        navigate('/Employee/Hotel', { state: { message, selectedIndex: 1 } });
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
                            navigate('/Employee/Taxi', { state: { message2, selectedIndex: 1 } });
                        }
                    }
                    //   console.log(data);
                } //   console.log(data);
            } else {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    const NearbyLocationElement = document.getElementById('nearby_location') as HTMLInputElement;
                    const Nearby = NearbyLocationElement.value;
                    const formData = new URLSearchParams();
                    const send_sms = '1';
                    const send_email = '1';
                    // const room_occupancy = 'single';
                    const is_cotrav_taxivaxi = '1';
                    formData.append('access_token', access_token);
                    // formData.append('has_single_employee', hasSingleEmployee.toString());
                    formData.append('admin_id', admin_id);
                    formData.append('user', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('room_occupancy', inputValues.room_occupancy);
                    formData.append('arrival_datetime', formatForApi(inputValues.check_in));
                    formData.append('dep_datetime', formatForApi(inputValues.check_out));
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('nearby_location', Nearby);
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
                    formData.append('is_cotrav_taxivaxi', is_cotrav_taxivaxi);
                    formData.append('meal_plan', selectedMeals.join(', '));
                    formData.append('po_number_id', inputValues.po_number_id);

                    // formData.append("country_id", inputValues.country_id);


                    // formData.forEach((key,val)=>{
                    //     console.log(key+''+val)
                    // })
                    // console.log(formData.toString());
                    const confirmation = await Swal.fire({
                        title: 'Confirm Booking',
                        text: 'Are you sure you want to add the hotel booking?',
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
                        setLoading(true);
                        const response = await fetch(`${API_BASE_URL}employee/addHotelBooking`, {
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

                            navigate('/Employee/Hotel', { state: { message } });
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
                                navigate('/Employee/Hotel');
                            }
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
    const requiredFields = ['Location', 'nearby_location', 'Preferred', 'bookingReason'];

    // Check if all required fields are filled
    const checkAllFieldsFilled = () => {
        const values = watch();

        if (has_assessment_codes && !values.assessment_code && !values.assessment_city) return false;
        if (Employee_admin_id && !values.Room_type1 && !values.Room_type2 && !values.From_city) return false;
        //    console.log(requiredFields.every((field) => values[field])))
        return requiredFields.every((field) => values[field]);
    };

    // Watch changes to field values and update modal1 state

    const preview = () => {
        if (checkAllFieldsFilled()) {
            setModal1(true);
        } else {
            setModal1(false);
        }
    };

    const handleClear = () => {
        setModal1(false);
        setModal2(false);
    };
    const formatDateTime = (dateTime: any) => {
        const [date, time] = dateTime.split(' ');
        const [year, month, day] = date.split('-');
        return `${day}-${month}-${year} ${time}`;
    };
    const handleTrvaelPolicy = () => {
        setModal2(true);
    };
    // console.log(formatDatePreview(inputValues.check_in))
    function formatDatePreview(input: string): string {
        try {
            // Check if input is valid
            if (!input || typeof input !== 'string') {
                throw new Error('Invalid input: Expected a non-empty string.');
            }

            // Split the input into date and time parts
            const parts = input.split(' ');
            if (parts.length !== 3) {
                throw new Error('Invalid input format: Expected "DD-MM-YYYY HH:MM AM/PM".');
            }

            const [datePart, time, meridian] = parts;

            // Validate date part
            const dateParts = datePart.split('-');
            if (dateParts.length !== 3) {
                throw new Error('Invalid date format: Expected "DD-MM-YYYY".');
            }

            const [day, month, year] = dateParts.map((part) => parseInt(part, 10));

            // Validate time part
            const timeParts = time.split(':');
            if (timeParts.length !== 2) {
                throw new Error('Invalid time format: Expected "HH:MM".');
            }

            const [hours, minutes] = timeParts.map((part) => parseInt(part, 10));

            if (!meridian || (meridian.toUpperCase() !== 'AM' && meridian.toUpperCase() !== 'PM')) {
                throw new Error('Invalid time meridian: Expected "AM" or "PM".');
            }

            // Convert hours to 24-hour format
            const hour24 = meridian.toUpperCase() === 'PM' && hours !== 12 ? hours + 12 : meridian.toUpperCase() === 'AM' && hours === 12 ? 0 : hours;

            const date = new Date(year, month - 1, day, hour24, minutes);

            // Format day, month, year
            const formattedDay = date.getDate();
            const formattedMonth = date.toLocaleString('en-US', { month: 'short' });
            const formattedYear = date.getFullYear();

            // Format time
            const formattedHours = date.getHours() % 12 || 12; // Convert to 12-hour format
            const formattedMinutes = date.getMinutes().toString().padStart(2, '0');
            const formattedPeriod = date.getHours() >= 12 ? 'pm' : 'am';

            return `${formattedDay} ${formattedMonth} ${formattedYear} | ${formattedHours}:${formattedMinutes} ${formattedPeriod}`;
        } catch (error) {
            // console.error('Error formatting date:', error);
            return 'Invalid Date';
        }
    }
    const Apierrorpage = () => {
        navigate('/Employee/Hotel');
    };

    const handleCountryChange = (selectedOption: any) => {
        if (selectedOption) {
            setInputValues(prev => ({
                ...prev,
                country_id: selectedOption.id,
            }));
            setSelectedCountryId(selectedOption.id);
        } else {
            setInputValues(prev => ({
                ...prev,
                country_id: "",
            }));
            setSelectedCountryId(null);
        }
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
                                                Here’s a snapshot of your travel policy as defined by <span className="font-bold">{company_name}</span>. These guidelines ensure your travel bookings
                                                comply with your organization’s policies while leveraging the seamless booking experience.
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
                                                    These policies are set by <span className="font-bold">{company_name}</span> and enforced through <span className="font-bold">{company_name}</span>{' '}
                                                    to ensure compliance and convenience.
                                                </li>
                                                <li>
                                                    For exceptions or special approvals, kindly contact your Travel Manager or the Approvals Team at <span className="font-bold">{company_name}</span>.
                                                </li>
                                                <li>All bookings made through the portal are monitored for alignment with your company policy to enable smooth approvals and reimbursements.</li>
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
                                                            <td className="mb-2 mr-2 preview text-xs title">Visiting City</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{inputValues.Location}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Check-in Date-Time</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{formatDatePreview(inputValues.check_in)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Check-out Date-Time</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{formatDatePreview(inputValues.check_out)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">No. of Nights</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{inputValues.number_of_days}</td>
                                                        </tr>
                                                        {hasSbtAccess && (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title">Meal Plan</td>
                                                                <td className="mb-2 mr-2 preview text-xs">
                                                                    {Array.isArray(inputValues.meal_plan)
                                                                        ? inputValues.meal_plan.join(", ")
                                                                        : ""}
                                                                </td>
                                                            </tr>
                                                        )}

                                                        {hasSbtAccess && (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title">Self Parking</td>
                                                                <td className="mb-2 mr-2 preview text-xs">
                                                                    {inputValues.is_self_parking === 1 ? "YES" : "NO"}

                                                                </td>
                                                            </tr>
                                                        )}
                                                        {hasSbtAccess && (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title">Extra Bed</td>
                                                                <td className="mb-2 mr-2 preview text-xs">
                                                                    {inputValues.is_extra_bed === 1 ? "YES" : "NO"}

                                                                </td>
                                                            </tr>
                                                        )}
                                                        {Employee_admin_id && (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title">From City</td>
                                                                <td className="mb-2 mr-2 preview text-xs">{inputValues.From_city}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Near By Location</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{inputValues.nearby_location}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Room Occupancy</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{inputValues.room_occupancy}</td>
                                                        </tr>

                                                        {Employee_admin_id && (
                                                            <>
                                                                <tr>
                                                                    <td className="mb-2 mr-2 preview text-xs title">Room Type 1</td>
                                                                    <td className="mb-2 mr-2 preview text-xs">{inputValues.Room_type1}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-2 mr-2 preview text-xs title">Room Type 2</td>
                                                                    <td className="mb-2 mr-2 preview text-xs">{inputValues.Room_type2}</td>
                                                                </tr>
                                                            </>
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
                                                            <td className="mb-2 mr-2 preview text-xs title">Preferred Hotel</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{inputValues.Preferred}</td>
                                                        </tr>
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
                                                <button type="button" className="btn btn-success success test2" onClick={OnSubmit} disabled={buttonDisabled}>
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
            {employee_is_hotel ? (
                <div className="panel" id="justify_pills">
                    <h5 className="heading_text font-bold dark:text-white-light ml-2 text-center">Add Hotel Booking</h5>

                    <form className="md:space-y-2 ml-3 " onSubmit={handleSubmit(preview)}>
                        <div className="grid lg:grid-cols-2  p-2 gap-5 Add_form">
                            <div className="lg:grid-rows-6">
                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                        Visiting City<span className="text-red-500">*</span>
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
                                                    onChange={(selectedOption: any) => {
                                                        handleCityChange(selectedOption, 'Location');
                                                        clearErrors('Location');
                                                        // field.onChange(selectedOption);
                                                        field.onChange(selectedOption);
                                                        setInputValues({
                                                            ...inputValues,
                                                            Location: selectedOption.label
                                                        });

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
                                    </div>
                                </div>
                                {/* <div className="flex flex-row items-center w-full gap-4 mt-5">
                                    <label
                                        htmlFor="country"
                                        className="w-1/4 sm:ltr:mr-2 rtl:ml-2"
                                    >
                                        Country <span className="text-red-500">*</span>
                                    </label>

                                    <div className="sm:flex-row flex-col center w-full">
                                        <Controller
                                            name="country_id"
                                            control={control}
                                            rules={{ required: "Select the Country" }}
                                            render={({ field }) => (
                                                <Select
                                                    id="country"
                                                    className="Select input text-white-dark"
                                                    value={countryOptions.find(opt => opt.id === selectedCountryId) || null}
                                                    onChange={(selected: any) => {
                                                        field.onChange(selected ? selected.id : "");
                                                        handleCountryChange(selected);
                                                        clearErrors("country_id");
                                                    }}
                                                    options={countryOptions.map(item => ({
                                                        id: item.id,
                                                        value: item.id,
                                                        label: item.label, // country_name
                                                    }))}
                                                    isClearable
                                                    placeholder="--Select--"
                                                    classNamePrefix="select"
                                                    styles={selectStyles}
                                                />
                                            )}
                                        />


                                        {errors.country_id && (
                                            <p style={{ color: 'red', fontSize: '10px' }}>
                                                {String(errors.country_id.message)}
                                            </p>
                                        )}
                                    </div>
                                </div> */}

                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                    <label htmlFor="check_in" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                        Check-in Date|Time<span className="text-red-500">*</span>
                                    </label>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <Controller
                                            name="check_in"
                                            control={control}
                                            // rules={{ required: 'Choose the Check-in Date' }}
                                            render={({ field }) => (
                                                <Flatpickr
                                                    options={{
                                                        enableTime: true,
                                                        dateFormat: 'd-m-Y h:i K',
                                                        time_24hr: false,
                                                        minDate: getDefaultCheckIn(), // Minimum date 6 hours from now
                                                    }}
                                                    className="form-input"
                                                    value={inputValues.check_in}
                                                    onChange={(dates) => {
                                                        if (dates.length) {
                                                            const selectedDate = moment(dates[0]).format('DD-MM-YYYY hh:mm A');
                                                            handleInputChange('check_in', selectedDate);
                                                            field.onChange(selectedDate);
                                                        }
                                                    }}
                                                />
                                            )}
                                        />
                                        {/* {errors.check_in && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.check_in.message)}</p>} */}
                                    </div>
                                </div>

                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                    <label htmlFor="check_out" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                        Check-out Date|Time<span className="text-red-500">*</span>
                                    </label>
                                    <div className="flex flex-col w-full">
                                        <Controller
                                            name="check_out"
                                            control={control}
                                            render={({ field }) => (
                                                <Flatpickr
                                                    options={{
                                                        enableTime: true,
                                                        dateFormat: 'd-m-Y h:i K',
                                                        time_24hr: false,
                                                        minDate: minDateForCheckOut, // 1 hour after check-in
                                                    }}
                                                    className="form-input"
                                                    value={inputValues.check_out || computedDefaultCheckOut}
                                                    onChange={(dates) => {
                                                        if (dates.length) {
                                                            const selectedDate = moment(dates[0]).format('DD-MM-YYYY hh:mm A');
                                                            handleInputChange('check_out', selectedDate);
                                                            field.onChange(selectedDate);
                                                        }
                                                    }}
                                                />
                                            )}
                                        />
                                        {/* {errors.check_out && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.check_out.message)}</p>} */}
                                    </div>
                                </div>

                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                    <label htmlFor="room_occupancy" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                        Number of Nights<span className="text-red-500">*</span>
                                    </label>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <input
                                            id="number_of_days"
                                            className="form-input text-white-dark"
                                            value={inputValues.number_of_days || 1} // Default to 1 day if not calculated yet
                                            // {...register('number_of_days', { required: 'Select the Room Occupancy' })}
                                            onChange={(e) => {
                                                handleInputChange('number_of_days', e.target.value);
                                                clearErrors('number_of_days');
                                            }}
                                            readOnly
                                        />
                                        {errors.number_of_days && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.number_of_days.message)}</p>}
                                    </div>
                                </div>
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
                                {/* {hasSbtAccess && (
                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                        <label htmlFor="meal_plan" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Meal Plan <span className="text-red-500">*</span>
                                        </label>

                                        <div className="w-full">
                                            <Controller
                                                name="meal_plan"
                                                control={control}
                                                rules={{ required: 'Select the Meal Plan' }}
                                                render={({ field }) => (
                                                    <div className="relative w-full">

                                                        <select
                                                            id="meal_plan"
                                                            className="form-select text-white-dark pr-10"
                                                            value=""
                                                            onChange={(e) => {
                                                                if (e.target.value && !selectedMeals.includes(e.target.value)) {

                                                                    const updated = [...selectedMeals, e.target.value];

                                                                    setSelectedMeals(updated);
                                                                    field.onChange(updated);

                                                                    setInputValues((prev) => ({
                                                                        ...prev,
                                                                        meal_plan: updated,
                                                                    }));
                                                                }
                                                                e.target.value = "";
                                                            }}

                                                        >
                                                            <option value="">Select Meal Plan</option>
                                                            {mealOptions.map((option, index) => (
                                                                <option
                                                                    key={index}
                                                                    value={option}
                                                                    disabled={selectedMeals.includes(option)}
                                                                >
                                                                    {option}
                                                                </option>
                                                            ))}
                                                        </select>

                                                        {selectedMeals.length > 0 && (
                                                            <div className="absolute inset-y-0 left-2 flex items-center gap-1 max-w-[calc(100%-2rem)] overflow-y-auto">
                                                                {selectedMeals.map((meal, index) => (
                                                                    <div
                                                                        key={index}
                                                                        className="flex items-center bg-gray-200 text-gray-700 px-2 py-0 rounded-full text-[10px] whitespace-nowrap flex-shrink-0"
                                                                    >
                                                                        <span>{meal}</span>

                                                                        <button
                                                                            type="button"
                                                                            className="ml-0.5 text-red-500 hover:text-red-700 focus:outline-none text-xs"
                                                                            onClick={(e) => {
                                                                                e.preventDefault();
                                                                                e.stopPropagation();

                                                                                const updatedMeals = selectedMeals.filter((_, i) => i !== index);

                                                                                setSelectedMeals(updatedMeals);
                                                                                field.onChange(updatedMeals);

                                                                                setInputValues((prev) => ({
                                                                                    ...prev,
                                                                                    meal_plan: updatedMeals,
                                                                                }));
                                                                            }}
                                                                        >
                                                                            ×
                                                                        </button>

                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                            />

                                            {errors.meal_plan && (
                                                <p style={{ color: 'red', fontSize: '10px' }}>
                                                    {String(errors.meal_plan.message)}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                )} */}
                                {hasSbtAccess && (
                                    <div className="flex flex-row items-start w-full gap-4 mt-5">
                                        <label className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Meal Plan <span className="text-red-500">*</span>
                                        </label>

                                        <div className="relative w-full" ref={dropdownRef}>
                                            <Controller
                                                name="meal_plan"
                                                control={control}
                                                rules={{ required: 'Select Meal Plan' }}
                                                render={({ field }) => (
                                                    <>
                                                        <div
                                                            className="flex flex-wrap items-center gap-1 min-h-[25px] w-[80%] border border-gray-300 px-2 py-1 cursor-pointer"
                                                            onClick={() => setOpenDropdown(true)}
                                                        >
                                                            {selectedMeals.length === 0 && (
                                                                <span className="text-gray-400 text-[10px]">
                                                                    Select Meal Plan
                                                                </span>
                                                            )}

                                                            {selectedMeals.map((meal, index) => (
                                                                <div
                                                                    key={index}
                                                                    className="flex items-center bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full text-[10px]"
                                                                >
                                                                    <span>{meal}</span>
                                                                    <button
                                                                        type="button"
                                                                        className="ml-1 text-red-500 text-xs"
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();

                                                                            const updated = selectedMeals.filter(
                                                                                (_, i) => i !== index
                                                                            );

                                                                            setSelectedMeals(updated);
                                                                            field.onChange(updated);

                                                                            // ✅ ADD THIS LINE
                                                                            setInputValues(prev => ({
                                                                                ...prev,
                                                                                meal_plan: updated
                                                                            }));
                                                                        }}
                                                                    >
                                                                        ×
                                                                    </button>
                                                                </div>
                                                            ))}
                                                        </div>

                                                        {openDropdown && (
                                                            <div className="absolute z-20 mt-1 w-[80%] border border-gray-300 bg-white shadow-md max-h-40 overflow-y-auto">
                                                                {mealOptionsStatic.map((option) => (
                                                                    <div
                                                                        key={option}
                                                                        className={`px-3 py-1 cursor-pointer hover:bg-gray-100 text-[10px] ${selectedMeals.includes(option)
                                                                            ? 'bg-gray-200 cursor-not-allowed'
                                                                            : ''
                                                                            }`}
                                                                        onClick={() => {
                                                                            if (!selectedMeals.includes(option)) {
                                                                                const updated = [
                                                                                    ...selectedMeals,
                                                                                    option,
                                                                                ];
                                                                                setSelectedMeals(updated);
                                                                                field.onChange(updated);

                                                                                // ✅ ADD THIS LINE
                                                                                setInputValues(prev => ({
                                                                                    ...prev,
                                                                                    meal_plan: updated
                                                                                }));

                                                                                setOpenDropdown(false);
                                                                            }
                                                                        }}
                                                                    >
                                                                        {option}
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </>
                                                )}
                                            />

                                            {errors.meal_plan && (
                                                <p className="text-red-500 text-[10px] mt-1">
                                                    {String(errors.meal_plan.message)}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                )}
                                {hasSbtAccess && (

                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                        <label className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Self Parking <span className="text-red-500">*</span>
                                        </label>

                                        <div className="flex w-full items-center">
                                            <div className="flex rounded-none overflow-hidden border border-gray-300">

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setInputValues({
                                                            ...inputValues,
                                                            is_self_parking: 1,
                                                        })
                                                    }
                                                    className={`px-1.5 py-0.5 text-[10px]

          ${inputValues.is_self_parking === 1
                                                            ? "bg-[#785EFF] text-white"
                                                            : "bg-gray-200 text-gray-700"}`}
                                                >
                                                    YES
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setInputValues({
                                                            ...inputValues,
                                                            is_self_parking: 0,
                                                        })
                                                    }
                                                    className={`px-1.5 py-0.5 text-[10px]

          ${inputValues.is_self_parking === 0
                                                            ? "bg-[#785EFF] text-white"
                                                            : "bg-gray-200 text-gray-700"}`}
                                                >
                                                    NO
                                                </button>

                                            </div>
                                        </div>
                                    </div>

                                )}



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
                                                        // {...register('assessment_city', { required: 'Select the Assessment City' })}
                                                        onChange={(selectedOption: any) => {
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
                                {Employee_admin_id && (
                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            From City<span className="text-red-500">*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <Controller
                                                name="From_city"
                                                control={control}
                                                rules={{ required: 'Select the City' }}
                                                render={({ field }) => (
                                                    <Select
                                                        id="From_city"
                                                        className="Select input text-white-dark"
                                                        value={cityoptions.find((option) => option.value === inputValues.From_city)}
                                                        onChange={(selectedOption: any) => {
                                                            handleCityChange2(selectedOption, 'From_city');
                                                            clearErrors('From_city');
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
                                            {errors.From_city && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.From_city.message)}</p>}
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
                                )}
                                {Employee_admin_id && (
                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Room Type 2<span className="text-red-500">*</span>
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
                            </div>

                            <div className="lg:grid-rows-6">
                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                    <label htmlFor="room_occupancy" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                        Room Occupancy<span className="text-red-500">*</span>
                                    </label>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <select
                                            id="room_occupancy"
                                            className="form-select text-white-dark"
                                            value={inputValues.room_occupancy}
                                            onChange={(e) => {
                                                handleInputChange('room_occupancy', e.target.value);
                                                clearErrors('room_occupancy');
                                            }}
                                        // onBlur={() => handleBlur('room_occupancy')}
                                        >
                                            <option value="Single">Single</option>
                                            <option value="Double">Double</option>
                                            <option value="Triple">Triple</option>
                                        </select>
                                        {errors.room_occupancy && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.room_occupancy.message)}</p>}
                                    </div>
                                </div>
                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                        Nearby Location<span className="text-red-500">*</span>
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
                                        Preferred Hotel<span className="text-red-500">*</span>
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

                                                const value = e.target.value;
                                                const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                handleInputChange('Preferred', alphanumericValue);
                                                // handleInputChange('Preferred', e.target.value);
                                                clearErrors('Preferred');
                                            }}
                                        // onBlur={() => handleInputBlur('bookingReason')}
                                        />
                                        {errors.Preferred && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.Preferred.message)}</p>}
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
                                                rules={{ required: 'Select the Assessment Code' }}
                                                render={({ field }) => (
                                                    <Select
                                                        id="code"
                                                        className="Select input text-white-dark"
                                                        value={options.find((option) => option.value === inputValues.assessment_code)}
                                                        // {...register('code', { required: 'Select the Assessment Code / Project Code' })}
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
                                                    // styles={customStyles}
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
                                                        id="code"
                                                        className="Select input text-white-dark"
                                                        value={options.find((option) => option.value === inputValues.assessment_code)}
                                                        // {...register('code', { required: 'Select the Assessment Code / Project Code' })}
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
                                                    // styles={customStyles}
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
                                                placeholder="Enter the project Code"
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
                                {Employee_admin_id && (
                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Room Type 1<span className="text-red-500">*</span>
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
                                                    const value = e.target.value;
                                                    const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                    handleInputChange('bookingReason', alphanumericValue);
                                                    // handleInputChange('bookingReason', e.target.value);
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
                                                    const value = e.target.value;
                                                    const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                    handleInputChange('bookingReason', alphanumericValue);
                                                    // handleInputChange('bookingReason', e.target.value);
                                                    clearErrors('bookingReason');
                                                }}
                                            // onBlur={() => handleInputBlur('bookingReason')}
                                            />
                                            {errors.bookingReason && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.bookingReason.message)}</p>}
                                        </div>
                                    </div>
                                )}
                                {hasSbtAccess && (
                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                        <label htmlFor="extra_bed" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                            Extra Bed <span className="text-red-500">*</span>
                                        </label>

                                        <div className="flex w-full items-center">
                                            <div className="flex rounded-none overflow-hidden border border-gray-300">

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setInputValues({
                                                            ...inputValues,
                                                            is_extra_bed: 1,
                                                        })
                                                    }
                                                    className={`px-1.5 py-0.5 text-[10px]

          ${inputValues.is_extra_bed === 1
                                                            ? "bg-[#785EFF] text-white"
                                                            : "bg-gray-200 text-gray-700"}`}
                                                >
                                                    YES
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setInputValues({
                                                            ...inputValues,
                                                            is_extra_bed: 0,
                                                        })
                                                    }
                                                    className={`px-1.5 py-0.5 text-[10px]

          ${inputValues.is_extra_bed === 0
                                                            ? "bg-[#785EFF] text-white"
                                                            : "bg-gray-200 text-gray-700"}`}
                                                >
                                                    NO
                                                </button>

                                            </div>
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
                                            <input type="text" placeholder="Employee ID" className="form-input text-white-dark " value={employee_id || 'NA'} style={{ color: 'grey' }} readOnly />
                                        </div>
                                    </div>
                                    <div className=" mb-3 center w-full">
                                        <label>Contact No</label>
                                        <input type="text" placeholder="Contact Number" className="form-input text-white-dark " value={employee_contact || 'NA'} style={{ color: 'grey' }} readOnly />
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
                                        <input type="text" placeholder="Email" className="form-input text-white-dark " value={employee_department || 'NA'} style={{ color: 'grey' }} readOnly />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div></div>
                        <div className="text-center">
                            <a className="blue-text underline hover:text-sm cursor-pointer" onClick={handleTrvaelPolicy}>
                                Travel Policy
                            </a>
                        </div>
                        {is_hotel_0 && <h6 className="red-text text-center">You do not have access to request Hotel Booking.</h6>}

                        {has_auth_level == '1' ? (
                            <div className="flex justify-center mb-5 gap-20 mt-6">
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
                        {/* {has_auth_level2  && is_hotel&& (
                    <div className="flex justify-center">
                        <div>
                            <button type="submit" className="btn btn-primary mr-2"  onClick={validateForm}   disabled={buttonDisabled}>
                                Book Now
                            </button>
                        </div>
                    </div>
                )} */}
                    </form>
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
    );
};

export default AddHotelBookings;
