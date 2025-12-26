import React, { ChangeEvent, Fragment, useEffect, useState } from 'react';
import IconCode from '../../../components/Icon/IconCode';
// import { GoogleComponent } from 'react-google-autocomplete';
import { Field, Form, Formik } from 'formik';
import { Dialog, Tab, Transition } from '@headlessui/react';
import ReactGoogleAutocomplete from 'react-google-autocomplete';
import IconX from '../../../components/Icon/IconX';
import IconLoader from '../../../components/Icon/IconLoader';
import Swal from 'sweetalert2';
import { API_BASE_URL } from '../../API';
import { useNavigate } from 'react-router-dom';
import { useForm, SubmitHandler, Controller } from 'react-hook-form';
import { SingleValue } from 'react-select';
import Select from 'react-select';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import moment from 'moment';
import { useSelector } from 'react-redux';
import { IRootState } from '../../../store';
import useAuth from '../../UseAuth';
import { preventDefault } from '@fullcalendar/core/internal';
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
    bookingReason3: string;
    numberOfEmployees: string;
    dropLocation2: string;
    pickupCity: string;
    id: string;
    employee: string;
    numberOfDays: string;
    assessment_code: string;
    assessment_city: string;

    pickupLocation2: string;
    pickupLocation3: string;
    pickupDateTime3: string;
    pickupDateTime2: string;
    taxiType2: string;
    suggestedPackage2: string;
    selectedPackage2: string;
    bookingReason2: string;
    numberOfEmployees2: string;
    numberOfEmployees3: string;
    pickupCity2: string;
    dropLocation: string;
    dropLocation3: string;
    employee2: string;
    po_number_id: string;
    numberOfDays2: string;
    assessment_code2: string;
    assessment_city2: string;
    assessment_code3: string;
    assessment_city3: string;
    people_contact: string;
    people_cid: string;
    people_name: string;
    selectReason: string;
    selectReason2: string;
    selectReason3: string;
    ExtraDriver: string;
}
interface PONumber {
    id?: number;
    po_number_id: string;
    po_number?: string;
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
interface codeOption {
    value: string;
    label: string;
}
interface PickupOption {
    value: string;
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
const AddTaxiBookings: React.FC = () => {
    useAuth();
    const navigate = useNavigate();
    const [numberOfEmployees, setNumberOfEmployees] = useState(1);
    const [numberOfEmployees2, setNumberOfEmployees2] = useState(1);
    const [numberOfEmployees3, setNumberOfEmployees3] = useState(1);
    // const [suggestedPackage, setSuggestedPackage] = useState<>('');
    const access_token = localStorage.getItem('employee_access_token');
    const admin_id = localStorage.getItem('employee_admin_id') || '';
    const Employee_admin_id = localStorage.getItem('employee_admin_id') == '1';
    const subgroup_id = localStorage.getItem('employee_subgroup_id');
    const group_id = localStorage.getItem('employee_group_id');
    const has_assessment_codes = localStorage.getItem('employee_has_assessment_codes') == '1';
    const has_project_code = localStorage.getItem('employee_has_project_code') || '';
    const user_type = localStorage.getItem('userRole');
    const [reqerrors, setReqErrors] = useState<Partial<InputState>>({});
    const [budget, setbudget] = useState<budget>();
    const currentRole = localStorage.getItem('currentRole');
    const [is_local, setIsLocal] = useState<boolean | null>(null);
    // const[access_token, setAccess_Token]=useState<string | null>(null);
    const [is_local_0, setIsLocal_0] = useState<boolean | null>(null);
    const [is_outstation, setOutstation] = useState<boolean | null>(null);
    const [is_outstation_0, setOutstation_0] = useState<boolean | null>(null);

    const [is_radio, setIsRadio] = useState<boolean | null>(null);
    const [is_radio_0, setIsRadio_0] = useState<boolean | null>(null);
    const emp_is_local = localStorage.getItem(`${currentRole}_is_local`);
    const emp_is_outstation = localStorage.getItem(`${currentRole}_is_outstation`);
    const emp_is_radio = localStorage.getItem(`${currentRole}_is_radio`);
    const employee_mail = localStorage.getItem('userEmail') || '';
    const employee_id = localStorage.getItem(`${currentRole}_userID`) || '';
    const userName = localStorage.getItem(`${currentRole}_userName`) || '';
    const Gender = localStorage.getItem(`${currentRole}_gender`) || '';
    const Employee_Band = localStorage.getItem('band') || '';
    const Employee_designation = localStorage.getItem(`${currentRole}_designation`) || '';
    const employee_department = localStorage.getItem(`${currentRole}_department`) || '';
    const employee_contact = localStorage.getItem('contact') || '';
    const [modal1, setModal1] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [modal3, setModal3] = useState(false);
    const [loading, setLoading] = useState(false);
    const [loading2, setLoading2] = useState(false);
    const employee_is_bus = localStorage.getItem('employee_is_bus') == '1';
    const employee_is_flight = localStorage.getItem('employee_is_flight') == '1';
    const employee_is_hotel = localStorage.getItem('employee_is_hotel') == '1';
    const employee_is_local = localStorage.getItem('employee_is_local') == '1';
    const employee_is_outstation = localStorage.getItem('employee_is_outstation') == '1';
    const employee_is_radio = localStorage.getItem('employee_is_radio') == '1';
    const employee_is_train = localStorage.getItem('employee_is_train') == '1';
    const company_name = localStorage.getItem(`${currentRole}_company_name`) || '';
    const has_auth_level = localStorage.getItem('employee_has_auth_level');
    const [modal4, setModal4] = useState(false);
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
        setValue,
        formState: { errors },
        control,
        clearErrors,
    } = useForm();
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;
    const [hasSingleEmployee, setHasSingleEmployee] = useState<number | null>(null);
    useEffect(() => {
        const value = localStorage.getItem('has_single_employee');
        setHasSingleEmployee(value !== null ? Number(value) : null);
    }, []);
    const [pickupLocation, setPickupLocation] = useState<string>('');

    const handleSelect = (fieldName: keyof InputState, place: google.maps.places.PlaceResult | null) => {
        if (!place || !place.formatted_address) {
            // User cleared the field manually or no valid place selected
            setPickupLocation('');
            setInputValues((prevState) => ({
                ...prevState,
                [fieldName]: '',
            }));
            setReqErrors((prevState) => ({
                ...prevState,
                [fieldName]: '',
            }));
            return;
        }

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
        setPickupLocation(formattedAddress);

        setInputValues((prevState) => ({
            ...prevState,
            [fieldName]: formattedAddress,
        }));

        setReqErrors((prevState) => ({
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
        // console.log('handleSelect called with place:', place); // Check what place contains
        if (!place || !place.formatted_address) {
            // User cleared the field manually or no valid place selected
            setDropLocation('');
            setInputValues((prevState) => ({
                ...prevState,
                [fieldName]: '',
            }));
            setReqErrors((prevState) => ({
                ...prevState,
                [fieldName]: '',
            }));
            return;
        }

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
        // console.log('Formatted Address:', formattedAddress); // Check the address value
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

        setReqErrors((prevState) => ({
            ...prevState,
            [fieldName]: '',
        }));
    };

    const [pickUpLocation2, setPickupLocation2] = useState<string>('');
    // const [city, setCity] = useState<string>('');

    const handleSelect2 = (fieldName: keyof InputState, place: google.maps.places.PlaceResult | null) => {
        // console.log('handleSelect called with place:', place); // Check what place contains
        if (!place || !place.formatted_address) {
            // User cleared the field manually or no valid place selected
            setPickupLocation2('');
            setInputValues((prevState) => ({
                ...prevState,
                [fieldName]: '',
            }));
            setReqErrors((prevState) => ({
                ...prevState,
                [fieldName]: '',
            }));
            return;
        }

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
        // console.log('Formatted Address:', formattedAddress); // Check the address value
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

        setReqErrors((prevState) => ({
            ...prevState,
            [fieldName]: '',
        }));
    };
    const [selectedPackage, setSelectedPackage] = useState('');
    const [selectedPackage2, setSelectedPackage2] = useState('');
    const [selectedpackagename1, setselectedpackagename1] = useState('');
    const [selectedpackagename2, setselectedpackagename2] = useState('');

    const handleselected = (e: any) => {
        const selectedId = e.target.value;

        // ✅ update state consistently
        const selectedPkg = packages.find((pkg) => pkg.id === selectedId);
        setselectedpackagename1(selectedPkg ? selectedPkg.package_name : '');

        setInputValues((prev) => ({
            ...prev,
            selectedPackage: selectedId,
        }));

        if (reqerrors.selectedPackage) {
            setReqErrors((prev) => ({
                ...prev,
                selectedPackage: '',
            }));
        }
    };

    const handleselected2 = (e: any) => {
        const selectedId2 = e.target.value;
        setSelectedPackage2(selectedId2);
        const selectedPackage = packages2.find((pkg) => pkg.id === selectedId2);

        // Set the package name if a valid package is selected
        setselectedpackagename2(selectedPackage ? selectedPackage.package_name : '');
        setInputValues((prevValues) => ({
            ...prevValues,
            selectedPackage2: selectedId2,
        }));

        if (reqerrors.selectedPackage2) {
            setReqErrors((prevErrors) => ({
                ...prevErrors,
                selectedPackage2: '',
            }));
        }
    };
    const [dropLocation2, setDropLocation2] = useState<string>('');
    // const [city, setCity] = useState<string>('');

    const handleSelect5 = (fieldName: keyof InputState, place: google.maps.places.PlaceResult) => {
        // console.log('handleSelect called with place:', place); // Check what place contains
        if (!place || !place.formatted_address) {
            // User cleared the field manually or no valid place selected
            setDropLocation2('');
            setInputValues((prevState) => ({
                ...prevState,
                [fieldName]: '',
            }));
            setReqErrors((prevState) => ({
                ...prevState,
                [fieldName]: '',
            }));
            return;
        }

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
        // console.log('Formatted Address:', formattedAddress); // Check the address value
        setDropLocation2(formattedAddress);

        if (fieldName === 'dropLocation2') {
            setInputValues((prevState) => ({
                ...prevState,
                dropLocation2: formattedAddress,
            }));
        } else {
            setInputValues((prevState) => ({
                ...prevState,
                [fieldName]: formattedAddress,
            }));
        }

        setReqErrors((prevState) => ({
            ...prevState,
            [fieldName]: '',
        }));
    };

    const [inputValues, setInputValues] = useState<InputState>({
        pickupCity: '',
        pickupLocation: '',
        pickupDateTime: '',
        pickupDateTime3: '',
        taxiType: '',
        expectedHoursUsage: '8',
        expectedKmsUsage: '80',
        suggestedPackage: '',
        selectedPackage: '',
        bookingReason: '',
        numberOfEmployees: '',
        employee: '',
        dropLocation: '',
        dropLocation3: '',
        po_number_id: '',
        numberOfDays: '',
        assessment_code: '',
        assessment_city: '',
        people_cid: '',
        people_contact: '',
        people_name: '',
        pickupCity2: '',
        pickupCity3: '',
        pickupLocation2: '',
        pickupLocation3: '',
        pickupDateTime2: '',
        taxiType2: '',
        suggestedPackage2: '',
        selectedPackage2: '',
        id: '',
        bookingReason2: '',
        bookingReason3: '',
        numberOfEmployees2: '',
        numberOfEmployees3: '',
        employee2: '',
        // dropLocation: '',
        numberOfDays2: '',
        assessment_code2: '',
        assessment_city2: '',
        assessment_code3: '',
        assessment_city3: '',
        selectReason: '',
        selectReason2: '',
        selectReason3: '',
        dropLocation2: '',
        ExtraDriver: '',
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
    const [employeeOptions, setEmployeeOptions] = useState<number[]>([1]);
    const [employeeOptions2, setEmployeeOptions2] = useState<number[]>([1]);
    const [employeeOptions3, setEmployeeOptions3] = useState<number[]>([1]);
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
    const validateForm = (e: any) => {
        e.preventDefault();
        let valid = true;
        const newErrors: Partial<InputState> = {};

        // Static validation
        if (!inputValues.pickupCity) {
            newErrors.pickupCity = 'Select Pickup City';
            valid = false;
        }
        if (!inputValues.taxiType) {
            newErrors.taxiType = 'Select Taxi Type';
            valid = false;
        }
        if (!inputValues.pickupLocation) {
            newErrors.pickupLocation = 'Enter Pickup Location';
            valid = false;
        }
        if (!inputValues.pickupDateTime) {
            newErrors.pickupDateTime = 'Enter Pickup Date';
            valid = false;
        }
        if (has_assessment_codes) {
            if (!inputValues.assessment_city) {
                newErrors.assessment_city = 'Select Assessment City';
                valid = false;
            }
            if (!inputValues.assessment_code) {
                newErrors.assessment_code = 'Select Assessment Code';
                valid = false;
            }
        } else if (has_project_code == '1') {
            if (!inputValues.assessment_code) {
                newErrors.assessment_code = 'Select Project Code';
                valid = false;
            }
        } else {
            if (!inputValues.assessment_code) {
                newErrors.assessment_code = 'Enter  Project Code';
                valid = false;
            }
        }
        if (admin_id === '89') {
            if (!inputValues.po_number_id) {
                newErrors.po_number_id = 'Select PO Number';
                valid = false;
            }
        }
        if (Employee_admin_id) {
            if (!inputValues.selectReason) {
                newErrors.selectReason = 'Select Booking Reason ';
                valid = false;
            }
        }
        if (!inputValues.selectedPackage) {
            newErrors.selectedPackage = 'Select Package';
            valid = false;
        }
        if (admin_id == '13') {
            if (!inputValues.bookingReason) {
                newErrors.bookingReason = 'Enter Remark';
                valid = false;
            }
        } else {
            if (!inputValues.bookingReason) {
                newErrors.bookingReason = 'Enter Booking Reason';
                valid = false;
            }
        }
        // if (!inputValues.dropLocation2) {
        //     newErrors.dropLocation2 = 'Select Drop City';
        //     valid = false;
        // }
        // Dynamic employee validation

        if (Object.keys(newErrors).length == 0) {
            const PickupLocationElement = document.getElementById('PickupLocation') as HTMLInputElement;
            const DropLocationElement = document.getElementById('dropLocation2') as HTMLInputElement;
            const Drop = DropLocationElement.value;
            const Pickup = PickupLocationElement.value;
            if (!inputValues.pickupLocation) {
                newErrors.pickupLocation == 'Enter Pickup Location';
                valid = false;
            }
            if (Pickup === Drop) {
                Swal.fire({
                    // icon: 'warning',
                    title: 'Invalid Selection',
                    text: 'Pickup and Drop locations cannot be the same. Please select different locations.',
                    confirmButtonText: 'OK',
                    customClass: 'sweet-alerts',
                });
                return; // Stop execution if the locations are the same
            }
        }
        setReqErrors(newErrors);
        if (valid) {
            setModal1(true);
        }
        return Object.keys(newErrors).length === 0;
    };

    const validateForm2 = (e: any) => {
        e.preventDefault();
        let valid = true;
        const newErrors: Partial<InputState> = {};

        // Static validation
        if (!inputValues.pickupCity2) {
            newErrors.pickupCity2 = 'Select Pickup City';
            valid = false;
        }
        if (!inputValues.taxiType2) {
            newErrors.taxiType2 = 'Select Taxi Type';
            valid = false;
        }
        if (!inputValues.dropLocation) {
            newErrors.dropLocation = 'Enter Drop Location';
            valid = false;
        }
        if (!inputValues.numberOfDays2) {
            newErrors.numberOfDays2 = 'Enter The Days';
            valid = false;
        }
        if (!inputValues.pickupLocation2) {
            newErrors.pickupLocation2 = 'Enter Pickup Location';
            valid = false;
        }
        if (!inputValues.pickupDateTime2) {
            newErrors.pickupDateTime2 = 'Enter Pickup Date';
            valid = false;
        }
        if (has_assessment_codes) {
            if (!inputValues.assessment_city2) {
                newErrors.assessment_city2 = 'Select Assessment City';
                valid = false;
            }
            if (!inputValues.assessment_code2) {
                newErrors.assessment_code2 = 'Select Assessment Code';
                valid = false;
            }
        } else if (has_project_code == '1') {
            if (!inputValues.assessment_code2) {
                newErrors.assessment_code2 = 'Select  Project Code';
                valid = false;
            }
        } else {
            if (!inputValues.assessment_code2) {
                newErrors.assessment_code2 = 'Enter  Project Code';
                valid = false;
            }
        }

        if (!inputValues.selectedPackage2) {
            newErrors.selectedPackage2 = 'Select Package';
            valid = false;
        }
        if (admin_id == '13') {
            if (!inputValues.bookingReason2) {
                newErrors.bookingReason2 = 'Enter Remark';
                valid = false;
            }
        } else {
            if (!inputValues.bookingReason2) {
                newErrors.bookingReason2 = 'Enter Booking Reason';
                valid = false;
            }
        }
        // Dynamic employee validation
        if (Employee_admin_id) {
            if (!inputValues.selectReason2) {
                newErrors.selectReason2 = 'Select Booking Reason ';
                valid = false;
            }
        }
        if (Employee_admin_id) {
            if (!inputValues.ExtraDriver) {
                newErrors.ExtraDriver = 'Select This ';
                valid = false;
            }
        }

        setReqErrors(newErrors);
        if (Object.keys(newErrors).length == 0) {
            const PickupLocationElement = document.getElementById('PickupLocation2') as HTMLInputElement;
            const DropLocationElement = document.getElementById('DropLocation') as HTMLInputElement;
            const Drop = DropLocationElement.value;
            const Pickup = PickupLocationElement.value;
            if (Pickup === Drop) {
                Swal.fire({
                    // icon: 'warning',
                    title: 'Invalid Selection',
                    text: 'Pickup and Drop locations cannot be the same. Please select different locations.',
                    confirmButtonText: 'OK',
                    customClass: 'sweet-alerts',
                });
                return; // Stop execution if the locations are the same
            }
        }
        if (valid) {
            setModal2(true);
        }
        return Object.keys(newErrors).length === 0;
    };
    const validateForm3 = (event: any) => {
        event.preventDefault();
        let valid = true;
        const newErrors: Partial<InputState> = {};

        // Static validation
        if (!inputValues.pickupCity3) {
            newErrors.pickupCity3 = 'Select Pickup City';
            valid = false;
        }

        if (!inputValues.dropLocation3) {
            newErrors.dropLocation3 = 'Enter Drop Location';
            valid = false;
        }
        if (!inputValues.pickupLocation3) {
            newErrors.pickupLocation3 = 'Enter Pickup Location';
            valid = false;
        }
        if (admin_id == '13') {
            if (!inputValues.bookingReason3) {
                newErrors.bookingReason3 = 'Enter Remark';
                valid = false;
            }
        } else {
            if (!inputValues.bookingReason3) {
                newErrors.bookingReason3 = 'Enter Booking Reason';
                valid = false;
            }
        }
        if (!inputValues.pickupDateTime3) {
            newErrors.pickupDateTime3 = 'Enter Pickup Date';
            valid = false;
        }
        if (has_assessment_codes) {
            if (!inputValues.assessment_city3) {
                newErrors.assessment_city3 = 'Select Assessment City';
                valid = false;
            }
            if (!inputValues.assessment_code3) {
                newErrors.assessment_code3 = 'Select Assessment Code';
                valid = false;
            }
        }
        if (!has_assessment_codes) {
            if (!inputValues.assessment_code3) {
                newErrors.assessment_code3 = 'Enter  Project Code';
                valid = false;
            }
        }
        if (Employee_admin_id) {
            if (!inputValues.selectReason3) {
                newErrors.selectReason3 = 'Select Booking Reason ';
                valid = false;
            }
        }

        setReqErrors(newErrors);
        if (Object.keys(newErrors).length == 0) {
            const PickupLocationElement = document.getElementById('PickupLocation3') as HTMLInputElement;
            const DropLocationElement = document.getElementById('DropLocation2') as HTMLInputElement;
            const Drop = DropLocationElement.value;
            const Pickup = PickupLocationElement.value;
            if (Pickup === Drop) {
                Swal.fire({
                    // icon: 'warning',
                    title: 'Invalid Selection',
                    text: 'Pickup and Drop locations cannot be the same. Please select different locations.',
                    confirmButtonText: 'OK',
                    customClass: 'sweet-alerts',
                });
                return; // Stop execution if the locations are the same
            }
        }
        if (valid) {
            setModal3(true);
        }
        return Object.keys(newErrors).length === 0;
    };

    const [buttonDisabled, setButtonDisabled] = useState(false); // State to manage button disabled state
    const handleSubmit = async () => {
        // if (!validateForm()) return;
        // if (!validateForm(employeeDetails)) return;

        // console.log('hello');
        try {
            setButtonDisabled(true); // Disable the button
            if (access_token && admin_id && subgroup_id && group_id && user_type) {
                const PickupLocationElement = document.getElementById('PickupLocation') as HTMLInputElement;
                const DropLocationElement = document.getElementById('dropLocation2') as HTMLInputElement;
                const Drop = DropLocationElement.value;
                const Pickup = PickupLocationElement.value;

                const tour_type = '1';
                const days = '0';
                const send_sms = '1';
                const send_email = '1';
                const is_cotrav_taxivaxi = '1';
                // const user_type  ='userRole';
                const hasSingleEmployee = '1';
                const user_type = 'Employee (online)';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('has_single_employee', hasSingleEmployee);
                formData.append('admin_id', admin_id);
                formData.append('days', days);
                formData.append('user', user_type);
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
                formData.append('booking_type', inputValues.selectReason);
                formData.append('reason_booking', inputValues.bookingReason);
                formData.append('pickup_location', Pickup);
                formData.append('drop_location', Drop);
                formData.append('pickup_datetime', inputValues.pickupDateTime);
                formData.append('employee_id_1', '');
                formData.append('send_sms', send_sms);
                formData.append('send_email', send_email);
                formData.append('is_cotrav_taxivaxi', is_cotrav_taxivaxi);
                formData.append('po_number_id', inputValues.po_number_id);

                // console.log(formData.toString());
                // formData.forEach((val,key)=>{
                //     console.log(key+':'+val)
                // })

                const confirmation = await Swal.fire({
                    title: 'Confirm Booking',
                    html: '<span style="color: green;">Are you sure you want to add the taxi booking?</span>',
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
                    const response = await fetch(`${API_BASE_URL}/employee/addTaxiBooking`, {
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
                        // console.log(message);
                        navigate('/Employee/Taxi', { state: { message, selectedIndex: 1 } });
                    } else {
                        setLoading(false);
                        const message2 = data.error;
                        const confirmation = await Swal.fire({
                            title: 'Something Went Wrong',
                            // html: '<span style="color: green;">Are you sure you want to add the taxi booking?</span>',
                            text: message2,
                            icon: 'error',

                            confirmButtonText: 'Ok',
                            customClass: 'sweet-alerts',
                        });

                        if (confirmation.isConfirmed) {
                            navigate('/Employee/Taxi');
                        }
                    }
                }
            }
        } catch (error) {
            console.error('Error adding booking:', error);
        } finally {
            setButtonDisabled(false); // Re-enable the button once the action is complete
        }
    };

    const handleSubmit2 = async () => {
        // e.preventDefault();
        // if (!validateForm2()) return;

        try {
            setButtonDisabled(true); // Disable the button
            if (access_token && admin_id && subgroup_id && group_id && user_type) {
                const PickupLocationElement = document.getElementById('PickupLocation2') as HTMLInputElement;
                const Pickup = PickupLocationElement.value;
                const DropLocationElement = document.getElementById('DropLocation') as HTMLInputElement;
                const Drop = DropLocationElement.value;

                const tour_type = '2';

                const user_type = 'Employee (online)';
                const send_sms = '1';
                const send_email = '1';
                const hasSingleEmployee = '1';
                const is_cotrav_taxivaxi = '1';
                const formData = new URLSearchParams();
                formData.append('has_single_employee', hasSingleEmployee.toString());
                formData.append('access_token', access_token);
                formData.append('admin_id', admin_id);
                formData.append('user', user_type);
                formData.append('group_id', group_id);
                formData.append('subgroup_id', subgroup_id);
                formData.append('tour_type', tour_type);
                formData.append('city_id', inputValues.pickupCity2);
                formData.append('days', inputValues.numberOfDays2);
                formData.append('taxi_type_id', inputValues.taxiType2);
                formData.append('ass_code', inputValues.assessment_code2);
                formData.append('assessment_city', inputValues.assessment_city2);
                formData.append('suggested_package', inputValues.selectedPackage2);
                formData.append('booking_type', inputValues.selectReason2);
                formData.append('is_extra_driver_needed', inputValues.ExtraDriver);
                formData.append('reason_booking', inputValues.bookingReason2);
                formData.append('pickup_location', Pickup);
                formData.append('drop_location', Drop);
                formData.append('rate_id', selectedPackage2);
                formData.append('pickup_datetime', inputValues.pickupDateTime2);
                formData.append('no_of_seats', numberOfEmployees2.toString());
                formData.append('employee_id_1', '');
                formData.append('employee_contact_1', '');
                formData.append('send_sms', send_sms);
                formData.append('send_email', send_email);
                formData.append('is_cotrav_taxivaxi', is_cotrav_taxivaxi);
                formData.append('po_number_id', inputValues.po_number_id);

                // console.log(formData.toString());
                // formData.forEach((key,val)=>{
                //     console.log(key+':'+val)
                // })

                // console.log(inputValues.pickupDateTime);
                const confirmation = await Swal.fire({
                    title: 'Confirm Booking',
                    html: '<span style="color: green;">Are you sure you want to add the taxi booking?</span>',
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
                    const response = await fetch(`${API_BASE_URL}/employee/addTaxiBooking`, {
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
                        // console.log(message);

                        navigate('/Employee/Taxi', { state: { message, selectedIndex: 1 } });
                    } else {
                        setLoading(false);
                        const message2 = data.error;
                        const confirmation = await Swal.fire({
                            title: 'Something Went Wrong',
                            // html: '<span style="color: green;">Are you sure you want to add the taxi booking?</span>',
                            text: message2,
                            icon: 'error',

                            confirmButtonText: 'Ok',
                            customClass: 'sweet-alerts',
                        });

                        if (confirmation.isConfirmed) {
                            navigate('/Employee/Taxi');
                        }
                    }
                    // console.log(data);
                }
            }
        } catch (error) {
            console.error('Error adding booking:', error);
        } finally {
            setButtonDisabled(false); // Re-enable the button once the action is complete
        }
    };
    const handleSubmit3 = async () => {
        // e.preventDefault();

        // if (!validateForm3()) return;
        // console.log('hello');

        try {
            setButtonDisabled(true); // Disable the button
            if (access_token && admin_id && subgroup_id && group_id && user_type) {
                const PickupLocationElement = document.getElementById('PickupLocation3') as HTMLInputElement;
                const Pickup = PickupLocationElement.value;
                const DropLocationElement = document.getElementById('DropLocation2') as HTMLInputElement;
                const Drop = DropLocationElement.value;

                const tour_type = '0';
                const send_sms = '1';
                const send_email = '1';
                const days = '0';
                const is_cotrav_taxivaxi = '1';
                const user_type = 'Employee (online)';
                const formData = new URLSearchParams();
                formData.append('has_single_employee', '1');
                formData.append('access_token', access_token);
                formData.append('days', days);
                formData.append('admin_id', admin_id);
                formData.append('user', user_type);
                formData.append('group_id', group_id);
                formData.append('subgroup_id', subgroup_id);
                formData.append('tour_type', tour_type);
                formData.append('city_id', inputValues.pickupCity3);
                formData.append('booking_type', inputValues.selectReason3);

                formData.append('ass_code', inputValues.assessment_code3);
                formData.append('assessment_city', inputValues.assessment_city3);

                formData.append('reason_booking', inputValues.bookingReason3);
                formData.append('drop_location', Drop);
                formData.append('pickup_location', Pickup);

                formData.append('pickup_datetime', inputValues.pickupDateTime3);
                formData.append('send_sms', send_sms);
                formData.append('send_email', send_email);
                formData.append('no_of_seats', numberOfEmployees3.toString());

                formData.append('employee_id_1', '');
                formData.append('employee_contact_1', '');
                formData.append('send_sms', send_sms);
                formData.append('send_email', send_email);
                formData.append('is_cotrav_taxivaxi', is_cotrav_taxivaxi);
                formData.append('po_number_id', inputValues.po_number_id);

                // console.log(inputValues.pickupDateTime);
                const confirmation = await Swal.fire({
                    title: 'Confirm Booking',
                    html: '<span style="color: green;">Are you sure you want to add the taxi booking?</span>',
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
                    const response = await fetch(`${API_BASE_URL}/employee/addTaxiBooking`, {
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
                        // console.log(message);

                        navigate('/Employee/Taxi', { state: { message, selectedIndex: 1 } });
                    } else {
                        setLoading(false);
                        const message2 = data.error;
                        const confirmation = await Swal.fire({
                            title: 'Something Went Wrong',
                            // html: '<span style="color: green;">Are you sure you want to add the taxi booking?</span>',
                            text: message2,
                            icon: 'error',

                            confirmButtonText: 'Ok',
                            customClass: 'sweet-alerts',
                        });

                        if (confirmation.isConfirmed) {
                            navigate('/Employee/Taxi');
                        }
                    }

                    // console.log(data);
                }
            }
        } catch (error) {
            console.error('Error adding booking:', error);
        } finally {
            setButtonDisabled(false); // Re-enable the button once the action is complete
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
                // const access_token ='0e208bda09491e3aa32160fdf19c8058';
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
                const formatted: PickupOption[] = data.response.Cities.map((city: any) => ({
                    key: city.id,
                    value: city.id,
                    label: city.name,
                }));
                setPickupOptions(formatted);
                // setCities(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching cities:', error);
        }
    };
    const [Pickupcity1, setpickupcity1] = useState('');
    const [Pickupcity2, setpickupcity2] = useState('');
    const [Pickupcity3, setpickupcity3] = useState('');

    const handlePickupChange = (selectedOption: SingleValue<codeOption>, fieldName: string) => {
        if (selectedOption) {
            setInputValues({
                ...inputValues,
                pickupCity: selectedOption.value,
                taxiType: '', // Reset taxiType when city changes
                selectedPackage: '', // Reset package when city changes
            });
            setpickupcity1(selectedOption ? selectedOption.label : '');
            setSelectedTaxiName(''); // Clear taxi name display
            setselectedpackagename1(''); // Clear package name display
            setPackage([]); // Clear package options
        } else {
            setInputValues({
                ...inputValues,
                pickupCity: '',
                taxiType: '',
                selectedPackage: '',
            });
            setpickupcity1('');
            setSelectedTaxiName('');
            setselectedpackagename1('');
            setPackage([]);
        }
        if (selectedOption) {
            clearErrors(fieldName);
            setReqErrors((prevErrors) => ({
                ...prevErrors,
                [fieldName]: '',
                taxiType: '', // Clear taxiType error
                selectedPackage: '', // Clear package error
            }));
        }
    };

    const handlePickupChange1 = (selectedOption: SingleValue<codeOption>, fieldName: string) => {
        if (selectedOption) {
            setInputValues({
                ...inputValues,
                pickupCity2: selectedOption.value,
                taxiType2: '', // Reset taxiType2 when city changes
                selectedPackage2: '', // Reset package2 when city changes
            });
            setpickupcity2(selectedOption ? selectedOption.label : '');
            setSelectedTaxiName1(''); // Clear taxi name display
            // Add similar reset for package name display if exists
            setPackage2([]); // Clear package2 options
        } else {
            setInputValues({
                ...inputValues,
                pickupCity2: '',
                taxiType2: '',
                selectedPackage2: '',
            });
            setpickupcity2('');
            setSelectedTaxiName1('');
            setPackage2([]);
        }
        if (selectedOption) {
            clearErrors(fieldName);
            setReqErrors((prevErrors) => ({
                ...prevErrors,
                [fieldName]: '',
                taxiType2: '', // Clear taxiType2 error
                selectedPackage2: '', // Clear package2 error
            }));
        }
    };

    const handlePickupChange3 = (selectedOption: SingleValue<codeOption>, fieldName: string) => {
        if (selectedOption) {
            setInputValues({
                ...inputValues,
                pickupCity3: selectedOption.value,
                taxiType3: '', // Reset taxiType3 when city changes
                selectedPackage3: '', // Reset package3 when city changes
            });
            setpickupcity3(selectedOption ? selectedOption.label : '');
            // Add similar resets for taxi name and package if exists
        } else {
            setInputValues({
                ...inputValues,
                pickupCity3: '',
                taxiType3: '',
                selectedPackage3: '',
            });
            setpickupcity3('');
        }
        if (selectedOption) {
            clearErrors(fieldName);
            setReqErrors((prevErrors) => ({
                ...prevErrors,
                [fieldName]: '',
                taxiType3: '', // Clear taxiType3 error
                selectedPackage3: '', // Clear package3 error
            }));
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
                const formatted: codeOption[] = data.response.AssCodes.map((Assessment: any) => ({
                    key: Assessment.id,
                    value: `${Assessment.assessment_code}`,
                    label: `${Assessment.assessment_code}`,
                }));
                setcodeOptions(formatted);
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
        if (selectedOption) {
            clearErrors(fieldName);
            setReqErrors((prevErrors) => ({
                ...prevErrors,
                [fieldName]: '',
            }));
        }
    };
    const handleCodeChange2 = (selectedOption: SingleValue<codeOption>, fieldName: string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, assessment_code2: selectedOption.value });
        } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, assessment_code2: '' });
        }
        if (selectedOption) {
            clearErrors(fieldName);
            setReqErrors((prevErrors) => ({
                ...prevErrors,
                [fieldName]: '',
            }));
        }
    };
    const handleCodeChange3 = (selectedOption: SingleValue<codeOption>, fieldName: string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, assessment_code3: selectedOption.value });
        } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, assessment_code3: '' });
        }
        if (selectedOption) {
            clearErrors(fieldName);
            setReqErrors((prevErrors) => ({
                ...prevErrors,
                [fieldName]: '',
            }));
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
    const handleCityChange = (selectedOption: SingleValue<AssessmentOption>, fieldName: string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, assessment_city: selectedOption.value });
        } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, assessment_city: '' });
        }
        if (selectedOption) {
            clearErrors(fieldName);
            setReqErrors((prevErrors) => ({
                ...prevErrors,
                [fieldName]: '',
            }));
        }
    };
    const handleCityChange2 = (selectedOption: SingleValue<AssessmentOption>, fieldName: string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, assessment_city2: selectedOption.value });
        } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, assessment_city2: '' });
        }
        if (selectedOption) {
            clearErrors(fieldName);
            setReqErrors((prevErrors) => ({
                ...prevErrors,
                [fieldName]: '',
            }));
        }
    };
    const handleCityChange3 = (selectedOption: SingleValue<AssessmentOption>, fieldName: string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, assessment_city3: selectedOption.value });
        } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, assessment_city3: '' });
        }
        if (selectedOption) {
            clearErrors(fieldName);
            setReqErrors((prevErrors) => ({
                ...prevErrors,
                [fieldName]: '',
            }));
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
    const [suggestedPackage, setSuggestedPackage] = useState([]);

    const showAlert = async (type: number) => {
        if (type === 1) {
            await Swal.fire({
                // icon: 'success',
                title: 'No Packages Available',
                text: 'No Package of this city found. Please select another or Please contact to your admin',
                padding: '2em',
                customClass: 'sweet-alerts',
            });
            // setAlertVisible(true);
        }
    };
    const [selectedTaxiName, setSelectedTaxiName] = useState('');
    const [selectedTaxiName1, setSelectedTaxiName1] = useState('');
    const handleInputChange = async (fieldName: keyof InputState, value: any) => {
        // 1. Update the changed field
        setInputValues((prev) => ({ ...prev, [fieldName]: value }));

        // 2. Handle taxi type name updates
        if (fieldName === 'taxiType') {
            const selectedTaxi = taxiType.find((taxi) => taxi.id === value);
            setSelectedTaxiName(selectedTaxi ? selectedTaxi.name : '');
        }
        if (fieldName === 'taxiType2') {
            const selectedTaxi = taxiType.find((taxi) => taxi.id === value);
            setSelectedTaxiName1(selectedTaxi ? selectedTaxi.name : '');
        }

        // 3. Handle phone number formatting
        if (fieldName === 'people_contact') {
            const numericValue = value.replace(/\D/g, '');
            if (numericValue.length <= 10) {
                setInputValues((prev) => ({ ...prev, [fieldName]: numericValue }));
            }
        }

        // 4. Clear any error for this field
        setReqErrors((prev) => ({ ...prev, [fieldName]: '' }));

        // 5. Reset taxiType & selectedPackage when pickupCity changes
        if (fieldName === 'pickupCity') {
            setInputValues((prev) => ({
                ...prev,
                taxiType: '', // Reset taxi type
                selectedPackage: '', // Reset selected package
            }));
            setSelectedTaxiName(''); // Clear taxi name display
            setselectedpackagename1(''); // Clear package name display
            setPackage([]); // Clear package options
        }

        // 6. Reset taxiType2 & related fields when pickupCity2 changes
        if (fieldName === 'pickupCity2') {
            setInputValues((prev) => ({
                ...prev,
                taxiType2: '', // Reset taxi type 2
                selectedPackage2: '', // Reset selected package 2 (if exists)
            }));
            setSelectedTaxiName1(''); // Clear taxi name display for taxiType2
            setPackage2([]); // Clear package2 options
        }

        // 7. Fetch packages when pickupCity or taxiType changes
        try {
            if (fieldName === 'pickupCity' || fieldName === 'taxiType') {
                const newPickupCity = fieldName === 'pickupCity' ? value : inputValues.pickupCity;
                const newTaxiType = fieldName === 'taxiType' ? value : inputValues.taxiType;

                if (newPickupCity && newTaxiType) {
                    if (access_token && admin_id) {
                        const formData = new URLSearchParams();
                        formData.append('city_id', newPickupCity);
                        formData.append('taxi_type_id', newTaxiType);
                        formData.append('tour_type', '1');
                        formData.append('admin_id', admin_id);
                        formData.append('user_type', 'employee');
                        formData.append('access_token', access_token);

                        const response = await fetch(`${API_BASE_URL}/employee/getRateByCityAndTaxi`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                            body: formData.toString(),
                        });

                        const data = await response.json();

                        if (data.success === '1') {
                            const packageList = data.response.Pkages;
                            setSuggestedPackage(packageList[0]?.package_name || '');
                            setPackage(packageList);
                        } else {
                            setPackage([]);
                            await showAlert(1);
                        }
                    }
                }
            }

            // 8. Fetch packages when pickupCity2 or taxiType2 changes
            if (fieldName === 'pickupCity2' || fieldName === 'taxiType2') {
                const newPickupCity2 = fieldName === 'pickupCity2' ? value : inputValues.pickupCity2;
                const newTaxiType2 = fieldName === 'taxiType2' ? value : inputValues.taxiType2;

                if (newPickupCity2 && newTaxiType2) {
                    if (access_token && admin_id && user_type) {
                        const formData = new URLSearchParams();
                        formData.append('city_id', newPickupCity2);
                        formData.append('taxi_type_id', newTaxiType2);
                        formData.append('tour_type', '2');
                        formData.append('admin_id', admin_id);
                        formData.append('user_type', user_type);
                        formData.append('access_token', access_token);

                        const response = await fetch(`${API_BASE_URL}/employee/getRateByCityAndTaxi`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                            body: formData.toString(),
                        });

                        const data = await response.json();

                        if (data.success === '1') {
                            const packageList = data.response.Pkages;
                            setPackage2(packageList);
                        } else {
                            setPackage2([]);
                            await showAlert(1);
                        }
                    }
                }
            }
        } catch (error) {
            console.error('Error fetching:', error);
        }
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
            const roundMinutes = (minutes: number) => Math.ceil(minutes / 5) * 5;

            if (isToday) {
                const minTime = new Date(now.getTime() + 6 * 60 * 60 * 1000); // 6 hours from now
                let roundedMinutes = roundMinutes(minTime.getMinutes());

                if (roundedMinutes === 60) {
                    minTime.setHours(minTime.getHours() + 1);
                    roundedMinutes = 0;
                }

                minTime.setMinutes(roundedMinutes);
                const minTimeString = `${minTime.getHours()}:${minTime.getMinutes().toString().padStart(2, '0')}`;

                if (date.getTime() < minTime.getTime()) {
                    date.setHours(minTime.getHours());
                    date.setMinutes(minTime.getMinutes());
                    instance.setDate(date, false);
                }

                instance.set('minTime', minTimeString);
            } else {
                instance.set('minTime', '00:00');
            }

            let selectedMinutes = roundMinutes(date.getMinutes());

            if (selectedMinutes === 60) {
                date.setHours(date.getHours() + 1);
                selectedMinutes = 0;
            }

            date.setMinutes(selectedMinutes);

            const formattedDate = formatDate(date);
            handleInputChange('pickupDateTime', formattedDate);
            field.onChange(formattedDate);

            // Clear the pickupDateTime error when a valid date is selected
            setReqErrors((prevErrors) => ({ ...prevErrors, pickupDateTime: '' }));
        }
    };

    const onDateChange2 = (dates: any, dateStr: any, instance: any, field: any) => {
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
            handleInputChange('pickupDateTime2', formattedDate);
            field.onChange(formattedDate); // Call field.onChange with the formatted date
        }
    };

    const onDateChange3 = (dates: any, dateStr: any, instance: any, field: any) => {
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
            handleInputChange('pickupDateTime3', formattedDate);
            field.onChange(formattedDate); // Call field.onChange with the formatted date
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
    const handleClear = () => {
        setModal1(false);
        setModal2(false);
        setModal3(false);
        setModal4(false);
    };
    const handleTrvaelPolicy = () => {
        setModal4(true);
    };
    const Apierrorpage = () => {
        navigate('/Employee/Taxi');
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
                <Transition appear show={modal4} as={Fragment}>
                    <Dialog as="div" open={modal4} onClose={() => { }}>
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
                                                        {Employee_admin_id && (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title"> Select Booking Reason </td>
                                                                <td className="mb-2 mr-2 preview text-xs">{inputValues.selectReason}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Pickup city</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{Pickupcity1}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Taxi Type </td>
                                                            <td className="mb-2 mr-2 preview text-xs">{selectedTaxiName}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Pickup Location</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{inputValues.pickupLocation}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Drop Location</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{inputValues.dropLocation2 || 'NA'}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Pickup Date | Time</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{formatDatePreivew(inputValues.pickupDateTime)}</td>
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
                                                        {admin_id === '89' && inputValues.po_number_id && (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title">PO Number</td>
                                                                <td className="mb-2 mr-2 preview text-xs">
                                                                    {inputValues.po_number_id}
                                                                </td>
                                                            </tr>
                                                        )}
                                                        {Employee_admin_id && (
                                                            <>
                                                                <tr>
                                                                    <td className="mb-2 mr-2 preview text-xs title">Suggested Package</td>
                                                                    <td className="mb-2 mr-2 preview text-xs">{suggestedPackage}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-2 mr-2 preview text-xs title"> Expected kms Usage</td>
                                                                    <td className="mb-2 mr-2 preview text-xs">{inputValues.expectedKmsUsage}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-2 mr-2 preview text-xs title">Expected Hours Usage</td>
                                                                    <td className="mb-2 mr-2 preview text-xs">{inputValues.expectedHoursUsage}</td>
                                                                </tr>
                                                            </>
                                                        )}
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Selected Package</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{selectedpackagename1}</td>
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
                                                            <td className="mb-2 mr-2 preview text-xs title">Employee Detail</td>
                                                            <td className="mb-2 mr-2 preview text-xs">
                                                                {userName}({employee_contact})
                                                            </td>
                                                        </tr>
                                                        {/* <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Booking Reason</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{inputValues.bookingReason}</td>
                                                        </tr> */}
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
                                                <button type="button" className="btn btn-success success test2" onClick={handleSubmit} disabled={buttonDisabled}>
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
                                                        {Employee_admin_id && (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title"> Select Booking Reason </td>
                                                                <td className="mb-2 mr-2 preview text-xs">{inputValues.selectReason2}</td>
                                                            </tr>
                                                        )}
                                                        {Employee_admin_id && (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title">Is Extra Driver Needed? </td>
                                                                <td className="mb-2 mr-2 preview text-xs">{inputValues.ExtraDriver}</td>
                                                            </tr>
                                                        )}

                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Pickup city</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{Pickupcity2}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Taxi Type </td>
                                                            <td className="mb-2 mr-2 preview text-xs">{selectedTaxiName1}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Pickup Location</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{inputValues.pickupLocation2}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Drop Location</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{inputValues.dropLocation}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Pickup Date | Time</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{formatDatePreivew(inputValues.pickupDateTime2)}</td>
                                                        </tr>
                                                        {has_assessment_codes ? (
                                                            <>
                                                                <tr>
                                                                    <td className="mb-2 mr-2 preview text-xs title">Assessment City</td>
                                                                    <td className="mb-2 mr-2 preview text-xs">{inputValues.assessment_city2}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-2 mr-2 preview text-xs title">Assessment Code</td>
                                                                    <td className="mb-2 mr-2 preview text-xs">{inputValues.assessment_code2}</td>
                                                                </tr>
                                                            </>
                                                        ) : (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title">Project Code</td>
                                                                <td className="mb-2 mr-2 preview text-xs">{inputValues.assessment_code2}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">No. Of Days </td>
                                                            <td className="mb-2 mr-2 preview text-xs">{inputValues.numberOfDays2}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Selected Package</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{selectedpackagename2}</td>
                                                        </tr>
                                                        {admin_id == '13' ? (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title">Remark</td>
                                                                <td className="mb-2 mr-2 preview text-xs">{inputValues.bookingReason2}</td>
                                                            </tr>
                                                        ) : (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title">Booking Reason</td>
                                                                <td className="mb-2 mr-2 preview text-xs">{inputValues.bookingReason2}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Employee Detail</td>
                                                            <td className="mb-2 mr-2 preview text-xs">
                                                                {userName}({employee_contact})
                                                            </td>
                                                        </tr>
                                                        {/* <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Preferred Bus</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{inputValues.Preferred}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Booking Reason</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{inputValues.bookingReason}</td>
                                                        </tr> */}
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
                                                <button type="button" className="btn btn-success success test2" onClick={handleSubmit2} disabled={buttonDisabled}>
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
            <div className="mb-5">
                <Transition appear show={modal3} as={Fragment}>
                    <Dialog as="div" open={modal3} onClose={() => { }}>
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
                                                        {Employee_admin_id && (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title"> Select Booking Reason </td>
                                                                <td className="mb-2 mr-2 preview text-xs">{inputValues.selectReason3}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Pickup city</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{Pickupcity3}</td>
                                                        </tr>
                                                        {/* <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Taxi Type </td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{selectedTaxiName1}</td>
                                                        </tr> */}
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Pickup Location</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{inputValues.pickupLocation3}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Drop Location</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{inputValues.dropLocation3}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Pickup Date | Time</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{formatDatePreivew(inputValues.pickupDateTime3)}</td>
                                                        </tr>
                                                        {has_assessment_codes ? (
                                                            <>
                                                                <tr>
                                                                    <td className="mb-2 mr-2 preview text-xs title">Assessment City</td>
                                                                    <td className="mb-2 mr-2 preview text-xs">{inputValues.assessment_city3}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="mb-2 mr-2 preview text-xs title">Assessment Code</td>
                                                                    <td className="mb-2 mr-2 preview text-xs">{inputValues.assessment_code3}</td>
                                                                </tr>
                                                            </>
                                                        ) : (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title">Project Code</td>
                                                                <td className="mb-2 mr-2 preview text-xs">{inputValues.assessment_code3}</td>
                                                            </tr>
                                                        )}
                                                        {/* <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Selected Package</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{selectedpackagename2}</td>
                                                        </tr> */}
                                                        {admin_id == '13' ? (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title">Remark</td>
                                                                <td className="mb-2 mr-2 preview text-xs">{inputValues.bookingReason3}</td>
                                                            </tr>
                                                        ) : (
                                                            <tr>
                                                                <td className="mb-2 mr-2 preview text-xs title">Booking Reason</td>
                                                                <td className="mb-2 mr-2 preview text-xs">{inputValues.bookingReason3}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Employee Detail</td>
                                                            <td className="mb-2 mr-2 preview text-xs">
                                                                {userName}({employee_contact})
                                                            </td>
                                                        </tr>
                                                        {/* <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Preferred Bus</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{inputValues.Preferred}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Booking Reason</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{inputValues.bookingReason}</td>
                                                        </tr> */}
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
                                                <button type="button" className="btn btn-success success test2" onClick={handleSubmit3} disabled={buttonDisabled}>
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
                {emp_is_local == '1' || emp_is_outstation == '1' || emp_is_radio == '1' ? (
                    <div className="text-center">
                        <h5 className="heading_text font-bold dark:text-white-light ml-2">Add Taxi Booking</h5>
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
                <div className="mb-5">
                    <Tab.Group>
                        <Tab.List className="mt-3 flex flex-wrap justify-center border-b border-white-light dark:border-[#191e3a]">
                            {emp_is_local == '1' && (
                                <Tab as={Fragment}>
                                    {({ selected }) => (
                                        <button
                                            className={`${selected ? '!border-white-light !border-b-white  nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''
                                                } ' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white dark:hover:border-[#191e3a] dark:hover:border-b-black`}
                                        >
                                            Local
                                        </button>
                                    )}
                                </Tab>
                            )}
                            {emp_is_outstation == '1' && (
                                <Tab as={Fragment}>
                                    {({ selected }) => (
                                        <button
                                            className={`${selected ? '!border-white-light !border-b-white  nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''
                                                } dark:hover:border-b-black' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white dark:hover:border-[#191e3a]`}
                                        >
                                            Outstation
                                        </button>
                                    )}
                                </Tab>
                            )}
                            {Employee_admin_id && emp_is_radio == '1' && (
                                <Tab as={Fragment}>
                                    {({ selected }) => (
                                        <button
                                            className={`${selected ? '!border-white-light !border-b-white  nav-color theme_color !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''
                                                } ' -mb-[1px] block border border-transparent p-3.5 py-2 hover:border-white-light hover:border-b-white dark:hover:border-[#191e3a] dark:hover:border-b-black`}
                                        >
                                            Radio
                                        </button>
                                    )}
                                </Tab>
                            )}
                        </Tab.List>
                        <Tab.Panels>
                            {emp_is_local == '1' && (
                                <Tab.Panel>
                                    <form className="md:space-y-0.5 ml-3 ">
                                        <div className="grid lg:grid-cols-2  p-2 gap-5 Add_form">
                                            <div className="lg:grid-rows-6 ">
                                                {Employee_admin_id && (
                                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Select Booking Reason<span className="text-red-500">*</span>
                                                        </label>
                                                        <div className="sm:flex-row flex-col center w-full">
                                                            <select
                                                                id="selectReason"
                                                                className="form-select text-white-dark"
                                                                value={inputValues.selectReason}
                                                                {...register('selectReason', { required: ' Select Booking Reason ' })}
                                                                onChange={(e) => {
                                                                    handleInputChange('selectReason', e.target.value);
                                                                    clearErrors('selectReason');
                                                                }}
                                                            // onBlur={() => handleInputBlur('busPriority_1')}
                                                            >
                                                                <option value="">--Select--</option>
                                                                <option value="Inventory Movement With NOM Approval">Inventory Movement With NOM Approval</option>
                                                                <option value="Local Cab Usage For Outside Associate">Local Cab Usage For Outside Associate</option>
                                                                <option value="Exceptional Manpower Movement With NOM Approval">Exceptional Manpower Movement With NOM Approval</option>
                                                            </select>
                                                            {reqerrors.selectReason && <div className="error">{reqerrors.selectReason}</div>}
                                                        </div>
                                                    </div>
                                                )}
                                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Pickup City<span className="text-red-500">*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <Controller
                                                            name="pickupCity"
                                                            control={control}
                                                            // rules={{ required: 'Enter the Assessment Code' }}
                                                            render={({ field }) => (
                                                                <Select
                                                                    id="pickupCity"
                                                                    className="Select input "
                                                                    // {...register('assessment_code', { required: 'Select the Assessment Code' })}
                                                                    value={Pickupoptions.find((option) => option.value === inputValues.pickupCity)}
                                                                    onChange={(selectedOption: any) => {
                                                                        handlePickupChange(selectedOption, 'pickupCity');
                                                                        field.onChange(selectedOption);
                                                                        clearErrors('pickupCity');
                                                                    }}
                                                                    options={Pickupoptions}
                                                                    isClearable
                                                                    placeholder="--Select--"
                                                                    classNamePrefix="select"
                                                                    styles={selectStyles}
                                                                />
                                                            )}
                                                        />
                                                        {reqerrors.pickupCity && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{String(reqerrors.pickupCity)}</div>}
                                                    </div>
                                                </div>

                                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Taxi Type<span className="text-red-500">*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <select
                                                            id="ctnSelect1"
                                                            className="form-select text-white-dark "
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
                                                        {reqerrors.taxiType && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.taxiType}</div>}
                                                    </div>
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                    <label htmlFor="pickupLocation" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Pickup Location<span className="text-red-500">*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <ReactGoogleAutocomplete
                                                            apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                                            language="en"
                                                            className="form-input"
                                                            id="PickupLocation"
                                                            onPlaceSelected={(place) => handleSelect('pickupLocation', place)}
                                                            onChange={(e) => {
                                                                if (e.target as HTMLInputElement) {
                                                                    handleSelect('pickupLocation', null); // clear value
                                                                }
                                                            }}
                                                            options={{
                                                                types: ['geocode'],
                                                                componentRestrictions: { country: 'in' },
                                                            }}
                                                        // isSearchable={true}
                                                        />
                                                        {reqerrors.pickupLocation && <div className="error">{reqerrors.pickupLocation}</div>}
                                                    </div>
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-11 sm:gap-4 mt-5">
                                                    <label htmlFor="pickupLocation" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Drop Location
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <ReactGoogleAutocomplete
                                                            apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                                            // apiKey="AIzaSyDhNKv2nSAgOoF7-O2zfQrgvYxSy4PDT2c"
                                                            language="en"
                                                            id="dropLocation2"
                                                            className="form-input"
                                                            onPlaceSelected={(place) => handleSelect5('dropLocation2', place)}
                                                            onChange={(e) => {
                                                                if (e.target as HTMLInputElement) {
                                                                    handleSelect('dropLocation2', null); // clear value
                                                                }
                                                            }}
                                                            options={{
                                                                types: ['geocode'],
                                                                componentRestrictions: { country: 'in' },
                                                            }}
                                                        // isSearchable={true}
                                                        />
                                                        {reqerrors.dropLocation2 && <div className="error">{reqerrors.dropLocation2}</div>}
                                                    </div>
                                                </div>

                                                {has_assessment_codes ? (
                                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Assessment Code<span className="text-red-500">*</span>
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
                                                            {reqerrors.assessment_code && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.assessment_code}</div>}
                                                        </div>
                                                    </div>
                                                ) : has_project_code == '1' ? (
                                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Project Code<span className="text-red-500">*</span>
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
                                                                        // {...register('assessment_code', { required: 'Select the Assessment Code' })}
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
                                                            {reqerrors.assessment_code && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.assessment_code}</div>}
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
                                                                onChange={(e) => {
                                                                    // const value = e.target.value;
                                                                    // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                                    handleInputChange('assessment_code', e.target.value);
                                                                    // handleInputChange('bookingReason', e.target.value);
                                                                    clearErrors('assessment_code');
                                                                }}
                                                                autoComplete="off"
                                                            />

                                                            {reqerrors.assessment_code && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.assessment_code}</div>}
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
                                                                rules={{ required: 'Enter the Assessment code' }}
                                                                render={({ field }) => (
                                                                    <Select
                                                                        id="assessment_city"
                                                                        className="Select input text-white-dark"
                                                                        {...register('assessment_city', { required: 'Select the Assessment City' })}
                                                                        value={options.find((option) => option.value === inputValues.assessment_city)}
                                                                        onChange={(selectedOption: any) => {
                                                                            handleCityChange(selectedOption, 'assessment_city');
                                                                            clearErrors('assessment_city');
                                                                            field.onChange(selectedOption);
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
                                                            {reqerrors.assessment_city && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.assessment_city}</div>}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="lg:grid-rows-6 ">
                                                {Employee_admin_id && (
                                                    <div className="flex flex-row items-center w-full gap-4 mt-2">
                                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Expected Hours Usage<span className="text-red-500">*</span>
                                                        </label>

                                                        <div className="sm:flex-row flex-col center w-full">
                                                            <input
                                                                id="expectedHoursUsage"
                                                                type="number"
                                                                placeholder="Pickup Location"
                                                                className="form-input"
                                                                value={inputValues.expectedHoursUsage}
                                                                onChange={(e) => handleInputChange('expectedHoursUsage', e.target.value)}
                                                            // onBlur={() => handleInputBlur('expectedHoursUsage')}
                                                            />
                                                        </div>
                                                    </div>
                                                )}
                                                {Employee_admin_id && (
                                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Expected kms Usage<span className="text-red-500">*</span>
                                                        </label>
                                                        <div className="sm:flex-row flex-col center w-full">
                                                            <input
                                                                id="expectedKmsUsage"
                                                                type="number"
                                                                placeholder="Pickup Location"
                                                                className="form-input"
                                                                value={inputValues.expectedKmsUsage}
                                                                onChange={(e) => handleInputChange('expectedKmsUsage', e.target.value)}
                                                            // onBlur={() => handleInputBlur('expectedKmsUsage')}
                                                            />
                                                        </div>
                                                    </div>
                                                )}
                                                {Employee_admin_id && (
                                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Suggested Package<span className="text-red-500">*</span>
                                                        </label>

                                                        <div className="sm:flex-row flex-col center w-full">
                                                            <input
                                                                id="suggestedPackage"
                                                                type="text"
                                                                placeholder="Pickup Location"
                                                                className="form-input"
                                                                value={packages.length > 0 ? packages[0].package_name : ''}
                                                                onChange={(e) => handleInputChange('suggestedPackage', e.target.value)}
                                                            // onBlur={() => handleInputBlur('suggestedPackage')}
                                                            />
                                                        </div>
                                                    </div>
                                                )}

                                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Select Package<span className="text-red-500">*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <select id="ctnSelect1" className="form-select text-white-dark" value={inputValues.selectedPackage} onChange={handleselected}>
                                                            <option value="">--Select--</option>
                                                            {packages.map((pkg) => (
                                                                <option key={pkg.id} value={pkg.id}>
                                                                    {pkg.package_name}
                                                                </option>
                                                            ))}
                                                        </select>

                                                        {reqerrors.selectedPackage && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.selectedPackage}</div>}
                                                    </div>
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Pickup Date|Time<span className="text-red-500">*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <Controller
                                                            name="pickup_time_from"
                                                            control={control}
                                                            defaultValue=""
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
                                                                            onChange: (dates, dateStr, instance) => onDateChange(dates, dateStr, instance, field),
                                                                        }}
                                                                        value={value || inputValues.pickupDateTime} // Set value once
                                                                        placeholder="DD-MM-YYYY"
                                                                        className="form-input"
                                                                        onChange={onChange}
                                                                        onBlur={onBlur}
                                                                        name={name}
                                                                        ref={ref}
                                                                    />
                                                                );
                                                            }}
                                                        />
                                                        {reqerrors.pickupDateTime && <div className="error">{reqerrors.pickupDateTime}</div>}

                                                        {/* <div className="error test2 text-danger">{errors.pickupDateTime}</div> */}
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
                                                                onChange={(e) => {
                                                                    const value = e.target.value;
                                                                    // Only allow alphabets and numbers (alphanumeric characters)
                                                                    const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                                    handleInputChange('bookingReason', alphanumericValue);
                                                                }}
                                                            // onBlur={() => handleInputBlur('bookingReason')}
                                                            />
                                                            {reqerrors.bookingReason && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.bookingReason}</div>}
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
                                                                onChange={(e) => {
                                                                    const value = e.target.value;
                                                                    // Only allow alphabets and numbers (alphanumeric characters)
                                                                    const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                                    handleInputChange('bookingReason', alphanumericValue);
                                                                }}
                                                            // onBlur={() => handleInputBlur('bookingReason')}
                                                            />
                                                            {reqerrors.bookingReason && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.bookingReason}</div>}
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
                                                                            const value = selectedOption?.value || '';

                                                                            field.onChange(value);
                                                                            setInputValues((prev) => ({
                                                                                ...prev,
                                                                                po_number_id: value,
                                                                            }));

                                                                            // ✅ MANUAL error clear
                                                                            setReqErrors((prev) => ({
                                                                                ...prev,
                                                                                po_number_id: '',
                                                                            }));
                                                                        }}
                                                                        styles={selectStyles}
                                                                    />
                                                                )}
                                                            />


                                                            {reqerrors.po_number_id && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.po_number_id}</div>}

                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <hr />
                                        <div>
                                            <h5 className="heading_text font-bold dark:text-white-light ml-2 text-center">Employee Details</h5>
                                        </div>

                                        <div className="grid lg:grid-cols-1 px-6 py-2 mr-5  space-y-2 ">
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
                                                        <input
                                                            type="text"
                                                            placeholder="Email"
                                                            className="form-input text-white-dark "
                                                            value={employee_mail || 'NA'}
                                                            style={{ color: 'grey' }}
                                                            readOnly
                                                        />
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

                                        {is_local_0 && <h6 className="red-text text-center">You do not have access to request Local Booking.</h6>}
                                        <div className="text-center">
                                            <a className="blue-text underline hover:text-sm cursor-pointer" onClick={handleTrvaelPolicy}>
                                                Travel Policy
                                            </a>
                                        </div>
                                        {has_auth_level == '1' ? (
                                            <div className="flex justify-center">
                                                <div>
                                                    <button type="submit" className="btn btn-primary mr-2 button_color" onClick={validateForm} disabled={buttonDisabled}>
                                                        Send For Approval And Book
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex  justify-center">
                                                <div className="flex-col">
                                                    <div>
                                                        <button type="submit" className="btn btn-primary mr-2 button_color" onClick={validateForm} disabled={buttonDisabled}>
                                                            Book Now
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                        {/* {has_auth_level2 && is_local && (
                                    <div className="flex justify-center">
                                        <div>
                                            <button type="submit" className="btn btn-primary mr-2" onClick={handleSubmit}  disabled={buttonDisabled} >
                                                Book Now
                                            </button>
                                        </div>
                                    </div>
                                )} */}
                                    </form>
                                </Tab.Panel>
                            )}
                            {emp_is_outstation == '1' && (
                                <Tab.Panel>
                                    <form className="md:space-y-0.5 ml-3 " onSubmit={validateForm2}>
                                        <div className="grid lg:grid-cols-2  p-2 gap-5 Add_form">
                                            <div className="lg:grid-rows-6 ">
                                                {Employee_admin_id && (
                                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Select Booking Reason<span className="text-red-500">*</span>
                                                        </label>
                                                        <div className="sm:flex-row flex-col center w-full">
                                                            <select
                                                                id="selectReason"
                                                                className="form-select text-white-dark"
                                                                value={inputValues.selectReason2}
                                                                {...register('selectReason2', { required: ' Select Booking Reason ' })}
                                                                onChange={(e) => {
                                                                    handleInputChange('selectReason2', e.target.value);
                                                                    clearErrors('selectReason2');
                                                                }}
                                                            // onBlur={() => handleInputBlur('busPriority_1')}
                                                            >
                                                                <option value="">--Select--</option>
                                                                <option value="Inventory Movement With NOM Approval">Inventory Movement With NOM Approval</option>
                                                                <option value="Local Cab Usage For Outside Associate">Local Cab Usage For Outside Associate</option>
                                                                <option value="Exceptional Manpower Movement With NOM Approval">Exceptional Manpower Movement With NOM Approval</option>
                                                            </select>
                                                            {reqerrors.selectReason2 && <div className="error">{reqerrors.selectReason2}</div>}
                                                        </div>
                                                    </div>
                                                )}
                                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Pickup City<span className="text-red-500">*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <Controller
                                                            name="pickupCity2"
                                                            control={control}
                                                            // rules={{ required: 'Enter the Assessment Code' }}
                                                            render={({ field }) => (
                                                                <Select
                                                                    id="pickupCity2"
                                                                    className="Select input text-white-dark"
                                                                    // {...register('assessment_code', { required: 'Select the Assessment Code' })}
                                                                    value={Pickupoptions.find((option) => option.value === inputValues.pickupCity2)}
                                                                    onChange={(selectedOption: any) => {
                                                                        handlePickupChange1(selectedOption, 'pickupCity2');
                                                                        field.onChange(selectedOption);
                                                                        clearErrors('pickupCity2');
                                                                    }}
                                                                    options={Pickupoptions}
                                                                    isClearable
                                                                    placeholder="--Select--"
                                                                    classNamePrefix="select"
                                                                    styles={selectStyles}
                                                                />
                                                            )}
                                                        />
                                                        {reqerrors.pickupCity2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.pickupCity2}</div>}
                                                    </div>
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Taxi Type<span className="text-red-500">*</span>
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
                                                        {reqerrors.taxiType2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.taxiType2}</div>}
                                                    </div>
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Pickup Location<span className="text-red-500">*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <ReactGoogleAutocomplete
                                                            apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                                            language="en"
                                                            className="form-input"
                                                            id="PickupLocation2"
                                                            // value={inputValues.pickupLocation2}
                                                            // onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('pickupLocation2', e.target.value)}
                                                            // country="country:in|country:ca"
                                                            onPlaceSelected={(place) => handleSelect2('pickupLocation2', place)}
                                                            onChange={(e) => {
                                                                if (e.target as HTMLInputElement) {
                                                                    handleSelect('pickupLocation2', null); // clear value
                                                                }
                                                            }}
                                                            options={{
                                                                types: ['geocode'],
                                                                componentRestrictions: { country: 'in' },
                                                            }}
                                                        />
                                                        {reqerrors.pickupLocation2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.pickupLocation2}</div>}

                                                        {/* <div className="error test2 text-danger">{errors.pickupLocation2}</div> */}
                                                    </div>
                                                </div>

                                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Drop Location<span className="text-red-500">*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <ReactGoogleAutocomplete
                                                            apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                                            language="en"
                                                            className="form-input"
                                                            id="DropLocation"
                                                            // isSearchable={true}
                                                            onPlaceSelected={(place) => handleSelect3('dropLocation', place)}
                                                            onChange={(e) => {
                                                                if (e.target as HTMLInputElement) {
                                                                    handleSelect('dropLocation', null); // clear value
                                                                }
                                                            }}
                                                            options={{
                                                                types: ['geocode'],
                                                                componentRestrictions: { country: 'in' },
                                                            }}
                                                        />
                                                        {reqerrors.dropLocation && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.dropLocation}</div>}
                                                    </div>
                                                </div>
                                                {has_assessment_codes ? (
                                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Assessment Code <span className="text-red-500">*</span>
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
                                                                        value={codeoptions.find((option) => option.value === inputValues.assessment_code2)}
                                                                        onChange={(selectedOption: any) => {
                                                                            handleCodeChange2(selectedOption, 'assessment_code2');
                                                                            field.onChange(selectedOption);
                                                                            clearErrors('assessment_code2');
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
                                                            {reqerrors.assessment_code2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.assessment_code2}</div>}
                                                        </div>
                                                    </div>
                                                ) : has_project_code == '1' ? (
                                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Project Code <span className="text-red-500">*</span>
                                                        </label>
                                                        <div className="sm:flex-row flex-col center w-full">
                                                            <Controller
                                                                name="assessment_code2"
                                                                control={control}
                                                                rules={{ required: 'Select Project Code' }}
                                                                render={({ field }) => (
                                                                    <Select
                                                                        id="assessment_code2"
                                                                        className="Select input text-white-dark"
                                                                        // {...register('assessment_code', { required: 'Select the Assessment Code' })}
                                                                        value={codeoptions.find((option) => option.value === inputValues.assessment_code2)}
                                                                        onChange={(selectedOption: any) => {
                                                                            handleCodeChange2(selectedOption, 'assessment_code2');
                                                                            field.onChange(selectedOption);
                                                                            clearErrors('assessment_code2');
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
                                                            {reqerrors.assessment_code2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.assessment_code2}</div>}
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Project Code<span className="text-red-500">*</span>
                                                        </label>
                                                        <div className="sm:flex-row flex-col center w-full">
                                                            <input
                                                                id="assessment_code2"
                                                                type="text"
                                                                placeholder="Enter the project code"
                                                                className=" form-input text-white-dark"
                                                                value={inputValues.assessment_code2}
                                                                onChange={(e) => {
                                                                    // const value = e.target.value;
                                                                    // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                                    handleInputChange('assessment_code2', e.target.value);
                                                                    // handleInputChange('bookingReason', e.target.value);
                                                                    clearErrors('assessment_code2');
                                                                }}
                                                                autoComplete="off"
                                                            />

                                                            {reqerrors.assessment_code2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.assessment_code2}</div>}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="lg:grid-rows-6 ">
                                                {Employee_admin_id && (
                                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Is Extra Driver Needed?<span className="text-red-500">*</span>
                                                        </label>
                                                        <div className="sm:flex-row flex-col center w-full">
                                                            <select
                                                                id="selectReason"
                                                                className="form-select text-white-dark"
                                                                value={inputValues.ExtraDriver}
                                                                {...register('ExtraDriver', { required: ' Select This ' })}
                                                                onChange={(e) => {
                                                                    handleInputChange('ExtraDriver', e.target.value);
                                                                    clearErrors('ExtraDriver');
                                                                }}
                                                            // onBlur={() => handleInputBlur('busPriority_1')}
                                                            >
                                                                <option value="">--Select--</option>
                                                                <option value="yes">yes</option>
                                                                <option value="NO">No</option>

                                                            </select>
                                                            {reqerrors.ExtraDriver && <div className="error">{reqerrors.ExtraDriver}</div>}
                                                        </div>
                                                    </div>
                                                )}
                                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Number Of Days<span className="text-red-500">*</span>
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
                                                        {reqerrors.numberOfDays2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.numberOfDays2}</div>}
                                                        {/* <div className="error test2 text-danger">{errors.numberOfDays2}</div> */}
                                                    </div>
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Pickup Date|Time<span className="text-red-500">*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <Controller
                                                            name="pickup_time_from2"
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
                                                                            onChange: (dates, dateStr, instance) => onDateChange2(dates, dateStr, instance, field),
                                                                        }}
                                                                        value={value || inputValues.pickupDateTime2} // Set value once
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
                                                        {reqerrors.pickupDateTime2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.pickupDateTime2}</div>}
                                                    </div>
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Select Package<span className="text-red-500">*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <select id="ctnSelect1" className="form-select text-white-dark" onChange={handleselected2}>
                                                            <option value="">--Select--</option>
                                                            {packages2.map((Package2) => (
                                                                <option key={Package2.id} value={Package2.id}>
                                                                    {Package2.package_name}
                                                                </option>
                                                            ))}
                                                        </select>
                                                        {reqerrors.selectedPackage2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.selectedPackage2}</div>}
                                                    </div>
                                                </div>
                                                {has_assessment_codes && (
                                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Assessment City<span className="text-red-500">*</span>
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
                                                                        value={options.find((option) => option.value === inputValues.assessment_city2)}
                                                                        onChange={(selectedOption: any) => {
                                                                            handleCityChange2(selectedOption, 'assessment_city2');
                                                                            clearErrors('assessment_city2');
                                                                            field.onChange(selectedOption);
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
                                                            {reqerrors.assessment_city2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.assessment_city2}</div>}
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
                                                                value={inputValues.bookingReason2}
                                                                onChange={(e) => {
                                                                    const value = e.target.value;
                                                                    // Only allow alphabets and numbers (alphanumeric characters)
                                                                    const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                                    handleInputChange('bookingReason2', alphanumericValue);
                                                                }}
                                                            // onBlur={() => handleInputBlur('bookingReason2')}
                                                            />
                                                            {reqerrors.bookingReason2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.bookingReason2}</div>}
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
                                                                value={inputValues.bookingReason2}
                                                                onChange={(e) => {
                                                                    const value = e.target.value;
                                                                    // Only allow alphabets and numbers (alphanumeric characters)
                                                                    const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                                    handleInputChange('bookingReason2', alphanumericValue);
                                                                }}
                                                            // onBlur={() => handleInputBlur('bookingReason2')}
                                                            />
                                                            {reqerrors.bookingReason2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.bookingReason2}</div>}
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
                                                        <input
                                                            type="text"
                                                            placeholder="Email"
                                                            className="form-input text-white-dark "
                                                            value={employee_mail || 'NA'}
                                                            style={{ color: 'grey' }}
                                                            readOnly
                                                        />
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

                                        {is_outstation_0 && <h6 className="red-text text-center">You do not have access to request Outstation Booking.</h6>}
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
                                        {/* {has_auth_level2 && is_outstation && (
                                    <div className="flex justify-center">
                                        <div>
                                            <button type="submit" className="btn btn-primary mr-2"   disabled={buttonDisabled}>
                                                Book Now
                                            </button>
                                        </div>
                                    </div>
                                )} */}
                                    </form>
                                </Tab.Panel>
                            )}
                            {Employee_admin_id && emp_is_radio == '1' && (
                                <Tab.Panel>
                                    <form className="space-y-0.5 ml-3 " onSubmit={validateForm3}>
                                        <div className="grid lg:grid-cols-2  p-2 gap-5 Add_form">
                                            <div className="lg:grid-rows-6 ">
                                                {Employee_admin_id && (
                                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Select Booking Reason<span className="text-red-500">*</span>
                                                        </label>
                                                        <div className="sm:flex-row flex-col center w-full">
                                                            <select
                                                                id="selectReason3"
                                                                className="form-select text-white-dark"
                                                                value={inputValues.selectReason3}
                                                                {...register('selectReason3', { required: ' Select Booking Reason ' })}
                                                                onChange={(e) => {
                                                                    handleInputChange('selectReason3', e.target.value);
                                                                    clearErrors('selectReason3');
                                                                }}
                                                            // onBlur={() => handleInputBlur('busPriority_1')}
                                                            >
                                                                <option value="">--Select--</option>
                                                                <option value="Inventory Movement With NOM Approval">Inventory Movement With NOM Approval</option>
                                                                <option value="Local Cab Usage For Outside Associate">Local Cab Usage For Outside Associate</option>
                                                                <option value="Exceptional Manpower Movement With NOM Approval">Exceptional Manpower Movement With NOM Approval</option>
                                                            </select>
                                                            {reqerrors.selectReason3 && <div className="error">{reqerrors.selectReason3}</div>}
                                                        </div>
                                                    </div>
                                                )}
                                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Pickup City<span className="text-red-500">*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <Controller
                                                            name="pickupCity2"
                                                            control={control}
                                                            // rules={{ required: 'Enter the Assessment Code' }}
                                                            render={({ field }) => (
                                                                <Select
                                                                    id="pickupCity3"
                                                                    className="Select input text-white-dark"
                                                                    // {...register('assessment_code', { required: 'Select the Assessment Code' })}
                                                                    value={Pickupoptions.find((option) => option.value === inputValues.pickupCity3)}
                                                                    onChange={(selectedOption: any) => {
                                                                        handlePickupChange3(selectedOption, 'pickupCity3');
                                                                        field.onChange(selectedOption);
                                                                        clearErrors('pickupCity3');
                                                                    }}
                                                                    options={Pickupoptions}
                                                                    isClearable
                                                                    placeholder="--Select--"
                                                                    classNamePrefix="select"
                                                                    styles={selectStyles}
                                                                />
                                                            )}
                                                        />
                                                        {reqerrors.pickupCity3 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.pickupCity3}</div>}
                                                    </div>
                                                </div>
                                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                    <label htmlFor="pickupLocation" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Pickup Location<span className="text-red-500">*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <ReactGoogleAutocomplete
                                                            apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                                            language="en"
                                                            className="form-input"
                                                            id="PickupLocation3"
                                                            onPlaceSelected={(place) => handleSelect2('pickupLocation3', place)}
                                                            options={{
                                                                types: ['geocode'],
                                                                componentRestrictions: { country: 'in' },
                                                            }}
                                                        // isSearchable={true}
                                                        />
                                                        {reqerrors.pickupLocation3 && <div className="error">{reqerrors.pickupLocation3}</div>}
                                                    </div>
                                                </div>
                                                {has_assessment_codes ? (
                                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Assessment Code<span className="text-red-500">*</span>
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
                                                                        value={codeoptions.find((option) => option.value === inputValues.assessment_code3)}
                                                                        onChange={(selectedOption: any) => {
                                                                            handleCodeChange3(selectedOption, 'assessment_code3');
                                                                            field.onChange(selectedOption);
                                                                            clearErrors('assessment_code3');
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
                                                            {reqerrors.assessment_code3 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.assessment_code3}</div>}
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                        <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                            Project Code<span className="text-red-500">*</span>
                                                        </label>
                                                        <div className="sm:flex-row flex-col center w-full">
                                                            <input
                                                                id="assessment_code3"
                                                                type="text"
                                                                placeholder="Enter the project code"
                                                                className=" form-input text-white-dark"
                                                                value={inputValues.assessment_code3}
                                                                onChange={(e) => {
                                                                    // const value = e.target.value;
                                                                    // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                                    handleInputChange('assessment_code3', e.target.value);
                                                                    // handleInputChange('bookingReason', e.target.value);
                                                                    clearErrors('assessment_code3');
                                                                }}
                                                                autoComplete="off"
                                                            />

                                                            {reqerrors.assessment_code3 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.assessment_code3}</div>}
                                                        </div>
                                                    </div>
                                                )}
                                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Drop Location<span className="text-red-500">*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <ReactGoogleAutocomplete
                                                            apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                                            language="en"
                                                            className="form-input"
                                                            id="DropLocation2"
                                                            // isSearchable={true}
                                                            onPlaceSelected={(place) => handleSelect3('dropLocation3', place)}
                                                            options={{
                                                                types: ['geocode'],
                                                                componentRestrictions: { country: 'in' },
                                                            }}
                                                        />
                                                        {reqerrors.dropLocation3 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.dropLocation3}</div>}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="lg:grid-rows-6 ">
                                                <div className="flex flex-row items-center w-full gap-4 mt-3">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Pickup Date|Time<span className="text-red-500">*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <Controller
                                                            name="pickup_time_from3"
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
                                                                            onChange: (dates, dateStr, instance) => onDateChange3(dates, dateStr, instance, field),
                                                                        }}
                                                                        value={value || inputValues.pickupDateTime3} // Set value once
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
                                                        {reqerrors.pickupDateTime3 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.pickupDateTime3}</div>}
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
                                                                value={inputValues.bookingReason3}
                                                                onChange={(e) => {
                                                                    const value = e.target.value;
                                                                    // Only allow alphabets and numbers (alphanumeric characters)
                                                                    const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                                    handleInputChange('bookingReason3', alphanumericValue);
                                                                }}
                                                            // onBlur={() => handleInputBlur('bookingReason2')}
                                                            />
                                                            {reqerrors.bookingReason3 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.bookingReason3}</div>}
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
                                                                value={inputValues.bookingReason3}
                                                                onChange={(e) => {
                                                                    const value = e.target.value;
                                                                    // Only allow alphabets and numbers (alphanumeric characters)
                                                                    const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                                    handleInputChange('bookingReason3', alphanumericValue);
                                                                }}
                                                            // onBlur={() => handleInputBlur('bookingReason2')}
                                                            />
                                                            {reqerrors.bookingReason3 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.bookingReason3}</div>}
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
                                                                name="assessment_city3"
                                                                control={control}
                                                                rules={{ required: 'Enter the Assessment code' }}
                                                                render={({ field }) => (
                                                                    <Select
                                                                        id="assessment_city2"
                                                                        className="Select input text-white-dark"
                                                                        {...register('assessment_city3', { required: 'Select the Assessment City' })}
                                                                        value={options.find((option) => option.value === inputValues.assessment_city3)}
                                                                        onChange={(selectedOption: any) => {
                                                                            handleCityChange3(selectedOption, 'assessment_city3');
                                                                            clearErrors('assessment_city3');
                                                                            field.onChange(selectedOption);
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
                                                            {reqerrors.assessment_city3 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.assessment_city3}</div>}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <div className="grid lg:grid-cols-1 p-2 Add_form space-y-2 ">
                                            <div className="flex flex-row w-full gap-4">
                                                <div className="grid lg:grid-cols-4 mt-3 w-full">
                                                    <div className="sm:flex-row flex-col mb-3 center w-full">
                                                        <input type="text" placeholder="Name" className="form-input text-white-dark" value={userName} style={{ color: 'grey' }} readOnly />
                                                    </div>
                                                    <div className="mb-3">
                                                        <div className="sm:flex-row flex-col mb-3 center w-full">
                                                            <input
                                                                type="text"
                                                                placeholder="Employee ID"
                                                                className="form-input text-white-dark"
                                                                value={employee_id}
                                                                style={{ color: 'grey' }}
                                                                readOnly
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="sm:flex-row flex-col mb-3 center w-full">
                                                        <input
                                                            type="text"
                                                            placeholder="Contact Number"
                                                            className="form-input text-white-dark"
                                                            value={employee_contact}
                                                            style={{ color: 'grey' }}
                                                            readOnly
                                                        />
                                                    </div>
                                                    <div className="sm:flex-row flex-col mb-3 center w-full">
                                                        <input type="text" placeholder="Email" className="form-input text-white-dark" value={employee_mail} style={{ color: 'grey' }} readOnly />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <hr></hr>
                                        <br></br>

                                        {is_radio_0 && <h6 className="red-text text-center">You do not have access to request Outstation Booking.</h6>}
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
                                        {/* {has_auth_level2 && is_radio && (
                                    <div className="flex justify-center">
                                        <div>
                                            <button type="submit" className="btn btn-primary mr-2"   disabled={buttonDisabled} >
                                                Book Now
                                            </button>
                                        </div>
                                    </div>
                                )} */}
                                    </form>
                                </Tab.Panel>
                            )}
                        </Tab.Panels>
                    </Tab.Group>
                </div>
            </div>
        </div>
    );
};

export default AddTaxiBookings;
